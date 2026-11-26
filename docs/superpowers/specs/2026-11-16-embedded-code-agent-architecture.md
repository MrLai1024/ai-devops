# 内嵌 DSH 作为代码生成引擎：架构设计方案

- 日期：2026-11-16（v5，决策 D1–D5 确认：DSH + 全栈 Vue/Go + 一期基座加载）
- 状态：草案（待评审；技术方案已按已确认决策定稿）
- 关联：[平台总体设计](2026-10-23-ai-devops-platform-design.md) 第 4 章（Agent 层）、8.3（编码到 test）、8.7（任务状态机）；[平台 SRS](2026-10-23-ai-devops-platform-requirements.md) 3.5（FR-AGENT-*）
- 引擎事实基准：安装版 `@deepseek-ai/dsh@0.2.2-rc.3`（MIT），其 CLI / ACP / SDK / headless 各包 README（见 §14）

## 已确认决策（2026-11-16）

| # | 决策 | 结论 |
|---|---|---|
| D1 | 首个接入引擎 | **DSH（DeepSeek Harness）**，以 ACP v1 为主控制面，headless 为一等补充 |
| D2 | 生成目标 | **任意业务应用**（Web 管理端、全栈、API 服务、H5/小程序、数据作业…），以"应用画像 + 可运行契约"泛化 |
| D3 | 模型出口 | **A 档全代理**（见 §7）：供应商密钥只在网关，沙箱只持 run 级 token；B 档（网关代持 BYOK）仅保留接口 |
| D4 | 节点内核 | **同一个 DSH 版本 + 每节点一个 profile**（澄清 / 方案 / 编码 / E2E / 运维），节点间用产物交接 |
| D5 | 首批应用画像 | **`fullstack-vue-go`（Vue3 + TS 前端 + Go 服务端，单仓全栈）**，第一期交付；**一期即需被平台基座（qiankun）动态加载**；默认只用 Vue；standalone 仅作本地调试/测试模式 |

---

## 0. 结论摘要

1. **内置的是 DSH 的运行时，不是它的界面。** 平台只取 DSH 的内核（agent loop、工具、模型路由、会话持久化、审批），跑在任务沙箱里；平台 UI 仍是 `prototype/` 那套 Agent 任务详情。
2. **接入协议选 ACP v1（`dsh --profile acp`）。** 这是 DSH 官方提供的、面向自动化客户端的标准协议，一条 stdio 连接支持多会话、MCP 挂载、权限请求、取消/关闭/续跑，正好覆盖平台需要的控制面。headless（`--json` + `--session-id`）用于一次性任务与兜底；SDK（JSON-RPC）保留给需要 DSH 专有命令（`/compact`、`/plan`、`/goal`）的节点。
3. **一个 DSH 版本，五个 profile。** 澄清、方案、编码、E2E、运维共享同一内核与同一套工具/权限骨架，差异放在 profile（bundle + patch：人设、工具清单、模型路由、审批策略、技能）。**同一内核 ≠ 同一会话**：节点之间用产物文件交接，编码/E2E 每次新会话，避免上下文膨胀。
4. **任意业务应用靠"应用画像"泛化。** 每个技术栈/形态一份 profile（模板仓库 + 构建/启动/测试命令 + 健康检查 + 部署清单 + 预览端口），契约校验从"微应用契约"升级为"可运行契约"（装得上、编得过、起得来、健康、有测试、无硬编码密钥）。首期只做一个**全栈组合画像**：`fullstack-vue-go`（Vue3 + TS + Go，单仓），**默认按 qiankun 微应用交付，一期即可被基座动态加载**。
5. **模型出口确定全代理（A 档）。** DSH 的 `dsh-llm-pi-ai` 适配器支持自定义 `baseURL` 与 `apiKeyEnv`，因此把它指向平台 LLM Gateway、用 run 级短时 token 当 API Key 即可；沙箱无供应商密钥、无公网，网关负责计量、脱敏、限流、审计。
6. **平台永远握五件事**：任务状态机与租约、工作区与快照、Git 写代理、MCP 工具白名单、预算/门禁/审计。ACP 的 `request_permission` 是引擎侧的闸门，网关与 MCP Hub 是平台侧的闸门，两层都在。

---

## 1. 问题界定

### 1.1 为什么不是"直接让用户用 DSH"

DSH 是一个完整的 agent 产品：有会话、工具、插件、审批、GUI。平台需要的不是"给每个用户开一个 DSH 窗口"，而是**可编排、可审计、可限额、可回收的编码能力**。差异在四件事：

| 平台要求 | 单机 DSH 默认形态 | 需要做的 |
|---|---|---|
| 一次任务一个隔离域 | 用户机器上的长会话 | 每 run 一个沙箱 Pod + 一个 DSH 进程 |
| 凭据最小化 | 本地账号 / 环境变量 / 凭证库 | 服务端 profile 关闭托管凭据与账号，只给 run token |
| 任务可取消/续跑/回放 | GUI 手动中断 | ACP `session/cancel`、`session/resume` + 平台事件落库 |
| 产物与门禁 | 用户自己看 diff | 平台 Workbench 抓 diff、Git Broker 提交、门禁串联 |

### 1.2 "内置"的三种方式

| 方式 | 形态 | 结论 |
|---|---|---|
| 代码内嵌 | 把 DSH 包 import 进平台服务进程 | 不采用：会话/工具/审批与业务进程耦合，多租户状态串味，升级牵连平台 |
| **进程内嵌（默认）** | 每 run 一个沙箱，`dsh --profile acp` 作为独立进程 | **采用**：官方自动化协议、天然隔离、任务结束即销毁 |
| 服务内嵌 | 长驻 DSH 服务，平台远程调用 | 仅作大规模优化项：多会话会共享进程内存与故障域，暂不采用 |

### 1.3 非目标

