# Agent 任务预览设计：按需预览沙箱

- 日期：2026-11-26
- 状态：设计定稿（原型 mock 已覆盖交互；真实 Preview Controller / Sandbox 待实现）
- 关联：[DSH 架构](2026-11-16-embedded-code-agent-architecture.md) §5.4 Preview Gateway、[平台总体设计](2026-10-23-ai-devops-platform-design.md)、[精简流水线](2026-11-24-pipeline-lean-design.md)
- 范围：开发完成的 Agent 任务，用户手动打开/关闭预览沙箱，预览“当前 run 的代码编译、启动后的本地运行效果”

## 0. 结论摘要

1. **预览语义**：当前 run 的代码在沙箱里构建、启动后的可交互效果，类似本地改完代码、构建后打开 localhost；不是分支预览部署、不是需求级组合预览、不是静态截图。
2. **独立预览沙箱**：预览沙箱独立于 run 沙箱，从 run 快照/分支按需创建；轻量（不跑 DSH engine），打开/关闭不影响任务状态。
3. **每用户 1 个**：单用户并发预览沙箱上限 1 个；项目配额另计；打开另一个任务的预览会关闭当前预览。
4. **手动开关 + 系统兜底**：用户可手动打开/关闭；空闲 30 分钟、退出登录、达到最长 8 小时自动关闭；任务删除由 Controller 关闭；任务重跑标记旧预览并提示重建；关闭前 5 分钟提示，可续期（受最长寿命限制）。
5. **完成门禁**：任务完成时做一次短命 preview smoke（构建 + 启动 + 健康检查 + 关键页面/接口探测），通过后停掉；任务进入待审批。按需预览不是完成门禁，不要求沙箱常驻。
6. **构建形态**：运行中任务用 dev server（Vite HMR + Go）；完成后任务用生产构建（`pnpm build` + `go build`，静态/二进制 serve）；两者共用代理和 URL 签发。
7. **运行时**：web + server 一起跑，单入口反向代理；seed/内存数据，重建即重置；不写 test/prod；独立预览默认，基座内预览作为第二 Tab。
8. **代码变化**：预览绑定打开时的 head SHA；任务分支有新提交/重跑时显示“有新提交，当前预览是旧版本”，提供「重新构建」；不自动替换正在看的预览。
9. **入口**：任务详情头部「预览」；需求开发/缺陷修复/流水线修复任务；状态 `待审批/待确认/成功` 可用；运行中若有 preview session 显示「实时预览」，否则「预览准备中」（禁用）；分析/设计/测试/运维任务不显示。

## 1. 目标与非目标

### 1.1 目标

- 开发完成的 Agent 任务能一键打开可交互的应用预览，验证“当前需求开发的效果”。
- 预览沙箱生命周期可控：用户手动开关，空闲/退出/最长寿命自动回收。
- 预览不长期占用资源，不与 run 状态机耦合，不影响审批/合并。
- 预览是临时环境：seed 数据、无 test/prod 凭据、无外部副作用。
- 预览与生产形态一致的能力（独立/基座内），同时保留本地调试的独立模式。

### 1.2 非目标

- 不做分支预览部署（构建镜像 + preview namespace）；该能力属于 MR 预览，已被精简流水线砍掉。
- 不做需求级多服务组合预览；首期按任务/run 预览，后续再组合。
- 不做静态截图/录屏作为主形态；只作为兜底。
- 不让预览沙箱持有 test/prod/K8s/Harbor 凭据。
- 不做长期常驻的“开发环境”；预览沙箱仍是临时资源。

## 2. 生命周期

```text
idle
  │ 用户点「打开预览」
  ▼
building ──构建/启动/健康检查失败──▶ error
  │ 成功                              │
  ▼                                   │「重新构建」
running ──手动关闭/空闲 30m/退出/切换/最大 8h──▶ closed
  │                                   │
  └────────── 重新打开 ───────────────┘
```

