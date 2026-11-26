# 平台自研评审 UI + Gitea 后端设计

- 日期：2026-11-26
- 状态：设计定稿（待 Gitea 实际版本、HA 预算、token-minter 安全审批确认）
- 关联：[平台总体设计](2026-10-23-ai-devops-platform-design.md)、[平台 SRS](2026-10-23-ai-devops-platform-requirements.md)、[内嵌 DSH 架构](2026-11-16-embedded-code-agent-architecture.md)、[精简流水线](2026-11-24-pipeline-lean-design.md)、[代码仓详情](2026-11-02-repo-detail-design.md)
- 范围：Agent 获取/修改/推送代码；平台自研仓库与 MR 评审 UI；DocRepo 作为 SCM Gateway/BFF；Gitea 集成、身份、权限、可靠性、Provisioning 与分阶段实施
- 事实基准：Gitea v28.4.0（2026-11-15 最新稳定版）API 与源码；实际部署版本以 `GET /api/v1/version` 为准

## 0. 结论摘要

1. **Gitea 是唯一事实源**：代码、分支、MR、评论、review、审批、合并、分支保护、commit status 都以 Gitea 为准；平台不另存 review 数据。
2. **平台自研评审 UI**：仓库/文件/分支/提交、MR/diff/提交列表/评论/approve/request changes/merge、流水线状态在平台内完成；仓库设置、分支保护、Wiki、Release、组织/用户管理不做，Gitea 仅对管理员/运维开放。
3. **DocRepo 是唯一 Gitea 出口**：DocRepo 扩展为 SCM Gateway/BFF，负责 Gitea API、per-user token、缓存、权限、分页、diff 解析、错误映射、审计；Git Broker 与浏览器都不直连 Gitea API。
4. **评论/审批/合并以平台用户自己的 Gitea 身份执行**：平台为每个平台用户建立 Gitea 用户，由专用 token-minter admin 代铸 per-user PAT；不使用共享 bot 代批。
5. **Agent 沙箱零 Git 写凭据**：Workbench 维护 bare mirror；runner 从 Workbench 取工作区；DSH 只做本地 git 读/commit；runner 以 git bundle 交给 Git Broker，Broker 校验后经 DocRepo 以项目 AI bot 身份 push/开 MR。
6. **AI bot 只 push/开 MR**：不能 approve/merge，不是 repo admin，不在 approvals/merge whitelist；review/merge 只走人类 token。
7. **分支保护由 DocRepo 在项目开通时配置**：main 禁直推、required approvals、required status checks、dismiss stale approvals、block on rejected reviews、block_admin_merge_override；平台 UI 不做设置页。
8. **手动刷新**：MR 状态与评论手动刷新；30–60s 只读缓存，不持久化 review 状态；流水线状态/日志仍走现有 SSE。
9. **Gitea 可靠性要对齐平台 SLO**：升级到跨 AZ 主备或 5–15 分钟增量备份，RTO ≤30–60 分钟；否则评审 UI 单独 SLO/降级，不能假装 99.5%。
10. **版本基线**：最低 Gitea ≥1.26（resolve）/≥1.27（reply）；低于则砍掉 resolve/reply；锁版本 + 契约测试 + fake Gitea。

## 1. 目标与非目标

### 1.1 目标

- Agent 能安全获取代码、修改、提交、推送、开 MR，且沙箱不持有 Gitea 写凭据。
- 人在平台内完成仓库浏览、MR diff/提交/评论/审批/合并，不被迫在平台与 Gitea 之间切换。
- 所有 review 数据只在 Gitea；平台只做 BFF、短暂缓存、关联与审计。
- 最小权限、可审计、可撤销；项目隔离在 BFF 服务端强制执行。
- Gitea 故障、版本差异、API 缺口有明确降级，不产生假数据或静默失败。

### 1.2 非目标

- 不重做 Gitea 管理后台：仓库设置、分支保护设置、Wiki、Release、组织/用户管理不做平台 UI。
- 不建平台自己的 review 表、评论表、审批表；不做第二事实源。
- 不做 MR 状态/评论实时推送；不做客户端轮询；流水线状态/日志除外。
- 不做代码搜索、Issue、看板、Gitea Actions 等 Gitea 已有能力。
- 不绕过 Gitea 分支保护、人工审批、AI bot 禁止合并的约束。
- 不把 Gitea API token 暴露给浏览器。

## 2. 总体架构

