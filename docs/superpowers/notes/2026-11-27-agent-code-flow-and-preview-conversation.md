# 对话纪要：自建代码仓 Agent 代码流与任务预览

- 日期：2026-11-26 ~ 2026-11-27
- 参与者：用户、Claude Code
- 目的：记录本轮关于自建 Gitea、远端 DSH 的代码获取/修改/推送、平台自研评审 UI、Agent 任务预览的设计讨论、决策与产出。

## 1. 用户请求时间线

1. 自建代码仓 + 远端 DSH：Agent 需要拿到代码、修改代码、推送代码，如何设计实现。
2. 是否必须用 Gitea；Gitea 是否自带 Web 管理界面。
3. 能否平台自研 UI + 使用 Gitea API。
4. 仓库设置/分支保护/Wiki/Release/组织管理不做；MR 状态和评论不做实时，手动刷新；其他按推荐。
5. 开发完成的 Agent 任务希望有预览入口，用于预览当前需求开发的效果。
6. 预览类似本地改代码、编译后预览本地运行效果。
7. 用户手动打开/关闭预览沙箱；打开后保活；空闲或退出系统等自动关闭。
8. 单用户并发预览沙箱上限 1 个，其他按推荐。
9. 提交代码并记录对话（即本文件）。

## 2. 关键决定

### 2.1 代码仓与 Agent 代码流

- **Gitea 是唯一事实源**：代码、分支、MR、评论、review、审批、合并、分支保护、commit status 都以 Gitea 为准；平台不另存 review 数据。
- **平台自研评审 UI**：DocRepo 扩展为 SCM Gateway/BFF，是唯一 Gitea API 出口和唯一 webhook 接收者；Git Broker 与浏览器都不直连 Gitea API。
- **每用户 Gitea 身份**：平台用户映射 Gitea 用户；专用 token-minter admin（BasicAuth 存 KMS/HSM、IP 白名单、双人控制、全量审计）代铸 per-user PAT；写操作以用户自己的 Gitea 身份执行，不用共享 bot 代批。
- **沙箱零 Git 写凭据**：Workbench 维护 Gitea bare mirror；runner 从 Workbench 取工作区；DSH 只做本地 git 读/commit；runner 以 git bundle 交给 Git Broker，Broker 校验路径白名单/提交元数据/分支规则后经 DocRepo 以项目 bot 身份 push/开 MR。
- **分支/MR**：一个任务一个分支 `agent/<taskId>` + 一个 MR；多仓任务拆多 run、每仓一个 MR；rerun 快进追加，推倒重来开新分支/MR 并关旧 MR，不 force push。
- **Bot 权限**：每项目 AI bot 只 push/开 MR，不能 approve/merge，不是 repo admin，不在 approvals/merge whitelist；MCP 只暴露 commit/open_pr 意图。
- **分支保护**：平台 UI 不做设置页；DocRepo 在项目开通时通过 API 配置 main 禁直推、required approvals、required status checks、dismiss stale approvals、block on rejected reviews、block_admin_merge_override 等。
- **刷新与缓存**：MR 状态/评论手动刷新；30–60 秒只读缓存，key 含 user+project，不持久化 review 状态，写后失效；Gitea 故障返回 503/空态，不做写队列/重放；流水线状态/日志仍走 SSE。
- **Gitea 集成**：版本基线 ≥1.26（resolve）/≥1.27（reply）；`GET /pulls/{index}/files` 无 patch，需拉 `.diff/.patch`；无统一 review comment 列表、无 outdated 字段、无 ETag；BFF 计算 merge readiness；commit status context `platform/mr-check`。
- **可靠性**：Gitea 升级到跨 AZ 主备或 5–15 分钟增量备份，RTO ≤30–60 分钟；评审 UI 单独 SLO；平台不存 review 副本。

### 2.2 Agent 任务预览