- 不改 DSH 源码，不 fork 内核；只用 profile/patch/bundle 扩展。
- 不内嵌 DSH 的 Web GUI；平台 UI 自建（原型已具备交互）。
- 不让引擎持有 Gitea 写权限、Harbor、K8s 或 prod 凭据。
- 首期不追求"任意技术栈"：先锁定一种全栈组合（Vue3 + TS 前端、Go 服务端），把整条链路跑通再扩形态。

---

## 2. 总体架构

### 2.1 分层

```mermaid
flowchart TB
    subgraph FE["平台前端（微应用）"]
        TaskUI["Agent 任务详情<br/>消息流 / 工具 / diff / 审批 / 追问"]
        PreviewUI["预览壳（iframe / 端口代理）"]
    end

    subgraph Plat["平台平面"]
        TS["TaskSched<br/>任务状态机 · 租约 · 队列"]
        AO["AgentOrchestrator<br/>工作流 · 节点编排"]
        CR["coding-run 编排服务<br/>TaskSpec · 事件 · 产物 · 预算"]
        AD["Engine Adapter<br/>ACP 客户端 · 事件归一 · 控制"]
        WB["Workbench<br/>bare repo · worktree · 快照"]
        GB["Git Broker<br/>分支/提交/MR 代理"]
        MH["MCP Hub<br/>Streamable HTTP MCP · 任务令牌"]
        LG["LLM Gateway<br/>路由 · 计量 · 脱敏"]
        PG["Preview Gateway<br/>一次性 URL · 端口代理"]
        LED["Run Ledger<br/>事件落库 · 回放 · 成本"]
        POL["Policy / Kill Switch"]
    end

    subgraph Pod["沙箱 Pod（单 run，gVisor）"]
        ACP["adapter/runner sidecar<br/>ACP 客户端 · git · 构建 · dev server"]
        DSH["dsh --profile acp<br/>engine 进程"]
    end

    TaskUI -->|REST / SSE| CR
    CR --> AD
    AO --> CR
    TS --> CR
    AD -->|ACP over stdio| ACP
    ACP --> DSH
    DSH -->|MCP| MH
    DSH -->|模型请求| LG
    ACP -->|diff / 构建结果| AD
    AD --> LED
    LED --> TaskUI
    ACP -->|dev server 端口| PG --> PreviewUI
    WB --> ACP
    ACP -->|提交意图| GB --> WB
    POL --> CR
```

### 2.2 组件职责

| 组件 | 职责 | 不做什么 |
|---|---|---|
| `coding-run` | 把任务翻译成 TaskSpec，创建 run，收事件、产物、审批，执行预算与取消 | 不解析 DSH 内部实现 |
| `Engine Adapter` | ACP 客户端：`initialize`、`session/new`（cwd + MCP + 模型选项）、`session/prompt`、消费 `session/update`、回答 `request_permission`、`session/cancel|close`、`session/list|resume` | 不注入业务数据、不改 engine |
| `Workbench` | bare 仓 + 每 run `git worktree`（base commit 固定）、结束快照、patch 归档 | 不做构建/发布 |
| `Git Broker` | 校验路径白名单后代提交/推分支/开 MR，写 `agent/run/task` 元数据 | 不允许 force push / 受保护分支 |
| `MCP Hub` | 以 Streamable HTTP MCP 暴露平台工具，run 级令牌，schema 校验，调用审计 | 不暴露任意 HTTP 代理 |
| `Preview Gateway` | 为 run 的 dev server 签发一次性只读 URL（TTL/审计），代理 HTTP 与 WebSocket；同时支持"独立预览"与"基座壳内预览"两种入口 | 不暴露集群内网 |
| `Run Ledger` | `run_event` append-only、游标回放、成本归集 | 不替代业务库 |

### 2.3 沙箱内拓扑（两个进程，没有 mcp-bridge）

- `dsh`：`dsh --profile acp`，stdio 协议；cwd = `/workspace`（worktree）。工具：内置 read/write/edit/bash/pwsh（受 profile 与 DSH `sandboxPolicy` 约束）+ ACP 注入的 MCP 工具。
- `runner`（sidecar，同时是 ACP 客户端）：git 操作、构建、测试、dev server、diff 抓取、事件上行。ACP 是 stdio，因此客户端必须同 Pod；平台与 runner 之间走内部 HTTP/SSE。
- 不需要 mcp-bridge：ACP `session/new` 直接接受 Streamable HTTP MCP（URL + headers），把 MCP Hub 作为 MCP server 注入即可；个别只提供 stdio 的工具（如本地 Playwright）由 runner 声明为 stdio MCP。
- 工作卷 `emptyDir`，任务结束销毁；`$DSH_HOME` 也在空目录里，profile 由镜像预置（只读）拷贝，会话持久化仅存活于本次 run（需要跨 run 续跑时由平台用 `--session-id`/`session/resume` + 持久化卷实现）。

---

## 3. 引擎接入协议：DSH 的三种自动化面

DSH 提供三个可编程入口（同一版本、同一内核），选型如下：

| 维度 | headless（`--profile headless`） | **ACP（`--profile acp`，主选）** | SDK（`--profile sdk`） |
|---|---|---|---|
| 协议 | CLI + NDJSON（`--json`） | ACP v1 / JSON-RPC over stdio | DSH SDK JSON-RPC over stdio |
| 会话 | 一进程一任务，`--session-id` 续跑 | 一条连接多会话，`list/resume/close` | 一个进程多会话，`session/resume` |
| 多轮 | 需重启进程续跑 | 同会话多次 `session/prompt` | 同会话多次 prompt |
| 事件 | `session/status/text/thinking/tool_call/tool_result/final/error`（提交点） | `session/update`：消息/思考块、工具生命周期、配置变更、上下文用量 | 全量 `session.event` + `session.status` |
| 取消 | 杀进程 | `session/cancel`（协议内） | **wire 无 per-prompt cancel**（只有进程关闭） |
| 关闭会话 | 进程退出 | `session/close` | wire 无 per-session close |
| 工具注入 | profile 静态组合 | **每会话 MCP 声明**（stdio / Streamable HTTP） | profile 静态组合 |
| 审批 | `--approval-policy ask|never`，无实时审批通道 | **`session/request_permission`**，客户端自动应答 | `initialize.approvalRequests` + `approval/request` |
| 专有能力 | 一次性任务 | 仅标准 ACP 子集（无 plans/commands/terminals/fork） | `/compact`、`/permission`、`/plan`、`/goal`、`user-questions` |
| 适用 | E2E 一次性跑、运维诊断、文档作业、CI | **编码主链路、需要取消/续跑/审批的任务** | 需要 DSH 专有命令或更细事件时 |