```mermaid
flowchart TB
    subgraph UI["平台前端"]
        RepoUI["仓库 / 文件 / 分支 / 提交"]
        MRUI["MR / diff / 评论 / 审批 / 合并"]
        PipeUI["流水线状态 / 日志（SSE）"]
    end

    subgraph Plat["平台平面"]
        GW["UniGateway<br/>JWT / 限流 / 审计"]
        BFF["DocRepo SCM Gateway/BFF<br/>Gitea API · token · 缓存 · authz · diff parser"]
        AUD["Auth 审计"]
        CICD["CICD<br/>commit status"]
        CR["coding-run<br/>分支/MR 生命周期"]
        WB["Workbench<br/>bare mirror · worktree · snapshot"]
        GB["Git Broker<br/>路径白名单 · bundle · 分支规则"]
        TS["TaskSched<br/>租约 / epoch"]
    end

    subgraph Pod["DSH 沙箱（单 run，emptyDir）"]
        RUNNER["runner sidecar<br/>hydrate · git · bundle · build"]
        DSH["dsh --profile acp"]
    end

    GITEA["Gitea<br/>代码 / MR / review / 分支保护 / status"]

    RepoUI --> GW
    MRUI --> GW
    PipeUI --> GW
    GW --> BFF
    BFF -->|REST per-user token| GITEA
    GITEA -->|webhook| BFF
    BFF --> AUD
    BFF --> CICD
    CR --> WB
    CR --> GB
    WB -->|read-only git| RUNNER
    RUNNER --> DSH
    DSH -->|LLM / MCP| GW
    RUNNER -->|bundle + run token| GB
    GB -->|internal API| BFF
    BFF -->|bot token push / MR| GITEA
    CICD -->|commit status| BFF
    TS --> CR
```

### 2.1 组件职责

| 组件 | 职责 | 不做什么 |
|---|---|---|
| `DocRepo SCM Gateway/BFF` | 唯一 Gitea API 出口；per-user token 选择；缓存；分页；diff 解析；权限校验；错误映射；审计；webhook 接收 | 不存 review 内容；不直连浏览器；不做 CI |
| `Git Broker` | 接收 runner 的 git bundle；校验路径白名单、提交元数据、分支/目标分支、幂等；调 DocRepo push/开 MR | 不直连 Gitea；不允许 force push / 受保护分支 |
| `Workbench` | Gitea bare mirror；每 run worktree；base commit 固定；结束快照/patch 归档；GC | 不做构建/发布；不向沙箱暴露 Gitea 凭据 |
| `coding-run` | TaskSpec、run 生命周期、分支/MR 映射、事件、预算、取消 | 不解析 Gitea 内部实现 |
| `runner` | 工作区 hydrate、git 本地操作、bundle 生成、构建/测试、事件上报 | 不持有 Gitea 写凭据；不执行远程 git 动词 |
| `CICD` | MR/Test/Prod 流水线；commit status 回写 | 不改 review 状态 |
| `Auth` | 平台用户、RBAC、凭据服务、审计 | 不存 Gitea review |
| `Gitea` | 代码/MR/review/审批/合并/分支保护/status 的唯一事实源 | 不承担平台工作流 |

## 3. Agent 代码流

### 3.1 Workbench mirror

- 每个仓库一个平台侧 bare mirror，remote 指向 Gitea，refspec `+refs/heads/*:refs/remotes/origin/*`。
- 刷新时机：run 启动前 fetch；Gitea push webhook 到达时异步刷新；定期 prune。
- run 启动时固定 `base_commit`；若 base commit 不在 mirror，先 fetch 再检查，仍不存在则 run 失败并告警。
- mirror 磁盘配额、GC、陈旧上限写入 Workbench 设计；多 run 并发读同一 mirror，不并发写。

### 3.2 沙箱工作区 hydrate

- runner 用 **run 级只读 token** 从 Workbench 的内网 Git 端点 clone/fetch 到 `emptyDir` 的 `/workspace`；该 token 只允许读本仓库、本 base commit 可达对象。
- Gitea 读凭据不进沙箱；沙箱出站白名单只放行 Workbench、LLM Gateway、MCP Hub、包代理。
- DSH cwd = `/workspace`；一个 run 只挂一个 worktree；多仓需求拆多 run。

### 3.3 本地 git 策略

允许：

- `status`、`diff`、`log`、`show`、`blame`、`add`、`commit`、`checkout`、`switch`、`branch`、`stash` 等本地操作。

禁止：

- `push`、`fetch`、`pull`、`clone`、`remote`、`submodule update`、`lfs pull` 等远程动词。
- 三层防护：无任何 Gitea/Workbench 写凭据；网络策略只放行内部端点；PATH 上放 git shim 拒绝远程动词。
- runner 在仓库本地配置机器人身份；DSH 可以自己形成有意义的提交；Broker 仍会规范化/校验提交元数据。

### 3.4 Bundle 上传与 Git Broker

1. runner 在 run 检查点或结束时执行 `git add -A`（如有未提交变更）并形成提交；提交信息由 Agent 或 runner 生成。
2. runner 生成 `git bundle create run.bundle <base_commit>..HEAD`，计算 SHA-256，带 run token、run_id、task_id、repo_id、branch 上传给 Git Broker。
3. Broker 校验：
   - 路径白名单/denied paths、文件数/单文件大小/总大小；
   - 提交元数据（`Project-Id`、`Task-Id`、`Run-Id`、`Requested-By`）；
   - 分支名 `agent/<taskId>`、目标分支为默认分支、非受保护分支；
   - base commit 属于本仓库、无 force push、无可疑二进制/密钥；
   - idempotency key，重复上传返回同一结果。
4. 校验通过后，Broker 调 DocRepo 内部 API，由 DocRepo 使用项目 bot token push 分支并创建/更新 MR；失败返回结构化错误给 run。
5. 校验失败不 push、不创建 MR；run 收到 `policy_rejected` / `path_denied` / `size_exceeded` 等错误。

