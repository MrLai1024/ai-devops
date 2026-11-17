# CI/CD Pipeline Prototype Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the prototype's single run table into a service-oriented CI/CD experience with MR, test and prod pipelines, release eligibility, role-based approval and Agent failure repair.

**Architecture:** Keep the single-file IIFE, hash router and in-memory data. Treat existing `APPS` records as deployable services and add a separate logical `APPLICATIONS` grouping. Add a service page and full-page run detail route while preserving unrelated requirement, task, repository and knowledge flows. All CI/CD actions are deterministic in-memory simulations with short timers and no network or deployment credentials.

**Tech Stack:** Plain HTML/CSS/JavaScript, existing hash router, existing `openPanel`/`pageHead`/`pill` helpers, Node CDP E2E harnesses in `.tmp-e2e/`.

---

## Prototype boundaries and file structure

- `prototype/app.js`: service catalog, seeded typed pipeline runs, run detail rendering, action guards, deployment/approval/rollback simulation, Agent repair task creation.
- `prototype/styles.css`: application/service groups, three pipeline columns, run stage timeline, artifact/approval panels and responsive layouts.
- `.tmp-e2e/pipeline-test.mjs`: new isolated CDP suite on port 9398.
- `.tmp-e2e/req-test.mjs`: adjust old generic pipeline expectations to the new typed model.
- `prototype/README.md`: demo paths, service/application terminology and run/Agent data counts.
- No backend, API client, package, build tool or production deployment logic.

The prototype retains existing `APPS` as the service data source to avoid renaming all runtime/task references. A logical application record maps service IDs: `app-order` contains `order-web`, `order-api`, `order-worker`, `order-admin`. Service versions and environments remain independent. Chinese status labels are used throughout.

### Task 1: Service catalog and typed run data

**Files:**
- Modify: `prototype/app.js` near `APPS`, `PIPELINES`, `state` and lookup helpers.
- Test: `.tmp-e2e/pipeline-test.mjs`.

- [ ] **Step 1: Write failing catalog and route tests**

Create the CDP harness using the existing `.tmp-e2e/task-test.mjs` WebSocket/evaluate pattern. Start at `http://localhost:8787/#/pipelines`, assert that the page has `.pipeline-app-group` for `订单交付`, service cards for `order-web`, `order-api`, `order-worker`, `order-admin`, and three pipeline labels on each card. Navigate to `#/pipelines/service/order-api` and assert the MR / Test / Prod tab labels.

Run `node .tmp-e2e/pipeline-test.mjs`; expected: failures because the new selectors do not exist.

- [ ] **Step 2: Add logical applications and service metadata**

```js
const APPLICATIONS = [
  { id: 'app-order', projectId: 'p-order', name: '订单交付', description: '订单履约业务的服务集合', serviceIds: ['order-web', 'order-api', 'order-worker', 'order-admin'] },
  { id: 'app-crm', projectId: 'p-customer', name: '客户门户', description: '客户分层与门户服务', serviceIds: ['customer-portal'] },
  { id: 'app-support', projectId: 'p-support', name: '智能客服', description: '知识库与问答服务', serviceIds: ['support-bot'] }
];
```

Add `SERVICE_META[serviceId]` with `repository`, `owner`, `stack`, `changedSinceProd`, `testVerifiedDigest`, `candidateVersion` and `autoRepair`. Keep `APPS` unchanged for existing runtime pages. Add `serviceById(id) = appById(id)`, `serviceApplication(id)`, `projectApplications(projectId)`, `serviceRuns(id, type)`, `latestServiceRun(id, type)` and `pipelineRunById(id)` helpers.

- [ ] **Step 3: Replace generic seed runs with typed runs**

Each run has `id`, `projectId`, `serviceId`, `type` (`mr`/`test`/`prod`), `branch`, `commit`, `status`, `triggerType`, `triggeredBy`, `time`, `duration`, `stages`, `artifactDigest`, `releaseId`, `previewUrl`, `approval`, `failureSummary`, `agentTaskId`, `events`, `logs`. Use Chinese stage statuses `等待中 / 运行中 / 成功 / 失败 / 已跳过 / 已取消`.

Seed at minimum:
- successful MR run for `order-api` with preview URL and image digest;
- successful test build for `order-api` in `等待部署`;
- failed test run for `order-worker` with an already-created repair Agent task;
- test-verified `order-api` candidate for `REL-102`;
- prod run for `order-api` in `等待审批`, with `REL-102`, digest and `requiredRole: '生产审批人'`;
- failed/rolled-back prod run for `order-worker`;
- successful runs for unchanged services to demonstrate independent versions.