- **预览语义**：当前 run 的代码在独立预览沙箱中构建、启动后的可交互效果，类似本地编译运行；不是分支预览部署、不是需求级组合预览、不是静态截图。
- **独立预览沙箱**：预览沙箱独立于 run 沙箱，从 run 快照/分支按需创建；轻量（不跑 DSH engine）；打开/关闭不影响任务状态。
- **每用户 1 个**：单用户并发预览沙箱上限 1 个；打开另一个任务的预览会关闭当前预览；项目配额另计。
- **手动开关 + 系统兜底**：用户可手动打开/关闭；空闲 30 分钟、退出登录、达到最长 8 小时自动关闭；任务删除由 Controller 关闭；任务重跑标记旧预览并提示重建；关闭前 5 分钟提示，可续期。
- **完成门禁**：任务完成时执行短命 preview smoke（构建 + 启动 + 健康检查 + 关键页面/接口探测），通过后停掉；任务进入待审批。按需预览不是完成门禁，不要求沙箱常驻。
- **构建形态**：运行中任务用 dev server（Vite HMR + Go）；完成后任务用生产构建（`pnpm build` + `go build`，静态/二进制 serve）；两者共用代理和 URL 签发。
- **运行时**：web + server 一起跑，单入口反向代理；seed/内存数据，重建即重置；不写 test/prod；独立预览默认，基座内预览作为第二 Tab。
- **代码变化**：预览绑定打开时的 head SHA；任务分支有新提交/重跑时显示“有新提交，当前预览是旧版本”，提供「重新构建」；不自动替换正在看的预览。
- **入口**：任务详情头部/任务抽屉；需求开发/缺陷修复/流水线修复任务；状态 `待审批/待确认/成功` 可用；运行中若有 preview session 显示「实时预览」，否则「预览准备中」（禁用）；分析/设计/测试/运维任务不显示。

## 3. 产出

- 设计 spec：
  - [Gitea 自研评审 UI](../specs/2026-11-26-gitea-native-review-design.md)
  - [Agent 任务预览](../specs/2026-11-26-agent-task-preview-design.md)
- 原型：
  - `prototype/app.js`：Gitea 评审 UI（MR 四 Tab、diff/提交、评论跳转、request changes、merge readiness、mock BFF、手动刷新、loading/error）与按需预览沙箱（打开/关闭/空闲/最长寿命/退出、并发 1、stale、build failure、独立/基座内、桌面/移动）。
  - `prototype/styles.css`：评审与预览视觉。
  - `prototype/README.md`：使用说明与 mock 调试钩子。
- 测试：
  - 9 个 E2E 套件：req 74、defect 25、task 30、project 23、cdp 32、repo 50、preview 28、doc 71、pipeline 34，共 **367/367**。
  - 响应式：1024/820/768/390/320 无横向溢出。
  - 截图：`preview-entry.png`、`preview-desktop.png`、`preview-shell.png`、`preview-mobile.png`、`preview-error.png`、`preview-worker.png`、`preview-320.png`。

## 4. 待确认 / 后续

- Gitea 实际版本（最低 ≥1.26/1.27）、HA 备份预算、token-minter admin 安全审批、Enterprise fine-grained token、merge whitelist、原生 bot 用户。
- 真实 Preview Controller / Preview Gateway / Preview Sandbox、preview smoke、真实 Gitea BFF 与 Git Broker 联调。
- 旧文档冲突修正：DocRepo MR 元数据边界、Git Broker 是否直连 Gitea、深链与浏览器可达性、旧 repo-detail 的 diff/commit/comment 范围、流水线 commit status 契约。
- `.tmp-e2e/preview-test.mjs` 被用户 `.gitignore` 中的 `.tmp-e2e` 规则忽略，未纳入提交；如需保留为仓库测试，需调整 ignore 规则或强制加入。

## 5. 用户原话摘录

- “因为我是自建代码仓，而需要在远端跑dsh，agent必然需要拿到代码、修改代码、推送代码，这块如何设计实现”
- “一定要用gitea吗”
- “gitea是否已经自带web管理界面”
- “能否做平台自研UI+使用gitea的api”
- “仓库设置/分支保护/Wiki/Release/组织管理不需要做；MR 状态和评论的不做实时，手动刷新。其他按照推荐来”
- “按照推荐的来”
- “对于开发完成的agent任务，希望能提供一个预览入口，用于预览当前需求开发的效果”
- “这里的预览，就类似于于本地改了些代码，编译后预览本地运行效果”
- “能不能这么设计，用户可以手动打开关闭预览沙箱，打开后一直保活，若用户在一定时间内没有使用或者退出系统等，自动关闭沙箱。”
- “单用户并发预览沙箱上线1个，其他按照推荐的来”
- “帮我提交代码并记录以上对话内容”