### 3.5 分支与 MR 生命周期

- 分支命名：`agent/<taskId>`；一个任务一个分支 + 一个 MR。
- 多仓任务：拆多个 run，每仓一个分支/MR，用 `taskId` 关联。
- rerun/修复：从任务分支当前 head 起跑，快进追加提交；MR 自动更新。
- 推倒重来：开新分支/MR，关闭旧 MR；不 force push。
- MR 创建/更新幂等：`taskId + repoId + branch` 唯一；已存在则更新，不存在则创建。
- MR 标题取任务标题；正文模板见 §4.6；base 为默认分支；合并后删除源分支。

### 3.6 项目 AI bot

- 每项目一个 Gitea 用户（token-only/禁交互登录，按版本能力），加入项目 org 的 `bots` team。
- 权限：repo write（push/开 MR）；不是 repo admin；不在 approvals whitelist；不在 merge whitelist。
- token 加密存平台凭据服务；定期轮换；项目归档/删除即吊销。
- Git Broker 只暴露 `commit` / `push` / `open_pr` 意图；MCP 不暴露 review/approve/merge。
- 残余风险：若部署版本没有 merge whitelist，bot token 被盗仍可能 merge；需在版本核查中确认，并限制 bot token 的暴露面。

### 3.7 清理与保留

- run 结束销毁 `emptyDir`；Workbench 保存结束快照/patch 归档；会话 JSONL 加密归档。
- 分支/MR 合并或关闭后按项目保留策略清理；MR 链接保留在平台 `scm_mr_link` 供审计/追溯。
- mirror 定期 GC；删除项目时删除 mirror、webhook、branch protection、bot/teams 绑定。

## 4. 评审 UI 与 BFF

### 4.1 UI 范围

**做：**

- 仓库列表/详情、文件树/README、分支/提交。
- MR 列表/详情、文件级+行级 diff、提交列表/每个 commit diff。
- 普通评论、行级评论、approve、request changes。
- merge（merge/squash/rebase，按 Gitea 允许的方式）、合并后删分支。
- 流水线状态/日志（沿用平台 SSE）。
- 关联需求、任务、Agent run、编码报告、风险提示。

**不做：**

- 仓库设置、分支保护设置、Wiki、Release、组织/用户管理。
- 平台自己的评论/审批持久层。
- MR 状态/评论实时推送。
- 普通用户深链 Gitea；Gitea UI 只对管理员/运维开放（独立入口/SSO）。

### 4.2 BFF API

所有端点使用平台 `projectId` / `repoId` / `mrNumber`，**不接受浏览器传 owner/repo**；服务端映射到 Gitea `owner/repo`，每请求做 project authz。

| 方法 | 路径 | 说明 | Gitea 映射 |
|---|---|---|---|
| GET | `/v1/projects/{projectId}/scm/repos` | 项目绑定仓库列表 | `GET /repos/{owner}/{repo}`（逐仓） |
| GET | `/v1/projects/{projectId}/scm/repos/{repoId}` | 仓库详情 | `GET /repos/{owner}/{repo}` |
| GET | `.../repos/{repoId}/tree?ref=&path=` | 文件树 | `GET /repos/{owner}/{repo}/contents/{path}` |
| GET | `.../repos/{repoId}/blob?ref=&path=` | 文件内容 | `GET /repos/{owner}/{repo}/contents/{path}` |
| GET | `.../repos/{repoId}/branches` | 分支 | `GET /repos/{owner}/{repo}/branches` |
| GET | `.../repos/{repoId}/commits?ref=&page=&limit=` | 提交 | `GET /repos/{owner}/{repo}/commits` |
| GET | `.../repos/{repoId}/mrs?state=&page=&limit=` | MR 列表 | `GET /repos/{owner}/{repo}/pulls` |
| GET | `.../repos/{repoId}/mrs/{number}` | MR 详情 | `GET /repos/{owner}/{repo}/pulls/{index}` |
| GET | `.../mrs/{number}/diff` | unified diff | `GET /repos/{owner}/{repo}/pulls/{index}.diff` |
| GET | `.../mrs/{number}/commits` | MR 提交 | `GET /repos/{owner}/{repo}/pulls/{index}/commits` |
| GET | `.../mrs/{number}/commits/{sha}/diff` | commit diff | `GET /repos/{owner}/{repo}/git/commits/{sha}.diff` |
| GET | `.../mrs/{number}/comments?page=&limit=` | 合并时间线 | issue comments + 逐 review comments |
| POST | `.../mrs/{number}/comments` | 普通评论 | `POST /repos/{owner}/{repo}/issues/{index}/comments` |
| POST | `.../mrs/{number}/reviews` | approve/request changes/行级评论 | `POST /repos/{owner}/{repo}/pulls/{index}/reviews` |
| GET | `.../mrs/{number}/merge-readiness` | BFF 计算的阻塞项 | `pulls/{index}` + reviews + statuses + branch protection |
| POST | `.../mrs/{number}/merge` | 合并 | `POST /repos/{owner}/{repo}/pulls/{index}/merge` |
| GET | `.../mrs/{number}/pipeline` | 平台流水线状态 | 平台 pipeline DB + Gitea commit status |
| GET | `.../mrs/{number}/refresh` 或 `?refresh=1` | 绕过缓存 | 直接读 Gitea |