Add `pipelineTab: 'mr'`, `pipelineRunFilter: 'all'`, `pipelineTimers: {}` and `pipelineFailureSeq: 1` to state. Keep `pipelineFilter` only if it remains used.

- [ ] **Step 4: Add cascade cleanup**

Extend `removeProjectData` to remove project applications, service metadata and typed runs; preserve existing service/APPS cascade behavior. Add a test assertion that releasing `智能客服` leaves no pipeline run for `support-bot`.

- [ ] **Step 5: Commit the catalog**

Run `node --check prototype/app.js`, then commit only Task 1 source and failing test with `feat: add service-oriented pipeline catalog`.

### Task 2: Application/service overview and service pipeline page

**Files:**
- Modify: `prototype/app.js` `renderPipelines`, router and route helpers.
- Modify: `prototype/styles.css`.
- Test: `.tmp-e2e/pipeline-test.mjs`.

- [ ] **Step 1: Write overview and service-tab tests**

Assert the page header says 流水线 and the subtitle describes independent service delivery. Check the four order service cards show distinct versions/digests and that `order-admin` is not marked for deployment when `changedSinceProd` is false. Click `order-api` and assert its service page has MR / Test / Prod tabs, template stages, latest run link and a change/test-verification summary.

- [ ] **Step 2: Implement pipeline route parsing**

Add `pipelineRouteInfo()` supporting `#/pipelines/service/<serviceId>` and `#/pipelines/runs/<runId>`. Both synchronize `state.projectId` from their entity. Invalid IDs render a Chinese not-found state with a button back to `#/pipelines`; never silently open another project's service.

- [ ] **Step 3: Implement overview**

Render each logical application as a group, then service cards with owner, repository, independent test/prod versions, three latest pipeline statuses and a `查看流水线` button. Show `无需发布 · 无代码变更` for unchanged services. Provide a project-scoped `运行记录` tab and a service overview tab. The run-record tab filters by type/status and links to full run details.

- [ ] **Step 4: Implement service pipeline tabs**

`renderServicePipelines(serviceId)` shows MR / Test / Prod tabs and a per-type template. Display trigger rules and exact stage order from the spec. For MR, show preview TTL and human merge gate; for test, show automatic build plus manual deployment; for prod, show release eligibility and the production-approver role. Run rows link to `#/pipelines/runs/<runId>`.

- [ ] **Step 5: Style and verify**

Add responsive cards, three-column pipeline summaries and full-height run tables without black backgrounds. Run the new suite and `node .tmp-e2e/req-test.mjs`; update old assertions that assume only a flat run table. Commit with `feat: add service pipeline overview and tabs`.

### Task 3: Full-page pipeline run detail

**Files:**
- Modify: `prototype/app.js`.
- Modify: `prototype/styles.css`.
- Test: `.tmp-e2e/pipeline-test.mjs`.

- [ ] **Step 1: Write detail tests**

Open the successful MR run and assert preview URL, MR ID, stage timeline and `人工审批合并` copy. Open the prod waiting-approval run and assert its digest, `REL-102`, `生产审批人`, expiry and trace links. Open the failed test run and assert `失败摘要`, `流水线修复`, Agent task ID and root-cause summary.

- [ ] **Step 2: Implement detail rendering**

`renderPipelineRunDetail(runId)` renders: back link to service, title/run ID, type/status/commit/trigger, stage timeline with per-stage logs, event timeline, artifact digest/SBOM/signature/provenance, preview or test-verification information, approval panel and Agent repair panel. Action buttons are contextual: MR preview, test deployment, prod initiation/approval, rollback and rerun.

- [ ] **Step 3: Guard state and actions**

Actions read the latest run by ID and validate type/status rather than blindly re-rendering. Render the correct waiting status after test build and do not present test deployment as automatic. Prod detail never exposes a deployment button before approval. Agent panels open the existing task route and preserve project/sidebar context.

- [ ] **Step 4: Verify and commit**

Run the new suite and `node .tmp-e2e/task-test.mjs`. Commit with `feat: add typed pipeline run details`.

### Task 4: Test deployment, prod initiation/approval and rollback

**Files:**
- Modify: `prototype/app.js` event handlers and pipeline action functions.
- Test: `.tmp-e2e/pipeline-test.mjs`.

- [ ] **Step 1: Write action tests**

From the `等待部署` test run click `部署测试环境`, assert `部署中`, then after the timer `成功`, a valid test verification and updated service test digest. Create a prod run only from a service with `changedSinceProd=true`, a valid test verification and `REL-102`; assert ineligible services are rejected with an explanatory toast. Approve the waiting prod run as 张明 with `生产审批人`; self-approval is allowed. After deployment succeeds verify the new prod version/digest and unchanged other services. Roll back and verify only that service returns to the previous digest.