**决定**：编码、方案、澄清走 ACP；E2E 与运维的一次性动作走 headless；SDK 作为 ACP 的"增强适配器"按需启用（例如需要 `/compact` 主动压缩、`/plan` 计划模式）。三者共用平台侧 CRP，前端无感。

已知限制（写进设计约束，不要当成 bug）：

- ACP 的 `session/update` 是**提交点**粒度，不是 token 级；思考/消息块在模型步提交时到达。UI 用打字机效果补齐观感，不承诺逐 token。
- ACP 只支持**一个主工作区**（cwd），不支持额外目录；因此一个 run 只挂一个 worktree。
- ACP 不支持 plans / commands / terminals / `session/load` / fork；计划门禁由平台产物（`plan.md`）承担，不依赖 DSH plan mode。
- ACP 的 `session/resume` 恢复会话但不重放历史；平台必须以 Run Ledger 为准，不能依赖引擎补历史。
- ACP 的 MCP 只支持 stdio 与 Streamable HTTP（不支持 SSE 传输）；工具描述由平台 MCP Hub 提供。
- SDK 的 wire 没有单会话关闭/取消，长任务必须靠进程级回收；这也是编码主链路不选 SDK 的原因。

### 3.1 CRP（CodingRun Protocol）与 ACP 的映射

平台对外仍是 CRP；适配器把 ACP 语义映射为 CRP 事件。

| CRP 事件 | ACP 来源 | 备注 |
|---|---|---|
| `run.started` | `session/new` 返回 | 记录 sessionId、cwd、模型选项 |
| `message.block` / `thought.block` | `session/update`（assistant message / thought chunks） | `mode: append|replace`，块级 |
| `tool.call` / `tool.result` | `session/update` 的 tool_call / tool_call_update | 保留 title、kind、状态、原始内容（截断） |
| `plan.updated` | 平台解析 `plan.md` 产物 | 不依赖 ACP plans |
| `file.changed` / `diff.summary` | runner `git status/diff`（含未跟踪文件） | 引擎不负责报 diff |
| `build.result` / `test.result` | runner 执行命令 | 结构化错误回灌 |
| `permission.requested` | `session/request_permission` | 平台策略引擎自动应答（allow-once / reject） |
| `context.usage` | `session/update`（context usage） | 用于预算与交接阈值 |
| `token.usage` | LLM Gateway 计量（按 run token 归集） | 引擎侧不计量，避免双口径 |
| `run.finished` | `session/prompt` 结算 + `session/close` | 结算原因取 ACP stop reason |
| `warning` / `error` | `session/update` 错误、进程退出、策略拒绝 | 错误分类 retryable/permanent/policy |

CRP 的 TaskSpec 保持 §3.1 的结构，只把 `engine` 字段具体化为：

```jsonc
"engine": {
  "name": "dsh",
  "version": "0.2.2-rc.3",
  "profile": "coding",                  // 见 §4
  "profile_digest": "sha256:...",
  "acp": { "cwd": "/workspace", "mcp": [{ "name": "platform", "url": "https://mcp-hub/run/xxx", "headers": {"authorization": "Bearer <run-token>"} }] },
  "model": { "provider": "platform-gateway", "model": "deepseek-v4-pro", "reasoning_effort": "high" }
}
```

### 3.2 控制面（平台 → 适配器 → ACP）

| 平台动作 | ACP 调用 | 说明 |
|---|---|---|
| 启动 | `initialize` → `session/new` | 校验绝对 cwd、MCP 声明、模型选项 |
| 追问/追加指令 | `session/prompt` | 同一会话排队；一次一个 prompt 在飞 |
| 取消 | `session/cancel`（`$/cancel_request`） | 无 prompt 在飞时取消自主工作 |
| 结束 | `session/close` | 静默取消、排空更新、flush 持久化 |
| 续跑 | `session/list`（cwd 过滤）→ `session/resume` | 断线重连/长任务恢复 |
| 切模型 | `session/set_config_option` | 返回完整配置态 |
| 审批 | `session/request_permission` 应答 | 一次性 allow/reject，不缓存 |
| 预算/步数 | 平台侧硬限 + 监控 `context.usage` | 超限先取消，再收尾 |

---

## 4. 统一内核：一个 DSH，五个 profile

### 4.1 profile 设计

DSH 的 profile 是"按顺序叠加的 bundle + patch 层"（`$DSH_HOME/profiles/<name>` 下的 `package.json` 与 `cordis.patch.yml`）。每个节点一个 profile，镜像内预置、只读挂载：

| profile | 角色 | 工具与能力 | 输出产物 | 会话策略 |
|---|---|---|---|---|
| `clarify` | 需求澄清/头脑风暴 | `ask_user_question`、只读文件、知识库 MCP、skills（brainstorm/explore） | `analysis.md`、`questions.json` | 长会话，多轮 `session/prompt`，可 resume |
| `design` | 需求分析 / 方案设计 | 只读仓库、文档 MCP、plan 技能 | `prd.md`、`design.md`、`tasks.json`、`test-plan.md` | 新会话，读 clarify 产物 |
| `coding` | 功能实现 | 读写文件、bash/pwsh、构建/测试、预览、MCP Hub | 分支、patch、MR、`run-report.md` | 新会话，从 base commit 起跑 |
| `e2e` | E2E 验证 | 浏览器工具、终端、测试框架、预览 URL | 用例、报告、截图、缺陷单 | 一次性或短会话 |
| `ops` | 运维诊断 | 只读观测 MCP（Prom/Loki/Jaeger/K8s 只读） | 诊断报告、工单 | 短会话 |