统一约定：

- 鉴权：平台 session；BFF 解析当前用户，选择 per-user Gitea token；浏览器不接触 Gitea token。
- 分页：`page`/`limit`，默认 30，最大 50；返回 `page`、`total`、`hasMore`。
- 响应：`{ data, page, total, hasMore, refreshedAt, headSha, traceId }`。
- 错误：`{ error: { code, message, details, retryable, traceId } }`；401/403/404/405/409/423/5xx 分别映射。
- 幂等：写操作带 `Idempotency-Key`；BFF 短期存储 key + 响应，重复返回同一结果。
- 限流：BFF 按 user+project 做 QPS/并发上限；Gitea 本身无 API rate limit，不能依赖它。

### 4.3 读路径与缓存

- 只读缓存 TTL 30–60s；key 必须含 `user_id + project_id + repo_id + resource + params`。
- 只缓存 GET 响应；不持久化 review 状态；不缓存写结果。
- 写操作成功后失效该 MR/仓库相关 key；手动刷新（`refresh=1`）绕过缓存。
- Gitea 故障：返回 503/空态，**不返回缓存 review 数据**；不做写队列/重放。
- 缓存实现用 Redis 等临时存储，禁止落 PostgreSQL/对象存储作为第二事实源。

### 4.4 Diff 与评论

- `GET /pulls/{index}/files` 只有文件元数据，没有 patch；BFF 必须拉 `.diff`/`.patch` 并解析 unified diff。
- 解析结果包含：文件 path、旧/新路径、状态（added/modified/deleted/renamed）、hunk header、旧/新行号、增删行。
- 大 diff：按文件数、总字节、单文件字节设上限；超限返回截断标记 + “在 Gitea 查看”深链（管理员）；二进制/LFS/rename/mode change 单独标记。
- 评论聚合：普通评论来自 `GET /issues/{index}/comments`；行级评论来自逐 review 的 `GET /pulls/{index}/reviews/{id}/comments`；按 `created_at/id` 排序合并。
- Outdated：Gitea 没有 `outdated` 字段；BFF 用 `commit_id`/`position` 与当前 head diff 推断；找不到锚点时显示“该行已变更”并附原始 `diff_hunk`，不静默回退到文件头。
- 行级评论写入：`POST /pulls/{index}/reviews` 的 `comments[]`，字段 `path`、`body`、`new_position`/`old_position`（1-based 文件行号，不是 diff offset）；两边都给时 old 优先。
- resolve/reply：仅 Gitea ≥1.26/≥1.27 时启用；低于则只提供评论，不支持线程 resolve/reply。

### 4.5 写路径与审批

- 普通评论：立即 `POST issues/{index}/comments`；成功后失效缓存并 refetch。
- 行级评论：随 review 提交；可单条立即提交，后续再做批量 review。
- approve：`POST pulls/{index}/reviews`，`event=APPROVED`，带 `commit_id=head_sha`。
- request changes：`event=REQUEST_CHANGES`，必须带 body（Gitea 422 约束）。
- 不能 approve 自己的 PR：Gitea 返回 422；MR 作者是 bot，人类 reviewer 不受影响；BFF 映射成可读错误。
- merge：`POST pulls/{index}/merge`，带 `head_commit_id`、`Do`（merge/squash/rebase）、`delete_branch_after_merge`；默认 squash。
- 合并前强制刷新；405/409 后刷新并提示，不自动重试。
- 乐观更新只用于即时反馈；失败必须回滚 + refetch；按钮 pending/disabled，防重复点击。

### 4.6 MR 创建模板

- 创建者：Git Broker → DocRepo → 项目 AI bot。
- 标题：任务标题。
- 正文：
  - 关联需求/缺陷链接
  - `Task-Id`、`Run-Id`
  - 变更摘要（文件数、+/-、关键改动）
  - 构建/测试结果
  - Agent run 链接
  - 风险/未覆盖项
- 标签：`ai-generated`；reviewer：发起人/项目负责人；base：默认分支。
- 多仓任务：每仓一个 MR，正文互相链接 `taskId`。

### 4.7 手动刷新契约

- 进入路由/切页签 refetch。
- MR 头部提供“刷新”按钮；显示“最后更新 HH:mm:ss”和 `headSha`。
- 评论/approve/request changes/merge 成功后 refetch。
- 不做后台轮询；不做 WebSocket/SSE 的 MR 状态/评论推送。
- 刷新竞态：旧响应不得覆盖新页面；用请求序号/AbortController。
- 分区失败：header 成功但 diff 失败时，保留 header 并显示 diff 错误/重试，不整页清空。
- 流水线状态/日志保持现有 SSE，不受“手动刷新”影响。

### 4.8 审计