- [ ] **Step 2: Implement deployment/verification**

`deployTestRun(id)` checks run type/status, absence of another active test deployment, artifact signing and migration checks. Set `部署中`, advance to `验证中`, then `成功`; update service env and test verification. Failed test deployment returns the previous digest and marks the run `已回滚`.

- [ ] **Step 3: Implement prod eligibility and role approval**

`releaseCandidates(release)` derives services from requirement `apps`, intersects `changedSinceProd`, and reports missing change/verification reasons. `openProdRunForm(serviceId)` lists only valid releases/candidates and blocks invalid ones. `approveProdRun(id)` requires a user recorded in `PROJECT_APPROVERS[projectId]`, defaulting to the project creator; bind approval to run digest/release and expire it when either changes.

- [ ] **Step 4: Implement rolling deployment and rollback**

After approval set `部署中`, then `验证中`, then `成功`; update only the selected service's prod version/digest. `rollbackPipelineDeployment(id)` restores `previousDigest`, creates an audit/event entry and marks the deployment `已回滚`. Prevent duplicate action timers via `state.pipelineTimers[runId]`.

- [ ] **Step 5: Verify and commit**

Run the full new suite plus `node .tmp-e2e/project-test.mjs`. Commit with `feat: simulate test and prod delivery gates`.

### Task 5: Agent pipeline monitoring and automatic repair

**Files:**
- Modify: `prototype/app.js` run detail, Agent task creation and action handlers.
- Test: `.tmp-e2e/pipeline-test.mjs`.

- [ ] **Step 1: Write automatic-repair tests**

Use the detail-page `模拟阶段失败（演示）` action on a running MR run. Assert the failed stage, failure summary and newly created `流水线修复` Agent task are linked. Trigger the same failure signature twice and assert no duplicate active task. Open the Agent task and verify its summary references the service/run/stage. Check the task type is 流水线修复 and that it cannot deploy or approve prod.

- [ ] **Step 2: Implement event observation and failure signature**

`appendPipelineEvent(run, type, text)` records Chinese events. `pipelineFailureSignature(run, stage)` combines service/run/stage/failure. `createPipelineRepairTask(run)` uses the signature for deduplication, maximum two attempts, project `autoRepair` switch, and creates a `流水线修复` task with `pipelineRunId`, `stageName`, `linkedMrId`, `attempt`, failure summary and safe read-only permissions.

- [ ] **Step 3: Implement repair behavior and linking**

MR repair commits to the source branch in the simulation; test/prod repair creates a linked MR description and never pushes main. Prod failure first marks rollback then creates the task. Task transitions `排队中 → 运行中 → 待确认` on timers, and run detail shows current task status. No task action can trigger deployment or approval.

- [ ] **Step 4: Verify and commit**

Run the pipeline and task suites. Commit with `feat: simulate agent pipeline failure repair`.

### Task 6: Release traceability, documentation and full regression

**Files:**
- Modify: `prototype/app.js` release drawer and service pipeline summaries.
- Modify: `prototype/README.md`.
- Test: `.tmp-e2e/pipeline-test.mjs`, `.tmp-e2e/req-test.mjs`.

- [ ] **Step 1: Write release-candidate tests**

Open `REL-102`, assert its linked requirements produce a service candidate list, each service shows changed/test-verified/blocked status, and unchanged services remain out of the deployable list. Verify a requirement-to-MR-to-run-to-digest-to-approval trace is visible from the run detail.

- [ ] **Step 2: Implement release candidate panel**

Reuse `releaseCandidates(release)` in `openReleaseDrawer`, showing each candidate service, required role, previous/candidate digest and Chinese publish status. Do not introduce a batch approval or a batch deploy button.

- [ ] **Step 3: Update prototype documentation**

Document the service/application distinction, three pipeline flows, role-based self-approval, independent versions, release eligibility and Agent failure repair. Update run/task data counts and the new demo path; explicitly state that all actions are in-memory simulations.

- [ ] **Step 4: Run all suites**

Run `node --check prototype/app.js`, then `req-test`, `defect-test`, `task-test`, `project-test`, `cdp-test`, `repo-test`, `doc-test`, and `pipeline-test`. Expected: every suite exits 0. Restore tracked screenshots with `git ls-files '.tmp-e2e/*.png' | xargs git checkout --`; do not commit generated screenshots.

- [ ] **Step 5: Review and commit**

Review the final diff for cross-project access, duplicate timers, stale candidate digests, unsafe interpolation and regressions. Commit documentation/tests/fixes with `feat: complete cicd pipeline prototype`.