公共 patch（所有 profile 共享）：

```yaml
# 片段示意（条目 id 以实际 profile 的 --dump-config 为准）：编码 profile 的平台补丁
- id: llm-pi-ai
  config:
    providers:
      platform-gateway:
        api: openai-completions
        baseURL: http://llm-gateway.internal/v1
        apiKeyEnv: DSH_RUN_TOKEN          # run 级短时令牌，非供应商真 key
        models: [...]                      # 由网关能力目录下发
- id: deepseek-account
  disabled: true                          # 关闭账号登录
- id: credentials
  disabled: true                          # 关闭托管凭据库（headless 默认已关）
- id: tool-plugin-manager
  disabled: true                          # 模型不得自行装插件
- id: tool-web
  disabled: true                          # 关闭公网检索/抓取（需要时改走网关）
- id: sandbox-policy
  config: { mode: workspace-write }       # 进程级第二道沙箱
```

要点：

- **能力是人设 + 工具清单 + 技能的差集**，不是靠提示词"请不要"。
- 模型路由在 profile 里固化，但 ACP 允许按会话覆盖 `model` / `reasoning_effort`（例如方案用强模型、E2E 用快模型）。
- 审批策略：无人值守 run 用 `never`（fail closed），交互式用 `ask` 并把 `request_permission` 转平台审批；预授权范围由 profile 工具清单 + MCP Hub scopes 承担。
- 版本固定：profile 与 `dsh` 版本一起打进镜像，`engine_version` 记录 digest；`0.2.2-rc.*` 属 RC 节奏，升级必须跑契约测试与黄金任务集。

### 4.2 节点间交接：产物而不是上下文

```mermaid
sequenceDiagram
    participant U as 用户
    participant C as clarify(长会话)
    participant D as design
    participant K as coding
    participant E as e2e

    U->>C: 需求 + 多轮澄清
    C-->>U: analysis.md + questions.json
    U->>D: 确认分析
    D-->>U: prd.md + design.md + tasks.json
    U->>K: 确认方案（可选人工卡点）
    K-->>U: 分支 + patch + 预览 + MR
    K->>E: MR / 预览就绪事件
    E-->>U: 用例 + 报告 + 缺陷
```

原则：

1. 每节点一次 run（clarify 例外，可跨轮续跑），**不把一个节点的历史塞进下一个节点**；下一个节点只读产物文件与 repo map。
2. 产物是**结构化文件**（Markdown + JSON），进 Workbench，天然可审、可回滚、可被 RAG 索引。
3. 用户中途改主意 → 回到对应节点的 run，用 `session/resume` + `session/prompt` 追加指令，不回滚整条链。
4. 同一内核的好处：工具、审批、审计、成本口径、升级路径只有一套；差异只在 profile 与技能。

---

## 5. 代码生成流水线（任意业务应用）

### 5.1 应用画像（App Profile）

"任意业务应用"不能靠一个模板硬撑。平台用**画像**描述一类应用：一份版本化 YAML + 一个模板仓。首期只做一个**组合画像**：全栈子应用 = Vue3 + TS 前端 + Go 服务端，交付一个可运行、可部署的工程。

```yaml
id: fullstack-vue-go
display: 全栈子应用（Vue3 + TS + Go）
stack: [node22, pnpm, go1.23]
scaffold: git://templates/fullstack-vue-go#v1
mode: microapp                       # 一期默认：qiankun 微应用；standalone 仅供本地调试/测试
base:
  compatible: "^1.2"                 # 与基座清单（RouteMgmt）对齐的兼容范围
  active_rule: "/apps/:appId"
  api_prefix: "/api/apps/:appId"     # 生成应用 API 统一挂平台网关下
layout:
  web:    { dir: web,    dev: pnpm dev --port 5173, build: pnpm build, test: pnpm test }
  server: { dir: server, run: go run ./cmd/server --port 8080, build: go build ./..., test: go test ./... }
  proxy:  { "/": 5173, "/api/apps/:appId": 8080, "ws": "/ws" }
  deploy: { dockerfile: deploy/Dockerfile, compose: deploy/compose.yaml, helm: deploy/helm }
contract: [both_build, both_start, health_ok, api_contract_matches, qiankun_lifecycle, standalone_boot, style_isolated, no_global_pollution, env_config_required, no_hardcoded_secret, readme_present]
```

模板仓约定（单仓）：

```
web/        Vue3 + TS + Vite + 组件库 + 请求层（统一 base = /api）
server/     Go：cmd/（入口）、internal/（domain/service/handler）、migrations/、openapi.yaml
deploy/     Dockerfile（多阶段）、compose.yaml、helm/
docs/       README、env.example
```

前端调后端统一走相对路径 `/api/apps/<appId>`：本地与预览由 runner 反向代理同源转发，生产由平台网关/RouteMgmt 同源代理——从根上避免 CORS 与硬编码域名；在基座内加载时也不会与平台自身 `/api` 冲突。

画像清单：

| 画像 | 形态 | 预览 | 说明 |
|---|---|---|---|
| **`fullstack-vue-go`** | 单仓：`web/` + `server/` + `deploy/` | 单入口反代：`/` → Vite，`/api/apps/<id>` → Go；另可挂基座壳 | **首期唯一画像**；默认 Vue3 |
| `fullstack-vue-go@standalone` | 同上，独立启动 | 同上（不含基座壳） | 仅本地调试/测试用，不作为交付形态 |
| `h5-vue` | 移动端静态 | 静态 + 移动视口 | 二期 |
| `data-job-go` | 批处理 | 无预览 | 二期 |