- 记录：`actor_user_id`、`gitea_login`、`project_id`、`repo_id`、`mr_number`、`action`、`result`、`head_sha`、`external_review_id/comment_id`、`trace_id`、`ts`。
- 不记录评论正文、diff 内容、token。
- 先写 intent（append-only），再调 Gitea；失败写 outcome/compensation。
- 审计写失败 fail-closed；Gitea 调用失败要能对账。
- 覆盖：评论、approve、request changes、merge、refresh?（读取可不审）、token mint/rotate/revoke、provisioning。

## 5. 身份、权限与安全

### 5.1 平台用户 → Gitea 用户

- 平台 User 增加：`gitea_login`、`gitea_uid`、`email`（或合成 `<username>@users.<platform-domain>`）、`gitea_status`。
- 用户名规范化：平台 username 可能含 Gitea 不允许字符；统一小写/替换/截断；冲突加后缀；记录映射。
- 平台禁用/删除用户：同步禁用 Gitea 用户、吊销 PAT、移出 teams；删除前检查是否仍是仓库唯一 owner。
- 审计员（Auditor）需要跨项目只读：按项目加入 `auditors` team（read），或使用平台只读服务账号 + 严格 authz；默认前者。

### 5.2 token-minter admin 与 per-user PAT

- 专用 Gitea admin 账号，仅用于创建用户/团队、铸造/吊销 PAT；禁止交互登录；BasicAuth 存 KMS/HSM；独立网络域/IP 白名单；双人控制/审批；全量审计。
- 每用户 PAT：`POST /users/{username}/tokens`（BasicAuth）创建；scope 最小 `write:repository` + `write:issue`；加密存 per-user DEK；90 天轮换；用户禁用/移出项目/离职立即吊销。
- 经典 PAT scope 是 repo/issue 级，不按项目收窄；BFF 的 project authz 是第二道闸；若 Gitea Enterprise fine-grained token 可用，优先用（repo 级 + 过期）。
- 失败路径：mint 失败 → 用户 `gitea_identity_pending`，项目不阻塞；重试/告警；用户看到“Gitea 身份未就绪”。
- 备选：OAuth2 Authorization Code + PKCE + Gitea SSO；只在 site-admin 凭据不可接受时启用，需要浏览器到 Gitea 的授权跳转和 Gitea 登录态。

### 5.3 RBAC 矩阵

| 平台角色 | 查看 | 评论 | approve | request changes | merge | dismiss review |
|---|---|---|---|---|---|---|
| Viewer | ✓ | - | - | - | - | - |
| Auditor | ✓ | - | - | - | - | - |
| Developer | ✓ | ✓ | ✓ | ✓ | 默认 -（项目可开） | - |
| Maintainer | ✓ | ✓ | ✓ | ✓ | ✓ | -（Gitea admin） |
| Owner | ✓ | ✓ | ✓ | ✓ | ✓ | -（Gitea admin） |
| AI bot | - | - | - | - | - | - |

- 平台 BFF 先做 RBAC；Gitea team/permission 是第二道闸；冲突时以更严格者为准。
- Gitea team 映射：`owners`、`maintainers`、`developers`、`viewers`、`auditors`、`bots`。
- `approvals_whitelist` 只含人类 teams；`merge_whitelist`（如版本支持）只含 maintainers/owners；bot 不在两者。
- dismiss review 只在 Gitea 由 repo admin 操作；平台 UI 不暴露。

### 5.4 分支保护配置（DocRepo 在项目开通时写入）

| 设置 | 值 | 说明 |
|---|---|---|
| main 直推 | 禁止 | protected branch |
| `required_approvals` | 1（项目可配） | 只数 official review |
| `enable_approvals_whitelist` | true | 只放人类 teams |
| `approvals_whitelist_teams` | maintainers/owners（可选 developers） | 不含 bots |
| `dismiss_stale_approvals` | true | 新提交使旧 approval 失效 |
| `block_on_rejected_reviews` | true | 有 request changes 未 dismiss 时禁止 merge |
| `block_on_outdated_branch` | true | 分支落后时禁止 merge |
| `enable_status_check` | true | 必需检查 |
| `status_check_contexts` | `platform/mr-check` | 精确匹配 |
| `block_admin_merge_override` | true | 管理员也不能绕过 |
| merge whitelist | 如版本支持：maintainers/owners | 版本不支持则记录残余风险 |
| `require_signed_commits` | 项目策略 | 可选 |
| `protected_file_patterns` | 项目策略 | 可选 |

### 5.5 BFF authz 与 confused deputy 防护

- 浏览器只传 `projectId/repoId/mrNumber`；BFF 用平台 DB 映射 `owner/repo`。
- 每个请求校验：当前用户是项目成员、角色允许该动作、repo 属于该项目。
- 禁止客户端传 `owner/repo`、Gitea URL、token、任意 path 拼接。
- 所有 Gitea 调用走服务端；token 不进浏览器、不进日志、不进 trace。
- 对 repoId 做 IDOR 测试；对跨项目访问返回 404（不泄露存在性）。
- 限流/并发上限按 user+project；异常使用检测（token 最后使用、IP/UA 变化）。

### 5.6 Bot 权限与残余风险

