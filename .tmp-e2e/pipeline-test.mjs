import { spawn, spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const PORT = 9398;
const PROFILE = mkdtempSync(join(tmpdir(), 'ai-devops-edge-'));
const results = [];
const errors = [];
const check = (name, ok, detail = '') => {
  results.push({ name, ok });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ` — ${detail}` : ''}`);
};
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const edge = spawn(EDGE, ['--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check', `--remote-debugging-port=${PORT}`, `--user-data-dir=${PROFILE}`, 'http://localhost:8787/#/pipelines'], { stdio: 'ignore' });
async function waitFor(fn, timeout = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    try { const value = await fn(); if (value) return value; } catch { /* retry */ }
    await sleep(150);
  }
  throw new Error('timeout');
}
let ws;
let nextId = 0;
const pending = new Map();
function send(method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = ++nextId;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });
}
async function evaluate(expression) {
  const response = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  if (response.exceptionDetails) throw new Error(response.exceptionDetails.exception?.description || response.exceptionDetails.text);
  return response.result.value;
}
const waitDom = (expression, timeout) => waitFor(async () => (await evaluate(expression)) || false, timeout);

try {
  const target = await waitFor(async () => {
    const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
    return list.find((item) => item.type === 'page' && item.url.includes('localhost:8787'));
  });
  ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
  ws.onmessage = (event) => {
    const message = JSON.parse(event.data);
    if (message.id && pending.has(message.id)) {
      const { resolve, reject } = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) reject(new Error(message.error.message)); else resolve(message.result);
      return;
    }
    if (message.method === 'Runtime.exceptionThrown') errors.push(message.params.exceptionDetails.exception?.description || message.params.exceptionDetails.text);
    if (message.method === 'Runtime.consoleAPICalled' && message.params.type === 'error') errors.push(message.params.args.map((arg) => arg.value || arg.description || '').join(' '));
  };
  await send('Runtime.enable');
  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
  await waitDom(`document.querySelector('.page-title')?.textContent.trim() === '流水线'`);

  const groups = await evaluate(`Array.from(document.querySelectorAll('.pipeline-app-group')).map((el) => el.dataset.id)`);
  check('pipeline page groups services by logical application', groups.includes('app-order'), groups.join(','));
  const services = await evaluate(`Array.from(document.querySelectorAll('.pipeline-service-card')).map((el) => el.dataset.id)`);
  check('order application lists four independent services', ['order-web', 'order-api', 'order-worker', 'order-admin'].every((id) => services.includes(id)), services.join(','));
  check('service card exposes three pipeline types', (await evaluate(`(() => { const card = document.querySelector('.pipeline-service-card[data-id="order-api"]'); return card && ['MR 流水线', 'Test 流水线', 'Prod 流水线'].every((label) => card.innerText.includes(label)); })()`)) === true);
  check('unchanged service is excluded from deployment', (await evaluate(`document.querySelector('.pipeline-service-card[data-id="order-admin"]')?.innerText.includes('无需发布')`)) === true);

  await sleep(250);
  await send('Page.captureScreenshot', { format: 'png' }).then((shot) => writeFileSync('d:/Code/AI/ai-devops/.tmp-e2e/pipeline-overview.png', Buffer.from(shot.data, 'base64')));

  await evaluate(`location.hash = '#/pipelines/service/order-api'`);
  await waitDom(`!!document.querySelector('.service-pipeline-page')`);
  const tabs = await evaluate(`Array.from(document.querySelectorAll('.service-pipeline-tabs .tab')).map((el) => el.textContent.trim())`);
  check('service page has MR test and prod tabs', tabs.length === 3 && tabs[0].includes('MR 流水线') && tabs[1].includes('Test 流水线') && tabs[2].includes('Prod 流水线'), tabs.join(' | '));
  check('service page shows independent environment versions', (await evaluate(`document.querySelector('.service-pipeline-page')?.innerText.includes('v2.4.0-rc3') && document.querySelector('.service-pipeline-page')?.innerText.includes('sha256:8f3a9c2e7b41')`)) === true);
  await sleep(250);
  await send('Page.captureScreenshot', { format: 'png' }).then((shot) => writeFileSync('d:/Code/AI/ai-devops/.tmp-e2e/pipeline-service.png', Buffer.from(shot.data, 'base64')));

  await evaluate(`location.hash = '#/pipelines/runs/RUN-9901'`);
  await waitDom(`!!document.querySelector('.pipeline-run-detail')`);
  const mrDetailText = await evaluate(`document.querySelector('.pipeline-run-detail')?.innerText || ''`);
  check('MR detail stops at checks and human merge gate', mrDetailText.includes('!128') && mrDetailText.includes('人工审核') && mrDetailText.includes('集成分支') && mrDetailText.includes('代码检查') && mrDetailText.includes('安全扫描') && mrDetailText.includes('覆盖率') && mrDetailText.includes('70%') && !mrDetailText.includes('预览') && !mrDetailText.includes('SBOM') && !mrDetailText.includes('镜像签名'), mrDetailText.slice(0, 240));
  check('stepper shows every node duration and status', (await evaluate(`(() => { const steps = Array.from(document.querySelectorAll('.pipeline-step')); return steps.length === 5 && steps.every((step) => /\\d+分\\d+秒/.test(step.querySelector('.pipeline-step-duration')?.textContent || '') && (step.querySelector('.pipeline-step-status')?.textContent || '').length > 0); })()`)) === true);
  await evaluate(`(() => { const button = document.querySelector('.pipeline-step-button'); button.focus(); button.click(); return true; })()`);
  await waitDom(`!!document.querySelector('.overlay.open .pipeline-stage-log-modal') && document.querySelector('.overlay.open .drawer')?.contains(document.activeElement)`);
  const stepLogModal = await evaluate(`(() => { const drawer = document.querySelector('.overlay.open .drawer'); return { title: drawer.querySelector('.drawer-title')?.textContent || '', log: drawer.querySelector('.pipeline-stage-log-modal')?.textContent || '', focusInside: drawer.contains(document.activeElement), isModal: drawer.classList.contains('modal') }; })()`);
  await sleep(250);
  await send('Page.captureScreenshot', { format: 'png' }).then((shot) => writeFileSync('d:/Code/AI/ai-devops/.tmp-e2e/pipeline-stage-log-modal.png', Buffer.from(shot.data, 'base64')));
  check('clicking a step opens its run log in a focused modal', stepLogModal.title.includes('准备') && stepLogModal.log.includes('准备') && stepLogModal.log.includes('checkout') && stepLogModal.focusInside && stepLogModal.isModal, JSON.stringify(stepLogModal).slice(0, 180));
  await evaluate(`document.querySelector('.overlay.open [data-action="close-overlay"]').click()`);
  await sleep(120);
  check('closing the log modal returns focus to the step', (await evaluate(`document.activeElement?.getAttribute('data-action') === 'open-stage-log'`)) === true);
  await sleep(150);
  await send('Page.captureScreenshot', { format: 'png' }).then((shot) => writeFileSync('d:/Code/AI/ai-devops/.tmp-e2e/pipeline-run-mr.png', Buffer.from(shot.data, 'base64')));

  await evaluate(`location.hash = '#/pipelines/runs/RUN-9902'`);
  await waitDom(`!!document.querySelector('.pipeline-stepper')`);
  const stepperStates = await evaluate(`(() => { const running = document.querySelector('.pipeline-step.running .pipeline-step-node'); const done = document.querySelector('.pipeline-step.success .pipeline-step-node'); const pending = document.querySelector('.pipeline-step.pending .pipeline-step-node'); return { done: document.querySelectorAll('.pipeline-step.success').length, running: document.querySelectorAll('.pipeline-step.running').length, pending: document.querySelectorAll('.pipeline-step.pending').length, animation: running ? getComputedStyle(running).animationName : 'none', doneBg: done ? getComputedStyle(done).backgroundColor : '', runningBg: running ? getComputedStyle(running).backgroundColor : '', pendingBg: pending ? getComputedStyle(pending).backgroundColor : '', runningDuration: document.querySelector('.pipeline-step.running .pipeline-step-duration')?.textContent || '' }; })()`);
  check('stepper uses green done, blue animated running and gray pending states', stepperStates.done === 2 && stepperStates.running === 1 && stepperStates.pending === 2 && stepperStates.animation !== 'none' && stepperStates.doneBg === 'rgb(220, 252, 231)' && stepperStates.runningBg === 'rgb(224, 242, 254)' && stepperStates.pendingBg === 'rgb(248, 250, 252)' && /^0分\d{2}秒$/.test(stepperStates.runningDuration) && stepperStates.runningDuration !== '0分00秒', JSON.stringify(stepperStates));

  await evaluate(`location.hash = '#/pipelines/runs/RUN-9931'`);
  await waitDom(`document.querySelector('.pipeline-run-detail')?.innerText.includes('RUN-9931')`);
  check('prod detail shows digest release and approver role', (await evaluate(`(() => { const text = document.querySelector('.pipeline-run-detail')?.innerText || ''; return text.includes('sha256:3c1d7f9a2b08') && text.includes('REL-101') && text.includes('生产审批人') && text.includes('发起人具备该角色时可自审') && !text.includes('SBOM') && !text.includes('provenance'); })()`)) === true);
  await sleep(250);
  await send('Page.captureScreenshot', { format: 'png' }).then((shot) => writeFileSync('d:/Code/AI/ai-devops/.tmp-e2e/pipeline-run-prod.png', Buffer.from(shot.data, 'base64')));
  check('unapproved prod has no deploy action', (await evaluate(`!document.querySelector('[data-action="deploy-prod-run"]') && !!document.querySelector('[data-action="approve-prod-run"]')`)) === true);

  await evaluate(`location.hash = '#/pipelines/runs/RUN-9912'`);
  await waitDom(`document.querySelector('.pipeline-run-detail')?.innerText.includes('RUN-9912')`);
  check('failed run links stage failure and agent repair task', (await evaluate(`(() => { const text = document.querySelector('.pipeline-run-detail')?.innerText || ''; return text.includes('健康检查超时') && text.includes('流水线修复') && text.includes('T-901') && text.includes('根因'); })()`)) === true);

  await evaluate(`location.hash = '#/pipelines/runs/RUN-9911'`);
  await waitDom(`!!document.querySelector('[data-action="deploy-test-run"]')`);
  await evaluate(`document.querySelector('[data-action="deploy-test-run"]').click()`);
  await waitDom(`document.querySelector('.pipeline-run-detail')?.innerText.includes('部署中')`);
  check('test deployment requires a manual action and starts rolling update', (await evaluate(`!document.querySelector('[data-action="deploy-test-run"]')`)) === true);
  await waitDom(`document.querySelector('.pipeline-run-detail[data-id="RUN-9911"]')?.innerText.includes('有效') && document.querySelector('.pipeline-run-detail[data-id="RUN-9911"]')?.innerText.includes('2026-10-31')`, 12000);
  check('test success records verification and independent service digest', (await evaluate(`(() => { const text = document.querySelector('.pipeline-run-detail').innerText; return text.includes('sha256:b7d2e11c903f') && text.includes('冒烟') && text.includes('E2E'); })()`)) === true);

  await evaluate(`location.hash = '#/pipelines/service/order-admin'`);
  await waitDom(`!!document.querySelector('.service-pipeline-page')`);
  await evaluate(`document.querySelector('[data-action="new-prod-run"]').click()`);
  await waitDom(`!!document.querySelector('.overlay.open')`);
  check('unchanged service cannot create a prod run', (await evaluate(`document.querySelector('.overlay.open')?.innerText.includes('无代码变更') && !document.querySelector('#prod-run-form button[type="submit"]:not([disabled])')`)) === true);
  await evaluate(`document.querySelector('.overlay.open [data-action="close-overlay"]').click()`);

  await evaluate(`location.hash = '#/pipelines/runs/RUN-9931'`);
  await waitDom(`!!document.querySelector('[data-action="approve-prod-run"]')`);
  await evaluate(`document.querySelector('[data-action="approve-prod-run"]').click()`);
  await waitDom(`!!document.querySelector('[data-action="deploy-prod-run"]')`);
  check('project creator can self-approve with production approver role', (await evaluate(`document.querySelector('.pipeline-approval-card')?.innerText.includes('已批准') && document.querySelector('.pipeline-approval-card')?.innerText.includes('张明')`)) === true);
  await evaluate(`document.querySelector('[data-action="deploy-prod-run"]').click()`);
  await waitDom(`document.querySelector('.pipeline-run-detail[data-id="RUN-9931"]')?.innerText.includes('部署中')`);
  await waitDom(`document.querySelector('.pipeline-run-detail[data-id="RUN-9931"]')?.innerText.includes('观察窗口') && !!document.querySelector('[data-action="rollback-pipeline"]')`, 12000);
  check('approved prod run completes rolling deployment', (await evaluate(`document.querySelector('.pipeline-run-summary')?.innerText.includes('成功')`)) === true);
  await evaluate(`document.querySelector('[data-action="rollback-pipeline"]').click()`);
  await waitDom(`document.querySelector('.pipeline-run-detail[data-id="RUN-9931"]')?.innerText.includes('已回滚')`);
  check('prod rollback restores the previous digest only for this service', (await evaluate(`document.querySelector('.pipeline-run-detail')?.innerText.includes('sha256:8f3a9c2e7b41')`)) === true);

  await evaluate(`location.hash = '#/requirements'`);
  await waitDom(`!!document.querySelector('.req-table')`);
  await evaluate(`document.querySelector('[data-action="req-tab"][data-tab="plan"]').click()`);
  await waitDom(`!!document.querySelector('.release-manage')`);
  await evaluate(`document.querySelector('[data-action="new-release"]').click()`);
  await waitDom(`!!document.querySelector('#release-form')`);
  await evaluate(`(() => { const form = document.querySelector('#release-form'); form.elements.name.value = '订单风控窗口'; form.elements.startAt.value = '2026-10-24T09:00'; form.elements.endAt.value = '2026-10-24T12:00'; const req = form.querySelector('input[name="requirements"][value="RQ-116"]'); req.checked = true; form.requestSubmit(); return true; })()`);
  await waitDom(`document.querySelector('.release-manage')?.innerText.includes('订单风控窗口')`);

  await evaluate(`location.hash = '#/pipelines/service/order-api'`);
  await waitDom(`!!document.querySelector('.service-pipeline-page')`);
  await evaluate(`document.querySelector('[data-action="new-prod-run"]').click()`);
  await waitDom(`!!document.querySelector('#prod-run-form')`);
  await evaluate(`(() => { const form = document.querySelector('#prod-run-form'); form.elements.releaseId.value = 'REL-104'; form.elements.releaseId.dispatchEvent(new Event('change', { bubbles: true })); return true; })()`);
  await sleep(300);
  await evaluate(`document.querySelector('#prod-run-form').requestSubmit()`);
  await waitDom(`location.hash.startsWith('#/pipelines/runs/RUN-') && document.querySelector('.pipeline-run-detail')?.innerText.includes('REL-104')`);
  check('new prod run binds verified digest and active release window', (await evaluate(`document.querySelector('.pipeline-run-detail')?.innerText.includes('sha256:3c1d7f9a2b08') && document.querySelector('.pipeline-run-detail')?.innerText.includes('等待审批')`)) === true);

  await evaluate(`location.hash = '#/pipelines/runs/RUN-9902'`);
  await waitDom(`!!document.querySelector('[data-action="simulate-pipeline-failure"]')`);
  await evaluate(`document.querySelector('[data-action="simulate-pipeline-failure"]').click()`);
  await waitDom(`!!document.querySelector('.pipeline-agent-task [data-action="open-task-page"]')`);
  const repairTaskId = await evaluate(`document.querySelector('.pipeline-agent-task [data-action="open-task-page"]')?.dataset.id`);
  const repairCard = await evaluate(`document.querySelector('.pipeline-agent-card')?.innerText || ''`);
  check('failed pipeline automatically creates a repair agent task', repairCard.includes('流水线修复') && repairCard.includes('根因') && repairCard.includes('RUN-9902') && !!repairTaskId, repairCard.slice(0, 160));
  check('failed pipeline exposes no deploy or approval action', (await evaluate(`!document.querySelector('[data-action="deploy-test-run"]') && !document.querySelector('[data-action="deploy-prod-run"]') && !document.querySelector('[data-action="approve-prod-run"]')`)) === true);
  await evaluate(`document.querySelector('[data-action="simulate-pipeline-failure"]').click()`);
  await waitDom(`document.body.innerText.includes('相同失败特征')`);
  const duplicateTaskId = await evaluate(`document.querySelector('.pipeline-agent-task [data-action="open-task-page"]')?.dataset.id`);
  check('duplicate failure signature does not create a second task', duplicateTaskId === repairTaskId, `${repairTaskId} / ${duplicateTaskId}`);
  await waitDom(`document.querySelector('.pipeline-agent-task .pill')?.textContent.includes('运行中')`, 4000);
  check('repair task moves into running state', (await evaluate(`document.querySelector('.pipeline-agent-task')?.innerText.includes('根因定位')`)) === true);
  await waitDom(`document.querySelector('.pipeline-agent-task .pill')?.textContent.includes('待确认')`, 4000);
  check('repair task finishes with a fix awaiting human confirmation', (await evaluate(`document.querySelector('.pipeline-agent-task')?.innerText.includes('修复提交已推送')`)) === true);

  await evaluate(`document.querySelector('.pipeline-agent-task [data-action="open-task-page"]').click()`);
  await waitDom(`location.hash === '#/tasks/${repairTaskId}' && !!document.querySelector('.task-page-title')`);
  const repairTask = await evaluate(`(() => { const page = document.querySelector('.task-page'); return { title: page.querySelector('.task-page-title')?.innerText || '', text: page.innerText, type: page.querySelector('.task-type')?.innerText || '' }; })()`);
  check('repair task carries pipeline scope and safe permissions', repairTask.type.includes('流水线修复') && repairTask.text.includes('RUN-9902') && repairTask.text.includes('构建与测试') && repairTask.text.includes('无 prod 凭据') && repairTask.text.includes('不限 token') && repairTask.text.includes('15 分钟'), repairTask.title);
  check('repair task links back to the failed pipeline run', (await evaluate(`!!document.querySelector('[data-action="open-pipeline-run"][data-id="RUN-9902"]')`)) === true);

  await evaluate(`location.hash = '#/requirements'`);
  await waitDom(`!!document.querySelector('.req-page')`);
  await evaluate(`document.querySelector('[data-action="req-tab"][data-tab="plan"]').click()`);
  await waitDom(`!!document.querySelector('.release-manage tbody tr[data-id="REL-102"]')`);
  await evaluate(`document.querySelector('.release-manage tbody tr[data-id="REL-102"]').click()`);
  await waitDom(`!!document.querySelector('.overlay.open .pipeline-release-candidates')`);
  const releaseCandidatesText = await evaluate(`document.querySelector('.overlay.open .drawer')?.innerText || ''`);
  check('release drawer derives service candidates from requirements and changes', releaseCandidatesText.includes('order-api') && releaseCandidatesText.includes('order-web') && !releaseCandidatesText.includes('order-admin') && releaseCandidatesText.includes('需求 + 变更推导'), releaseCandidatesText.slice(0, 180));
  check('release drawer keeps service releases independent', releaseCandidatesText.includes('各服务独立审批') && releaseCandidatesText.includes('不存在整批统一审批'));
  await evaluate(`document.querySelector('.overlay.open [data-action="close-overlay"]').click()`);

  await evaluate(`location.hash = '#/pipelines/runs/RUN-9931'`);
  await waitDom(`!!document.querySelector('.pipeline-run-detail')`);
  const traceText = await evaluate(`document.querySelector('.pipeline-run-detail')?.innerText || ''`);
  check('run trace covers release requirements and digest', traceText.includes('REL-101') && traceText.includes('RQ-101') && traceText.includes('RQ-102') && traceText.includes('sha256:3c1d7f9a2b08'), traceText.slice(0, 180));

  await evaluate(`location.hash = '#/pipelines/runs/not-found'`);
  await waitDom(`document.querySelector('.empty h2')?.textContent.includes('流水线运行不存在')`);
  check('invalid run route has a safe not-found state', (await evaluate(`!!document.querySelector('[data-action="back-pipeline-list"]')`)) === true);

  await evaluate(`location.hash = '#/pipelines/bad-route'`);
  await waitDom(`document.querySelector('.empty h2')?.textContent.includes('流水线地址无效')`);
  check('malformed pipeline route keeps the project sidebar', (await evaluate(`!document.querySelector('#shell').classList.contains('no-sidebar') && document.querySelector('.sidebar .side-item.active')?.textContent.includes('流水线')`)) === true);

  check('no console errors', errors.length === 0, errors.join(' | '));
} catch (error) {
  if (errors.length) console.log(`CONSOLE ERRORS: ${errors.join(' | ')}`);
  check('test harness completed', false, error.stack || String(error));
} finally {
  try { await send('Browser.close'); } catch { /* noop */ }
  try { ws?.close(); } catch { /* noop */ }
  if (edge.pid) spawnSync('taskkill', ['/pid', String(edge.pid), '/T', '/F'], { stdio: 'ignore' });
  await sleep(500);
  try { rmSync(PROFILE, { recursive: true, force: true }); } catch { /* noop */ }
  const failed = results.filter((item) => !item.ok);
  console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
  process.exit(failed.length ? 1 : 0);
}