> React 暂不做：组件画像可插拔，未来要支持时加一个 `web-react` 组件画像与模板即可，服务端与部署壳不变。

画像的版本与 `engine_version` 解耦：模板升级单独灰度；编码 run 记录所用画像版本。

### 5.2 可运行契约（替代"微应用契约"）

门禁从"产出代码"变成"产出可运行的东西"：

| 检查 | 手段 | 失败处理 |
|---|---|---|
| 装得上 | `web` 的 `pnpm i`（锁文件）+ `server` 的 `go mod download`（走 GOPROXY 代理） | 回灌引擎修复（≤3 轮） |
| 编得过 | 双端构建：`pnpm build` + `go build ./...` + `vue-tsc` | 回灌 |
| 起得来 | 双端启动：Vite 5173、Go 8080；单入口代理可用 | 回灌（附启动日志尾部） |
| 活得好 | `/healthz` 200、经代理的 `/` 200、页面可渲染 | 回灌 |
| 接口对得上 | `openapi.yaml` 与实际路由一致；前端只调 `/api`；不依赖 CORS | 回灌 |
| 测得过 | `pnpm test` + `go test ./...` 全绿；E2E 由 e2e 节点补 | 回灌 |
| 配得清 | `env.example` 覆盖双端外部依赖；无硬编码密钥（正则 + 熵扫描） | 直接阻断 |
| 交得出 | 多阶段 `Dockerfile` 可构建、`compose.yaml` 可起、`helm/` 有 values、README 有启动说明 | 阻断 |
| 挂得上（基座） | 导出 `bootstrap / mount / unmount`；重复挂载、卸载幂等；`__POWERED_BY_QIANKUN__` 区分独立/基座两种入口 | 阻断 |
| 独立能跑 | 非 qiankun 环境可独立启动（本地调试与测试用），与基座模式共用同一份源码 | 阻断 |
| 资源路径 | publicPath 运行时取 `__INJECTED_PUBLIC_PATH_BY_QIANKUN__`，不硬编码域名/端口/子路径 | 回灌 |
| 路由与激活 | `createWebHistory(props.basePath)`；activeRule 与 RouteMgmt 清单一致 | 阻断 |
| 样式隔离 | 组件样式 scoped；无全局 reset/全局选择器；实验/严格沙箱下无错位 | 回灌 |
| 无全局污染 | 不挂 `window` 全局变量；unmount 清理定时器、事件监听、未完成请求 | 回灌 |
| 通信契约 | 只经 props + qiankun `initGlobalState`；不读写基座 DOM、不直接操作基座路由 | 阻断 |
| 降级 | 子应用加载失败时展示降级页，不阻塞基座其他模块 | 阻断 |

### 5.3 阶段化生成与门禁

| 阶段 | 引擎动作 | 门禁 |
|---|---|---|
| G1 计划 | 读 `design.md` + repo map，产出 `plan.md`：页面清单、Go 接口清单（openapi 草稿）、数据模型、文件清单 | 文件数 ≤ 上限；不触 denied_paths；接口清单经人工确认（可选） |
| G2 骨架 | 双端骨架跑通：Vite 页面 + Go `/healthz` + 代理连通；web 侧接入 qiankun 生命周期，可在基座壳里挂载 | 双端构建通过、独立预览与基座内预览都能打开 |
| G3 页面与数据 | 逐页生成 UI；Go 实现接口（先内存 + seed，再数据库）；页面在基座内正常渲染与路由 | 双端构建 + 双预览可渲染 + 接口可调 |
| G4 交互与联调 | 表单、筛选、状态流转、错误处理、同源 `/api/apps/<id>` 联调；跨应用通信只走 props/globalState | 双端构建 + 单测 + 契约检查 |
| G5 测试 | 双端单测；E2E 覆盖独立与基座内两种模式，交由 e2e 节点 | 测试全绿或显式标注理由 |
| G6 交付 | 整理 diff、提交、开 MR | 人工审批 → CICD |

### 5.4 边生成、边编译、边渲染

```mermaid
sequenceDiagram
    participant D as dsh (ACP)
    participant R as runner
    participant B as 构建/测试
    participant G as Preview Gateway
    participant U as 浏览器

    D->>R: 写文件（worktree）
    R->>R: 变更检测（debounce）
    R->>B: build / typecheck / test（增量）
    B-->>R: 结构化结果
    R-->>D: tool result（经 MCP 或 patch 事件）
    R->>G: 注册预览（端口 + TTL）
    G-->>U: 一次性 URL
    U->>G: HTTP / WS（HMR）
    G->>R: 代理到 dev server
```

- 预览是**一次性、只读、带 TTL** 的 URL；数据默认用 seed/内存，联调期再切 test 环境数据库。
- runner 同时拉起 Vite（5173）与 Go（8080），单入口反向代理：`/` → Vite、`/api/apps/<id>` → Go、HMR WebSocket 一并代理；健康检查覆盖两个进程。
- **两种预览目标**，同一个 run 都可打开：
  - **独立预览**：直接打开代理入口，用于调试与 standalone 模式的 E2E。
  - **基座内预览**：平台提供一个与生产基座同一注册契约的**预览壳**（轻量、无平台会话），通过 qiankun 注册子应用入口；壳与子应用同源（独立 preview 域名/端口），路由 `/apps/<id>`，API 走 `/api/apps/<id>`；壳用一次性 token 鉴权，不携带平台 Cookie。
- 基座内 HMR 可用，但 qiankun 重新注册会导致整页刷新；若在目标浏览器上不稳定，退化为"变更即重建 + 壳内重载"，不影响生成正确性。
- 构建/测试结果以结构化错误回灌（`file:line:code`），引擎修复轮次 ≤ 3；同类错误重复或无 diff 立即停。
- 首屏优先：骨架先可渲染，页面渐进补齐；用户可中途取消或批注（批注转 `session/prompt` 追问）。