- bot 只通过 DocRepo 的 bot token push/开 MR；不把 bot token 给 Git Broker 以外的组件。
- bot 不是 repo admin；不在 approvals/merge whitelist；不能 approve/merge。
- 若部署版本没有 merge whitelist：bot 有 repo write，理论上可在满足保护后 merge；需要 (a) 升级到支持 merge whitelist 的版本，或 (b) 接受残余风险并限制 bot token 泄露面，或 (c) 用 deploy key 推 + 人类 token 开 MR 的替代路径。
- MCP 工具负面清单：不暴露 review/approve/request changes/merge；只暴露 `git.commit`/`git.open_pr` 意图。

## 6. Gitea 集成细节

### 6.1 版本基线

- 事实基准：v28.4.0（2026-11-15 最新稳定版）。
- 最低建议：≥1.26（resolve）/≥1.27（reply）；低于则关闭 resolve/reply。
- 低于 1.18 的 PR files、低于 1.16 的 per-commit diff 行为不同；低于 1.19 没有 token scopes；低于 1.23 的 OAuth2 scopes 不同。
- 实现前必须 `GET /api/v1/version`；锁版本、契约测试、fake Gitea；升级按“镜像/版本 + 契约测试 + 黄金任务集”推进。

### 6.2 关键端点

| 能力 | 端点 | 备注 |
|---|---|---|
| 仓库 | `GET /repos/{owner}/{repo}` | 元数据 |
| 文件树/内容 | `GET /repos/{owner}/{repo}/contents/{path}` | base64/文本；大文件/二进制处理 |
| 分支 | `GET /repos/{owner}/{repo}/branches` | 分页 |
| 提交 | `GET /repos/{owner}/{repo}/commits` | 分页 |
| MR 列表 | `GET /repos/{owner}/{repo}/pulls` | state/sort/page/limit |
| MR 详情 | `GET /repos/{owner}/{repo}/pulls/{index}` | `mergeable` 不含保护规则 |
| MR diff | `GET /repos/{owner}/{repo}/pulls/{index}.diff` / `.patch` | 完整 diff；可能很大/截断 |
| MR 文件元数据 | `GET /repos/{owner}/{repo}/pulls/{index}/files` | 无 patch |
| MR 提交 | `GET /repos/{owner}/{repo}/pulls/{index}/commits` | 可分页 |
| commit diff | `GET /repos/{owner}/{repo}/git/commits/{sha}.diff` / `.patch` | 每个 commit |
| reviews | `GET/POST /repos/{owner}/{repo}/pulls/{index}/reviews` | APPROVED/REQUEST_CHANGES/COMMENT/PENDING |
| review comments | `GET /repos/{owner}/{repo}/pulls/{index}/reviews/{id}/comments` | 逐 review；无统一列表 |
| issue comments | `GET/POST /repos/{owner}/{repo}/issues/{index}/comments` | 普通评论 |
| merge | `POST /repos/{owner}/{repo}/pulls/{index}/merge` | `Do`、`head_commit_id`、`delete_branch_after_merge` |
| 分支保护 | `GET/PATCH /repos/{owner}/{repo}/branch_protections/{name}` | DocRepo 配置 |
| commit status | `POST /repos/{owner}/{repo}/statuses/{sha}` | state/context/description/target_url |
| webhook | `POST /repos/{owner}/{repo}/hooks` | 验签 `X-Gitea-Signature` |
| 用户/ token | `POST /admin/users`、`POST/DELETE /users/{username}/tokens` | token 创建要 BasicAuth |

### 6.3 API 缺口与对策

| 缺口 | 对策 |
|---|---|
| `files` 不返回 patch | 拉 `.diff`/`.patch` 并解析；按文件/字节上限截断 |
| 无统一 review comment 列表 | 逐 review 拉取，按 `created_at/id` 排序聚合 |
| 无 `outdated` 字段 | 用 `commit_id`/`position` 与当前 head 推断；显示原始 hunk |
| PR/review JSON 无 ETag | BFF TTL 缓存 + 手动刷新；不依赖条件 GET |
| 无 API rate limit | BFF 自行限流/并发上限/熔断；不假设 429 |
| `mergeable` 不含 approvals/status checks | BFF 计算 merge readiness；merge 仍可能 405/409 |
| 无 dry-run mergeability | 合并前刷新 + 计算阻塞项；错误映射 |
| 分页最大 50，comments/diff 不分页 | 分页 + 按文件懒加载；超限截断提示 |
| review comment 顺序不稳定 | 客户端/BFF 按 `created_at/id` 稳定排序 |
| 无 draft 字段 | WIP 前缀；Agent MR 不使用 draft；WIP 合并 405 |
| approve/reject 自己的 PR 422 | MR 作者是 bot；人类 reviewer 不受影响；错误映射 |
| `REQUEST_CHANGES` 必须带 body | UI 强制输入理由 |
| `REQUEST_REVIEW` enum 实为 PENDING | 请求 reviewer 用 `POST /requested_reviewers` |
| fork PR status 需写 base repo head SHA | Agent 分支同仓，不涉及 fork；文档保留 |
| 社区版无原生 unresolved-comment 门禁 | 用 `block_on_rejected_reviews`；线程级 resolve 后置 |
| merge whitelist 版本差异 | 版本核查；没有则记录残余风险 |