- **打开**：创建独立预览沙箱 → 从 run 快照/分支 hydrate → 构建 → 启动 web/server → 健康检查 → Preview Gateway 签发 URL。
- **关闭**：销毁沙箱、撤销 URL 与 token、清理端口/代理、审计。
- **重新构建**：复用同一任务/沙箱或重建沙箱，重新构建；旧 URL 失效，新 URL 签发。
- **过期**：空闲/最长寿命到点，Controller 主动关闭；页面显示「已关闭（原因）」。

## 3. 架构

```mermaid
flowchart TB
    UI["任务详情 / 预览页"] --> PC["Preview Controller<br/>生命周期 · 归属 · 配额 · 空闲 reaper"]
    PC --> PS["Preview Sandbox<br/>runner · build · start · health"]
    PS --> WB["Workbench<br/>run 快照/分支"]
    PS --> PG["Preview Gateway<br/>签名 URL · 代理 HTTP/WS · 审计"]
    UI --> PG
    PC --> AUD["Auth 审计"]
    PS --> SEED["seed / 内存数据"]
```

| 组件 | 职责 | 不做什么 |
|---|---|---|
| `Preview Controller` | 创建/关闭/重建预览沙箱；每用户 1 个；空闲/最长寿命 reaper；归属与配额；状态机 | 不构建/不代理 |
| `Preview Sandbox` | 轻量 Pod/Job；hydrate run 快照；构建；启动 web/server；健康检查；日志 | 不跑 DSH engine；不持有 test/prod 凭据 |
| `Preview Gateway` | 签名 URL、token、HTTP/WS 代理、访问审计、撤销 | 不暴露集群内网 |
| `Workbench` | 提供 run 快照/分支 | 不负责预览生命周期 |
| `Task UI` | 入口、状态、构建日志、打开/关闭/续期/重建 | 不直连沙箱 |

## 4. API

```http
POST /v1/previews                 # {task_id, run_id, head_sha, mode} → 202 {preview_id}
GET  /v1/previews/{id}            # 状态、url、idle_deadline、max_deadline、build_log_ref
POST /v1/previews/{id}:close      # 手动关闭
POST /v1/previews/{id}:rebuild    # 重新构建（新 head 或修复构建）
POST /v1/previews/{id}:heartbeat  # 预览页可见时每 60s；刷新 idle_deadline
GET  /v1/previews?owner=me&status=active
```

- 单用户并发：`409 PREVIEW_LIMIT` + 当前预览信息；UI 提示“打开会关闭当前预览”，用户确认后先 close 再 open。
- 状态：`building / running / closed / error`；原因：`manual / idle / logout / switched / max / task_changed / build_failed`。
- URL：签名、短时、可撤销；不携带平台 Cookie；关闭/退出/过期立即失效。
- 心跳：预览页可见时每 60s；预览网关最后请求时间作为第二信号；浏览器直接关闭由空闲 reaper 兜底。

## 5. 构建与运行时

- **运行中任务**：dev server（Vite 5173 + Go 8080 + 单入口反代），HMR；用于 Agent 自检与实时调试。
- **完成后任务**：生产构建（`pnpm build` + `go build`），静态资源 + 二进制 serve；默认评审形态。
- **数据**：seed/内存；重建重置；不连接 test/prod 数据库；不写外部系统。
- **代理**：`/` → web，`/api/apps/:id` → server，`/ws` → HMR/WS；健康检查覆盖两个进程。
- **资源**：1 vCPU / 2 GiB（构建峰值另计）；无 DSH engine；构建缓存可选；网络只放行内部包代理/模型/网关白名单。
- **模式**：独立预览默认；基座内预览使用轻量基座壳（同一注册契约、无平台会话、一次性 token），路由 `/apps/:id`，API `/api/apps/:id`。

## 6. 完成门禁：preview smoke

任务完成时（进入待审批前）runner 执行一次短命验证：