### 5.5 上下文治理

| 手段 | 用法 |
|---|---|
| repo map | tree-sitter 索引（符号、依赖、文件摘要），按需展开，不喂全量源码 |
| 工作集 | `plan.md` 固定本次涉及文件；越界需理由 |
| DSH 压缩 | base 自带 compaction（自动 + 工具结果剪枝）；需要主动压缩时用 SDK 适配器发 `/compact` |
| 节点隔离 | 一次 run 只做一类事（见 §4.2），上下文不跨节点继承 |
| 产物索引 | 需求/方案/契约/组件库入 RAG，经 MCP 检索并带引用 |
| 阈值交接 | `context.usage` 达 80% 发 warning；达 95% 强制收尾并开新 run（从 `plan.md` 续） |
| 模板与 codemod | 重复结构用模板/脚本，减少 token 与风格漂移 |

### 5.6 自修复与 E2E

- 输入：`build.result`、`test.result`、E2E 失败、人工 reject 理由。
- 规则：同类失败 ≤ 3 轮；每轮给出假设与改动范围；无进展转人工，保留最后一次 patch 与日志。
- E2E 节点用同一 DSH 内核（e2e profile）：Playwright 脚本 + 浏览器工具，跑预览或 test 环境；**用例需覆盖独立模式与基座内模式**（挂载、路由切换、卸载后无残留、加载失败降级），失败样本回灌编码 run。
- MR 通过后进入既有 CICD（8.3/8.4），编码链路不绕过审批与产线。

---

## 6. 工具面（MCP Hub）

ACP `session/new` 直接挂载 MCP server（Streamable HTTP），平台工具无需写进 DSH。

| 工具 | 语义 | 风险 | 审批 |
|---|---|---|---|
| `repo.search` / `repo.read` | 只读检索（工作集优先） | 低 | 否 |
| `git.status` / `git.diff` | 工作区状态 | 低 | 否 |
| `git.commit`（意图） | 请求 Git Broker 提交 | 中 | 路径白名单 |
| `git.open_pr` | 请求开 MR | 中 | 策略/人工 |
| `knowledge.search` / `docs.read` | 知识库与文档（带引用） | 低 | 否 |
| `build.run` / `test.run` | runner 内执行 | 中 | 预算/并发 |
| `preview.publish` | 注册预览会话 | 中 | TTL/配额 |
| `capability.*` | 平台能力目录 | 中 | 按 scope |
| `issue.update` | 回写需求/缺陷 | 低 | 否 |

两层权限：

1. **DSH 层**：profile 工具清单 + `request_permission` + `sandboxPolicy`（进程级）。
2. **平台层**：MCP Hub 的 run token scope + 工具级审批 + Git Broker 路径校验 + 网关出站策略。

`repo.write` 不提供：文件写入走工作区文件系统（引擎的 write/edit 工具），由 runner 的 git 感知与快照兜底。

---

## 7. 模型出口与密钥（决策 D3：A 档已确认）

**这一点决定的是"沙箱里的 DSH 能不能自己拿钥匙、自己出门"**。模型请求从 engine 到供应商的链路，只有三种治理档位：

| 档位 | 形态 | 密钥位置 | 计量/脱敏/审计 | 适用 |
|---|---|---|---|---|
| **A. 全代理（已选定）** | DSH 的 provider `baseURL` 指向平台 LLM Gateway；DSH 拿的是 run 级短时 token | 供应商真 key 只在网关（KMS） | 全部在网关 | 生产、多租户、默认 |
| B. 网关代持 BYOK（仅留接口） | 项目自带供应商 key，存平台凭据服务，注入点仍在网关 | 平台 KMS，按项目绑定 | 全部在网关，账单归集到项目 | 客户有自有合同/额度时再开 |
| C. 引擎直连（禁止） | key 注入沙箱，沙箱可出公网 | 沙箱内 | 无 | 仅本地开发/离线演示 |

A 档在 DSH 上的落法（已核对该版本能力）：

- `dsh-llm-pi-ai` 适配器支持每个 provider 声明 `baseURL`、`api`（如 `openai-completions`）、`apiKeyEnv`（凭据引用，**密钥不写进配置文件**）与 `models`。
- 因此 profile 里写 `baseURL: http://llm-gateway.internal/v1`、`apiKeyEnv: DSH_RUN_TOKEN`，由沙箱注入 run 级 token；网关校验 token → 映射项目/任务 → 注入真 key → 计量 → 脱敏 → 转发。
- 网络策略只放行 `llm-gateway`、`mcp-hub`、`pkg-proxy`；`tool-web`（公网检索/抓取）默认关闭；`deepseek-account`、托管凭据库、`plugin_manager` 默认禁用（headless 的默认行为可作为基线）。

为什么不能选 C（即使技术上可行）：

1. **代码与需求全文出圈**：生成的是客户业务代码，直连意味着未经审计的第三方链路。
2. **密钥不可控**：agent 的 bash/read 工具能读到环境变量，密钥等于暴露给模型与任意工具。
3. **无计量与配额**：无法按项目归集成本、无法限流、无法熔断。
4. **合规**：审计、脱敏、数据驻留全部失效；破坏"沙箱无密钥"这一隔离前提。

B 档不是"绕过网关"，而是"网关换一把钥匙"：密钥托管、注入点、计量点都不变，只是计费主体变成项目。**A 档是默认且唯一的生产形态；B 档只保留接口，不实现；C 档明确禁止（网络策略上也让它出不去）。**

A 档带来的三个工程约束（要在网关侧落实，不能只写在文档里）：

1. **网关成为关键路径**：它挂掉等于所有编码任务停摆。需要独立容量池、超时/重试、按项目排队与熔断，并在网关不可用时把任务置 `WAITING_RESOURCE` 而不是失败。
2. **模型目录由网关下发**：profile 里 `models` 列表与网关能力目录同源，避免引擎"看到一个调不通的模型"。
3. **run token 的最小权限**：只允许 `chat.completions` 与既定模型白名单，TTL ≤ run 上限 + 5 分钟，撤销在 run 取消/结束时立即生效。