### 6.4 Webhook

- 事件：`push`、`pull_request`、`pull_request_review_*`、`issue_comment`。
- 验签：`X-Gitea-Signature` HMAC-SHA256；`X-Gitea-Delivery` 幂等。
- 消费者：DocRepo（唯一接收者）→ 转发 CICD/审计/Workbench mirror 刷新；不用于 MR UI 实时。
- 重放/重试：outbox + 幂等；失败入 DLQ；UI 不依赖 webhook。
- 避免双触发：Gitea webhook 与平台合并事件只保留一个 CICD 触发源；建议 Gitea webhook 为唯一触发。

### 6.5 错误映射

| Gitea | 含义 | 平台处理 |
|---|---|---|
| 401 | token 过期/无效 | 重新 mint/刷新 token；提示重新登录 |
| 403 | 权限不足 | 只读/无权限提示；不重试 |
| 404 | 仓库/MR 不存在或无权限 | 返回 404（不泄露存在性） |
| 405 | 不可合并/已合并/WIP/checking/保护不满足/签名不满足/无效 merge style | 显示具体原因；刷新后重试 |
| 409 | 冲突/head_commit_id 不匹配/base 过期/push rejected | 刷新、提示更新分支/重新审批；不自动重试 |
| 423 | 仓库归档 | 只读提示 |
| 5xx | Gitea 故障 | 503/空态；读可重试；写不自动重试 |

## 7. 可靠性与降级

- Gitea 升级到跨 AZ 主备或 5–15 分钟增量备份；RPO ≤15 分钟、RTO ≤30–60 分钟；备份覆盖仓库、LFS、附件、webhook 队列、审计日志；季度恢复演练。
- 评审 UI 单独 SLO/维护窗口；Gitea 故障时只读降级/503，不返回缓存 review，不假装成功。
- 写失败：明确提示重试；不排队重放 approve/merge；评论重试用 idempotency key。
- 缓存故障：绕过缓存直读；仍失败则 503；不返回过期 review。
- Gitea 维护窗口：平台 banner + 禁止写；恢复后强制刷新。
- 监控：Gitea API 错误率/延迟、BFF 缓存命中、token mint 失败、webhook 延迟/DLQ、merge 失败分类。

## 8. Provisioning

### 8.1 项目 Saga 扩展

原五步：项目 → Auth 角色 → DocRepo org/repo → CapManager → RouteMgmt。

新增/扩展：

1. 创建 Gitea org/repo（已有）。
2. 创建项目 AI bot 用户，加入 `bots` team。
3. 创建人类 teams：owners/maintainers/developers/viewers/auditors。
4. 配置分支保护（§5.4）。
5. 注册 webhook（DocRepo 为接收者）。
6. 创建 Workbench bare mirror。
7. 绑定 Git Broker（repoId → owner/repo、bot、branch policy）。
8. 写 `scm_repo_binding`。

每步幂等键、超时、补偿；失败置 `provisioning_failed`，可重试/人工；Gitea 不可用时按关键性重试/排队。

### 8.2 每用户 Saga

1. 创建 Gitea 用户（email 合成、用户名规范化）。
2. 加入项目 teams。
3. mint per-user PAT，加密存储。
4. 写 `scm_user_binding`。
5. 失败置 `gitea_identity_pending`，不阻塞项目；重试/告警。

### 8.3 撤销顺序

用户禁用/移出项目/离职：吊销 PAT → 移出 teams → 禁用 Gitea 用户（无项目时）→ 审计。

项目归档/删除：关闭/归档 MR → 删除 webhook → 删除 branch protection → 删除 bot/teams → 删除 mirror → 删除 binding → 审计。

Gitea 不可用时：撤销任务排队并告警；安全事件走紧急禁用流程（平台侧先阻断 BFF 调用）。

## 9. 数据模型

| 表 | 关键列 | 说明 |
|---|---|---|
| `scm_repo_binding` | id, project_id, service_id, repo_id, gitea_org, gitea_repo, default_branch, bot_user_id, webhook_id, branch_protection_id, status | 仓库绑定 |
| `scm_user_binding` | id, user_id, gitea_login, gitea_uid, email, status, token_ciphertext, token_key_id, token_expires_at, last_used_at | 每用户 Gitea 身份/token |
| `scm_mr_link` | id, project_id, repo_binding_id, task_id, run_id, mr_number, branch, base_branch, head_sha, state, last_synced_at | 只存关联/导航，不存评论/审批 |
| `scm_review_audit` | id, actor_user_id, gitea_login, project_id, repo_binding_id, mr_number, action, result, head_sha, external_id, trace_id, ts | append-only |
| `scm_idempotency_key` | key, user_id, action, request_hash, response_ref, expires_at | 写操作幂等 |
| `scm_provisioning` | saga_id, project_id, user_id, step, status, attempts, last_error, updated_at | 开通/撤销状态 |
| `scm_cache` | — | Redis 临时缓存，非事实源 |