1. 构建 web + server；
2. 启动两个进程；
3. 健康检查 `/healthz` 200、代理 `/` 200；
4. 关键页面/接口探测（按应用画像契约）；
5. 通过后立即停掉 sandbox，记录 `preview_smoke=passed` 与日志引用；任务进入待审批。

- smoke 失败：任务停在「预览构建失败/启动失败」，不进入待审批，附构建/启动日志；可重试/回灌 Agent。
- 用户之后打开预览是新的按需沙箱；smoke 通过不意味着沙箱常驻。
- 过期重建失败不自动回退已审批状态，只提示人工。

## 7. 安全与配额

- **归属**：预览沙箱绑定 user + task + run + head_sha；只允许 owner、项目 Maintainer/Owner、平台运维关闭；其他人只读或不可见。
- **凭据**：无 test/prod/K8s/Harbor/LLM 供应商密钥；只有内部包代理与预览网关；seed 数据。
- **URL**：签名 token + 短 TTL；关闭/退出/过期撤销；不写平台 Cookie；CSP/Frame 限制。
- **审计**：open/close/rebuild/heartbeat 异常/超时回收；记录 actor、task、run、head、reason、duration。
- **配额**：单用户 1 个并发；项目并发/总时长配额；最大 8 小时硬上限；空闲 30 分钟；关闭前 5 分钟提示。
- **回收**：Controller reaper 扫描 idle_deadline/max_deadline；平台重启后按 DB 状态回收；退出登录同步关闭。

## 8. 原型 mock

- 任务入口：T-203（需求开发·订单状态机可视化，待审批）、T-902（流水线修复·order-worker，待确认）可预览；T-207/T-901 运行中显示「预览准备中」；T-204 测试生成、分析/设计/运维任务不显示。
- 预览页：构建中 / 运行中 / 已关闭 / 构建失败；独立/基座内切换；桌面/移动；构建日志；空闲倒计时；「保持开启」「重新构建」「在新标签打开」「关闭预览」。
- mock 应用：T-203 订单状态机可视化；T-902 Order Worker 运行健康；iframe `srcdoc` + `sandbox="allow-scripts"`，点击回传活动心跳。
- 调试钩子：`window.__previewSandbox.getState/setLimits/failNextBuild/markStale/open/close`，供 E2E 注入空闲/失败/过期/新提交。
- 退出登录：关闭当前预览沙箱并提示；单用户并发 1 个，打开另一个任务的预览会关闭当前预览。

## 9. 分阶段实施

| 阶段 | 产出 | 退出标准 |
|---|---|---|
| P0 契约 | Preview API、状态机、DB、fake Controller | 契约测试覆盖 open/close/rebuild/heartbeat/limit |
| P1 沙箱与网关 | 独立 Preview Sandbox、构建/启动/健康检查、签名 URL/代理 | 一个任务从快照到可交互预览 ≤120s |
| P2 任务入口 | 任务详情/抽屉入口、状态、构建日志、打开/关闭/续期 | 待审批任务可预览；空闲/退出可回收 |
| P3 配额与稳定性 | 单用户 1 个、项目配额、reaper、审计、smoke 门禁 | 并发/回收/超时/失败演练通过 |
| P4 基座与组合 | 基座内预览、需求级多服务组合（可选） | 基座壳挂载/路由切换/卸载无残留 |

## 10. 验收标准

- 开发完成的 Agent 任务出现「预览」入口；非可运行任务不出现。
- 打开预览后能构建、启动、健康检查，页面可交互；构建失败有日志和「重新构建」。
- 单用户只能有 1 个预览沙箱；打开另一个任务会关闭当前预览并提示。
- 空闲 30 分钟、退出登录、最长 8 小时能自动关闭；关闭前有提示；URL 失效。
- 预览沙箱无 test/prod 凭据；数据 seed/内存；重建重置。
- 任务分支有新提交时显示旧版本提示；重新构建后更新 head。
- smoke 失败阻断待审批；smoke 通过不要求沙箱常驻。
- 独立/基座内两种模式可切换；移动端预览可用。