---

## 8. 安全与治理（DSH 特有）

| 风险 | 护栏 |
|---|---|
| 模型自行装插件/改配置 | `tool-plugin-manager` 禁用；profile 只读；`--patch` 不接受用户输入 |
| 账号/凭据残留 | `deepseek-account`、`credentials` 禁用；`$DSH_HOME` 每次 run 新建 |
| 公网出站 | NetworkPolicy 白名单；`tool-web` 关闭；依赖走平台代理仓 |
| 命令越界 | DSH `sandboxPolicy`（workspace-write）+ 容器 gVisor + 路径白名单 |
| 会话/日志泄露 | 会话 JSONL 落 run 卷，run 结束归档加密对象存储；日志脱敏 |
| 供应链 | 镜像 digest 固定、SBOM、签名；`dsh` 与 profile 同版本发布 |
| 失控循环 | 平台预算（步数/文件/Token/时长）+ `context.usage` 监控 + kill switch |
| 误发布 | 编码 profile 无部署能力；prod 晋升仍走 CICD 人工审批 |

运维约束（易被忽略）：

- **stdout 纯净**：ACP/SDK 的 stdout 只走协议帧，profile 不得挂 stdout logger，否则协议损坏。
- **profile 是可信组合**：平台自建 profile 才可注入，不接受租户提供 patch。
- **单主工作区**：一个 run 一个 worktree；多仓需求拆成多个 run。
- **RC 版本**：DSH 当前为 `0.2.2-rc.*`，升级按"镜像 + profile + 契约测试 + 黄金任务集"整体推进，不追单点热更。

---

## 9. 可观测、评测与成本

- **事件**：`run_event` 保留 ACP 提交点事件与平台事件；原始会话 JSONL 归档（30 天热、180 天冷）。
- **SLI**：run 成功率、time-to-first-preview、构建通过率、修复轮次、人工返工率、单任务成本。
- **SLO 示例**：编码 run 成功率 ≥ 85%（演示级）；首字节预览 ≤ 90 s；取消生效 ≤ 10 s。
- **评测**：黄金任务集（每个画像 3 个应用 + 20 条验收用例）；DSH 版本、profile、模型路由变更必须回放跑分，不达标不灰度。
- **成本**：网关按 run token 归集；无 BYOK 绕过；成本看板按项目/节点/画像拆分。

---

## 10. 数据模型与 API

### 10.1 表（新增）

| 表 | 关键列 | 说明 |
|---|---|---|
| `coding_run` | id, task_id, project_id, app_id, engine_version_id, profile, acp_session_id, status, base_commit, branch, epoch | 一次运行 |
| `run_event` | run_id, seq, type, payload(jsonb), ts | 按月分区，游标索引 |
| `run_artifact` | run_id, type, ref, sha256 | patch/报告/截图/MR |
| `engine_version` | dsh_version, profile_digest, image_digest, crp_version, status | 灰度与回滚单位 |
| `app_profile` | id, version, stack, scaffold_ref, commands, contract | 应用画像 |
| `workspace_snapshot` | run_id, ref, base_commit | 恢复与审计 |
| `preview_session` | run_id, url_token_hash, expires_at, port | 预览生命周期 |
| `run_approval` | run_id, kind, actor, decision, reason | 审批留痕 |
| `run_cost` | run_id, model, tokens, cost | 成本归集 |

### 10.2 API

```http
POST /v1/coding-runs                    # {task_id | task_spec} → 202 {run_id}
GET  /v1/coding-runs/{run_id}           # 状态、摘要、产物
GET  /v1/coding-runs/{run_id}/events?after_seq=&follow=1   # SSE + Last-Event-ID
POST /v1/coding-runs/{run_id}:control   # cancel/pause/resume/approve/reject/revise/chat/rerun
GET  /v1/coding-runs/{run_id}/artifacts
POST /v1/coding-runs/{run_id}/preview   # → {url, expires_at}
GET  /v1/engines                        # 可用 DSH 版本与 profile
```

内部：`POST /internal/runs/{id}/events`（runner → coding-run 批量上报）、`GET /internal/runs/{id}/control`（SSE 下发控制指令）。

---

## 11. 部署与容量

- **镜像**：`dsh-engine:<dsh-version>-<profile-digest>`，内含 Node 24、`@deepseek-ai/dsh` 指定版本、预置 profiles（只读）、工具链（Node22 + pnpm + Go 1.23，全栈画像都用到）。
- **进程**：`dsh --profile <node> --help` 可作为健康探针（不启动 agent）；`acp` 启动后由 runner 完成 `initialize` 握手并上报 ready。
- **预热池**：预拉镜像与 Pod，不含源码；run 到来挂新工作卷。
- **容量**：engine 2 vCPU/4 GiB，runner 1 vCPU/2 GiB，构建峰值另计；单 Pod 一次 run，并发由池大小限流。
- **灰度**：`engine_version`（dsh 版本 + profile digest）按项目白名单 5%→25%→100%，异常回滚；进行中的 run 不受影响。

---

## 12. 实施路线

| 阶段 | 产出 | 退出标准 |
|---|---|---|
| P0 契约先行（1 周） | CRP schema + mock adapter + 前端事件流 | 用 mock 事件完整演示任务详情（消息流/工具/diff/审批/追问/取消） |
| P1 headless 跑通（3 周） | `dsh --profile headless --json` + worktree + 双端构建 + 双预览（独立/基座壳）+ MR | 1 个 `fullstack-vue-go` 应用从 `design.md` 到 MR 全链路；能被基座壳加载并完成路由切换 |
| P2 ACP 控制面（2 周） | `dsh --profile acp` 适配器：会话、取消、续跑、权限应答、上下文用量 | 取消 ≤10 s；断线可 resume；审批走平台策略 |
| P3 五节点（2–3 周） | clarify/design/coding/e2e/ops profiles + 产物交接 + 门禁 | 一条需求从澄清到 E2E 报告打通，人工卡点生效 |
| P4 画像与评测（2 周） | 第二个画像、黄金任务集、成本看板、基座兼容矩阵 | 全栈画像可复现跑分；升级需评测 |
| P5 生产化 | 配额、HA、审计导出、SLO | 容量演练 + 故障演练通过 |