明确不建：`mr_comment`、`mr_review`、`mr_approval` 等 review 内容表。

## 10. 分阶段实施

### P0 契约与版本（1 周）

- `GET /api/v1/version` 确认；锁最低版本。
- BFF OpenAPI 契约；fake Gitea；diff parser/错误映射/merge readiness 单测。
- 数据模型迁移；Auth 用户字段扩展。
- 退出标准：契约测试全绿；fake Gitea 覆盖读写/错误/分页/大 diff。

### P1 只读评审（2 周）

- 仓库列表/详情、文件树/README、分支/提交。
- MR 列表/详情、diff/提交列表/每个 commit diff、评论只读、流水线状态。
- 手动刷新、缓存、loading/error/empty、分区失败。
- 退出标准：真实 Gitea 只读链路可用；大 diff/二进制/分页有降级；E2E 通过。

### P2 评论与审批（2 周）

- 普通评论、行级评论、approve、request changes。
- per-user token、RBAC、幂等、审计、401/403/422 错误 UI。
- 退出标准：两个用户可互相看到评论/审批；Gitea 侧一致；IDOR/权限测试通过。

### P3 合并与保护（2 周）

- 分支保护配置、commit status、merge readiness、merge（squash/merge/rebase）、删分支。
- bot 权限隔离；merge whitelist/approvals whitelist；405/409 处理。
- Gitea HA/备份/恢复演练。
- 退出标准：0 审批不能 merge；bot 不能 approve/merge；Agent MR 全链路到合并。

### P4 高级能力（按需）

- resolve/reply（≥1.26/1.27）、批量 review、AI 审查摘要/风险提示、fine-grained token、多 SCM adapter。
- 退出标准：按版本能力逐项开关；不达标不影响 P1–P3。

## 11. 待确认与旧文档修正

### 11.1 待确认

- Gitea 实际版本（`GET /api/v1/version`）；是否 ≥1.26/1.27。
- Gitea HA/备份预算与 D-08 决策。
- token-minter admin 凭据的安全审批；若不接受，切 OAuth2。
- Enterprise fine-grained token 是否可用。
- 部署版本是否有 merge whitelist、原生 bot 用户。
- 权限矩阵（§5.3）与 unresolved-comment 门禁（先用 `block_on_rejected_reviews`）最终确认。
- Gitea 备份是否覆盖 LFS/附件/webhook 队列/审计日志。

### 11.2 需要修正的旧文档

| 文档 | 冲突/更新 |
|---|---|
| 平台总体设计 | DocRepo 的 MR 元数据边界（只存链接，不存 review）；Gitea 唯一出口；深链/浏览器可达性；RBAC 映射；审计 schema |
| 平台 SRS | FR-REPO/FR-AGENT/FR-UI 增加评审 UI、per-user token、commit status、bot 禁合并、手动刷新；FR-UI-004 流水线实时保留 |
| 内嵌 DSH 架构 | run token vs 任务令牌；Git Broker 经 DocRepo；Workbench mirror/worktree/bundle 细节；MCP 负面清单 |
| 精简流水线 | commit status context/时序/写身份；MR 门禁与 Gitea 对齐；Agent 修复后 approval 失效 |
| 代码仓详情 | 移除“配置”Tab 或改深链；MR diff/提交/评论/审批/合并纳入范围；原型 demo 数据换 BFF DTO |
| 原型/E2E | 删除配置 Tab 断言；加刷新/loading/error/行级评论/request changes/merge/权限用例；接 mock BFF |

## 12. 测试与验收

### 12.1 测试层次

- **单元**：diff parser、merge readiness、错误映射、authz、idempotency、token 加密。
- **契约**：fake Gitea 覆盖 §6.2 端点、分页、错误、大 diff、评论排序；版本矩阵。
- **集成**：compose 起真实 Gitea；用户/team/bot 创建、PAT mint、分支保护、commit status、review、merge。
- **E2E**：只读仓库/MR、手动刷新、评论、approve、request changes、merge、权限错误、Gitea 503、大 diff、二进制。
- **安全**：IDOR（repoId 跨项目）、token 泄漏、bot merge 尝试、XSS 评论、CSRF、暴力/限流。
- **性能**：1000 文件 MR、5000 行 diff、50 条评论、缓存命中、并发刷新。
- **可访问性**：MR tabs 键盘、焦点、aria-live、对比度（沿用原型测试）。

### 12.2 验收标准

- Agent 从 base commit 到 MR 全链路；沙箱无 Gitea 写凭据；Broker 拒绝越权路径/分支。
- 平台可浏览仓库、MR、diff、提交、评论；所有数据来自 Gitea。
- 评论/approve/request changes/merge 以当前用户身份写入 Gitea；Gitea UI 与平台 UI 一致。
- 0 审批不能 merge；bot 不能 approve/merge；request changes 阻塞 merge。
- 手动刷新语义正确；Gitea 故障不返回假数据。
- 跨项目 repoId 返回 404；token 不出现在浏览器/日志。
- Gitea 恢复演练通过；RPO/RTO 达标或评审 UI 有明确降级/SLO。