---

## 13. 风险与开放问题

| # | 问题 | 影响 | 处理 |
|---|---|---|---|
| 1 | ACP 只有提交点事件，无 token 级流式 | UI 观感 | 打字机渲染 + 块级事件；不承诺逐 token |
| 2 | ACP 无 plans/commands | 计划门禁 | 平台 `plan.md` 产物 + 人工卡点 |
| 3 | DSH 为 RC 版本、迭代快 | 升级风险 | 镜像固定 + 契约测试 + 黄金任务集 |
| 4 | 任意技术栈成本高 | 画像扩张慢 | 先锁一个全栈画像；工具链进镜像按需扩 |
| 5 | 预览端口/多服务 | 联调复杂 | runner 反向代理 + 健康检查 |
| 6 | 长任务跑偏 | 成本与质量 | 无 diff/重复错误即停；预算硬限 |
| 7 | MCP 工具描述质量 | 误调用 | 工具 schema 与示例由平台维护，审计调用 |

**剩余待定（不阻塞 P0/P1）**：

1. **qiankun + Vite 的构建方案**：用 `vite-plugin-qiankun`（导出生命周期、dev 模式）还是 webpack 的 UMD 输出？建议 P0 先做兼容 spike：Vite 方案通过就用 Vite（与 Vue3 模板一致），不通过则模板退 webpack，代价是多一份构建配置。
2. 基座兼容策略：子应用需声明 `compatibleBase` 范围，基座清单（RouteMgmt）校验版本；不兼容时展示降级页而不是白屏——版本号规则需与前端组约定。
3. 生成应用 API 前缀 `/api/apps/<appId>/` 是否由 RouteMgmt 统一签发并写入清单（建议是），否则前后端各自拼前缀必然漂移。
4. 预览壳用"独立轻壳"还是"生产基座 + 预览模式"？建议独立轻壳（同一注册契约、无平台会话），避免预览影响真实基座状态。
5. 预览数据层：实施路线 P1 用内存 + seed（快、零依赖），P3 起切 compose 里的 Postgres——是否按这个节奏？
6. Go 的 GOPROXY / sumdb 走平台代理的具体配置，需与基础设施确认（`GOPROXY=<mirror>,direct`、`GONOSUMDB` 策略）。
7. 单仓里是否强制包含 `deploy/`（Dockerfile + compose + helm 骨架）：建议强制，作为"交得出"契约的一部分。
8. LLM Gateway 的容量与 SLO（A 档的关键路径）需单独出容量模型。

---

## 14. 与现有设计文档的衔接与参考

### 14.1 改动点

1. `4.1`：`coding-agent` 改为 `coding-run` + `Engine Adapter` + `runner`；新增 `workbench`、`git-broker`、`preview-gateway`。
2. `4.2`：Coding 行的工具白名单改为"profile 工具清单 + MCP 工具表"；人工卡点增加"计划确认（可选）"。
3. `4.4`：沙箱拓扑改为 `dsh` + `runner` 两进程；`emptyDir` 工作卷与 `$DSH_HOME` 生命周期。
4. `8.3`：时序改为 `TaskSched → coding-run → adapter → dsh(ACP) → Git Broker → CICD`。
5. `8.7`：`RUNNING` 增加 `PAUSED`；重跑语义按 ACP resume / checkpoint 定义。
6. `15.1` 事件目录：新增 `coding.run.*`、`coding.preview.*`、`engine.version.*`。
7. `SRS 3.5`：新增 FR-AGENT-019（引擎可插拔）、020（事件回放）、021（工作区与 Git 代理）、022（阶段门禁与预览）、023（引擎灰度评测）、024（模型出口与计量）。
8. **术语与边界变化（重要）**：平台总体设计原本把"生成应用"（AI 生成并部署的业务应用）与"前端微应用"（平台 UI 的 4 个子应用）定义为两类；按 D5，生成的全栈子应用以 **qiankun 微应用形态**接入基座。需同步更新总体设计 3.10、5.x 与术语表，明确"生成应用默认是可被基座加载的全栈微应用，也可 standalone 运行"。
9. `prototype`：任务详情增加"双预览"入口（独立 / 基座壳）与微应用契约检查结果展示。

### 14.2 参考（安装版本 `0.2.2-rc.3` 的包文档）

| 主题 | 包 / 文档 |
|---|---|
| CLI 入口模式、profile 层叠 | `@deepseek-ai/dsh` README（`docs/user/guide`） |
| ACP 协议矩阵与限制 | `@deepseek-ai/dsh-acp` README、`@deepseek-ai/dsh-acp-app` README |
| headless 与 `--json` 事件 | `@deepseek-ai/dsh-headless` README |
| SDK JSON-RPC、审批、用户提问 | `@deepseek-ai/dsh-sdk-jsonrpc-server` README、`@deepseek-ai/dsh-sdk-app` README |
| 模型路由与自定义网关 | `@deepseek-ai/dsh-llm-pi-ai` README（`providers.*.baseURL/apiKeyEnv`） |
| 会话、Agent、工具、审批、压缩、沙箱 | Host 服务：`sessions`、`agentLoop`、`agentPresets`、`tools`、`approval`、`compaction`、`sandboxPolicy` |
| 事件（会话/工具/审批/压缩） | Host 事件：`session/event`、`agent/assistant-stream`、`tools/*`、`approval/request`、`compaction/*` |
