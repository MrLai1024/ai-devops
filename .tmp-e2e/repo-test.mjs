import { spawn, spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const PORT = 9399;
const PROFILE = mkdtempSync(join(tmpdir(), 'ai-devops-edge-'));
const results = [];
const errors = [];
const check = (name, ok, detail = '') => {
  results.push({ name, ok });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ` — ${detail}` : ''}`);
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const edge = spawn(EDGE, [
  '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
  `--remote-debugging-port=${PORT}`, `--user-data-dir=${PROFILE}`,
  'http://localhost:8787/#/code'
], { stdio: 'ignore' });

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
  await waitDom(`document.querySelectorAll('.repo-card').length >= 4`);
  await sleep(350);

  check('repo page is a pure list', (await evaluate(`(() => { const main = document.querySelector('#main'); return !!main && main.querySelectorAll('.tabs .tab').length === 0 && main.querySelectorAll('.repo-card').length === 4; })()`)) === true);
  check('repo sidebar item active', (await evaluate(`document.querySelector('.sidebar .side-item.active')?.textContent.includes('代码仓')`)) === true);
  await send('Page.captureScreenshot', { format: 'png' }).then((shot) => writeFileSync('d:/Code/AI/ai-devops/.tmp-e2e/repo-list.png', Buffer.from(shot.data, 'base64')));

  await evaluate(`document.querySelector('[data-action="open-repo"][data-id="repo-order-api"]').click()`);
  await waitDom(`!!document.querySelector('.repo-detail')`);
  check('repo card opens repo detail', (await evaluate(`location.hash === '#/code/repo-order-api' && document.querySelector('.repo-title-row h1')?.textContent.trim() === 'order-api'`)) === true);
  check('repo detail keeps code sidebar active', (await evaluate(`document.querySelector('.sidebar .side-item.active')?.textContent.includes('代码仓')`)) === true);
  const repoTabs = await evaluate(`Array.from(document.querySelectorAll('.repo-tabs .tab')).map((el) => el.textContent.trim())`);
  check('repo detail has code and mrs tabs; settings moved to Gitea', repoTabs.length === 2 && repoTabs[0].includes('代码') && repoTabs[1].includes('合并请求') && !repoTabs.join('').includes('配置'), repoTabs.join(','));
  check('repo header delegates settings to Gitea', (await evaluate(`document.querySelector('[data-action="toast"][data-msg*="Gitea"]')?.textContent.includes('在 Gitea 中管理')`)) === true);
  check('repo code tab has branch selector and commit bar', (await evaluate(`!!document.querySelector('.repo-branch-select') && !!document.querySelector('.repo-commit')`)) === true);
  check('repo file tree and README rendered', (await evaluate(`document.querySelectorAll('[data-action="repo-file"]').length >= 5 && document.querySelector('.repo-file-head')?.textContent.includes('README.md')`)) === true);
  await sleep(250);
  await send('Page.captureScreenshot', { format: 'png' }).then((shot) => writeFileSync('d:/Code/AI/ai-devops/.tmp-e2e/repo-detail.png', Buffer.from(shot.data, 'base64')));

  await evaluate(`document.querySelector('[data-action="repo-file"][data-path="go.mod"]').click()`);
  await waitDom(`document.querySelector('.repo-file-head')?.textContent.includes('go.mod')`);
  check('clicking file loads its code', (await evaluate(`document.querySelector('.repo-code')?.innerText.includes('module platform/order-api')`)) === true);
  await evaluate(`(() => { const select = document.querySelector('.repo-branch-select'); select.value = 'feat/order-timeout'; select.dispatchEvent(new Event('change', { bubbles: true })); return true; })()`);
  await waitDom(`document.querySelector('.repo-branch-select')?.value === 'feat/order-timeout'`);
  check('branch selector switches branch', true);

  await evaluate(`document.querySelector('[data-action="repo-tab"][data-tab="mrs"]').click()`);
  await waitDom(`!!document.querySelector('[data-action="open-mr-page"][data-id="!128"]')`);
  check('repo mrs tab lists only repo mrs', (await evaluate(`document.querySelectorAll('[data-action="open-mr-page"]').length === 1`)) === true);
  await evaluate(`document.querySelector('[data-action="open-mr-page"][data-id="!128"]').click()`);
  await waitDom(`!!document.querySelector('.mr-loading')`);
  check('mr shows a loading state while fetching through the mock BFF', true);
  await waitDom(`!!document.querySelector('.mr-detail[data-loaded="true"]')`);
  check('mr opens as full page after async load', (await evaluate(`location.hash === '#/code/repo-order-api/mrs/128' && !!document.querySelector('.mr-detail[data-loaded="true"]')`)) === true);
  check('mr header shows manual refresh and fetched head', (await evaluate(`!!document.querySelector('[data-action="mr-refresh"]') && !!document.querySelector('.mr-head-sha') && !!document.querySelector('.mr-freshness')`)) === true);
  check('mr detail has description and linked requirement', (await evaluate(`document.querySelector('.mr-description')?.textContent.includes('超时阈值') && document.querySelector('.mr-detail .relation-item')?.textContent.includes('RQ-101')`)) === true);
  check('mr detail has pipeline and review comments', (await evaluate(`(() => { const text = document.querySelector('#mr-conversation')?.innerText || ''; return document.querySelector('.gate-list')?.innerText.includes('build') && text.includes('代码评审') && text.includes('timeout.go') && text.includes('thresholds'); })()`)) === true);

  const mrTabs = await evaluate(`Array.from(document.querySelectorAll('.mr-tabs .mr-tab')).map((el) => ({ id: el.dataset.tab, label: el.textContent.trim(), selected: el.getAttribute('aria-selected') }))`);
  check('mr exposes overview, files, commits and discussion tabs', mrTabs.length === 4 && mrTabs[0].id === 'overview' && mrTabs[1].id === 'files' && mrTabs[1].label.includes('4') && mrTabs[2].id === 'commits' && mrTabs[2].label.includes('3') && mrTabs[3].id === 'discussion' && mrTabs[3].label.includes('3'), JSON.stringify(mrTabs));

  await evaluate(`document.querySelector('.mr-tabs [data-tab="files"]').click()`);
  await waitDom(`!document.querySelector('#mr-pane-files').hidden`);
  const mrFilesState = await evaluate(`(() => {
    const pane = document.querySelector('#mr-pane-files');
    const files = Array.from(pane.querySelectorAll('.mr-diff-file'));
    const timeout = files.find((el) => el.dataset.filePath === 'internal/fulfillment/timeout.go');
    const timeoutLines = timeout ? Array.from(timeout.querySelectorAll('.mr-diff-line')) : [];
    return {
      count: files.length,
      open: files.every((el) => el.open),
      paths: files.map((el) => el.dataset.filePath),
      hunks: pane.querySelectorAll('.mr-diff-hunk').length,
      adds: pane.querySelectorAll('.mr-diff-line.add').length,
      dels: pane.querySelectorAll('.mr-diff-line.del').length,
      line9: timeoutLines.some((el) => el.dataset.line === '9' && el.innerText.includes('TimeoutThresholds')),
      line15: timeoutLines.some((el) => el.dataset.line === '15' && el.innerText.includes('IsOverdue'))
    };
  })()`);
  check('mr files tab renders per-file unified diffs', mrFilesState.count === 4 && mrFilesState.open && ['configs/order-api.yaml', 'internal/fulfillment/timeout.go', 'internal/fulfillment/timeout_notify.go', 'internal/fulfillment/timeout_test.go'].every((path) => mrFilesState.paths.includes(path)) && mrFilesState.hunks >= 5 && mrFilesState.adds > 10 && mrFilesState.dels >= 3, JSON.stringify(mrFilesState).slice(0, 240));
  check('diff lines carry anchors used by review comments', mrFilesState.line9 && mrFilesState.line15, JSON.stringify(mrFilesState).slice(0, 160));
  await sleep(250);
  await send('Page.captureScreenshot', { format: 'png' }).then((shot) => writeFileSync('d:/Code/AI/ai-devops/.tmp-e2e/mr-files.png', Buffer.from(shot.data, 'base64')));
  await evaluate(`document.querySelector('[data-action="mr-files-collapse"]').click()`);
  check('file diffs can collapse and expand all', (await evaluate(`Array.from(document.querySelectorAll('#mr-pane-files .mr-diff-file')).every((el) => !el.open)`)) === true);
  await evaluate(`document.querySelector('[data-action="mr-files-expand"]').click()`);
  check('file diffs expand all again', (await evaluate(`Array.from(document.querySelectorAll('#mr-pane-files .mr-diff-file')).every((el) => el.open)`)) === true);

  await evaluate(`document.querySelector('.mr-tabs [data-tab="commits"]').click()`);
  await waitDom(`!document.querySelector('#mr-pane-commits').hidden`);
  const commitsState = await evaluate(`(() => {
    const pane = document.querySelector('#mr-pane-commits');
    const commits = Array.from(pane.querySelectorAll('.mr-commit'));
    return { count: commits.length, open: commits.filter((el) => el.open).length, shas: commits.map((el) => el.dataset.sha), heads: commits.map((el) => el.querySelector('.mr-commit-head')?.innerText || '') };
  })()`);
  check('mr commits tab lists commits with sha, author and stats', commitsState.count === 3 && commitsState.open === 0 && commitsState.shas.join(',') === 'e5f1b90,c9a4f02,a1f3c9e' && commitsState.heads[0].includes('张明') && commitsState.heads[0].includes('10:17') && commitsState.heads[0].includes('+6') && commitsState.heads[0].includes('−2'), JSON.stringify(commitsState).slice(0, 240));
  await evaluate(`document.querySelector('.mr-commit summary').click()`);
  await waitDom(`document.querySelector('.mr-commit')?.open === true`);
  const commitDiff = await evaluate(`(() => { const commit = document.querySelector('.mr-commit'); return { body: commit.querySelector('.mr-commit-body')?.innerText || '', files: commit.querySelectorAll('.mr-diff-file').length, hunk: commit.querySelector('.mr-diff-hunk')?.textContent || '' }; })()`);
  check('commit expands to its own per-file diff', commitDiff.files === 1 && commitDiff.body.includes('configs/order-api.yaml') && commitDiff.body.includes('timeout_thresholds') && commitDiff.hunk.includes('@@'), JSON.stringify(commitDiff).slice(0, 200));
  await sleep(250);
  await send('Page.captureScreenshot', { format: 'png' }).then((shot) => writeFileSync('d:/Code/AI/ai-devops/.tmp-e2e/mr-commits.png', Buffer.from(shot.data, 'base64')));
  await evaluate(`document.querySelector('[data-action="mr-commits-expand"]').click()`);
  check('all commits expand', (await evaluate(`Array.from(document.querySelectorAll('.mr-commit')).every((el) => el.open)`)) === true);
  await evaluate(`document.querySelector('[data-action="mr-commits-collapse"]').click()`);
  check('all commits collapse', (await evaluate(`Array.from(document.querySelectorAll('.mr-commit')).every((el) => !el.open)`)) === true);

  await evaluate(`document.querySelector('.mr-tabs [data-tab="discussion"]').click()`);
  await waitDom(`!document.querySelector('#mr-pane-discussion').hidden`);
  await evaluate(`document.querySelector('.mr-review-meta').click()`);
  await waitDom(`document.querySelector('.mr-tab.active')?.dataset.tab === 'files' && !!document.querySelector('.mr-diff-line.is-target')`);
  const jumpState = await evaluate(`(() => { const target = document.querySelector('.mr-diff-line.is-target'); return { tab: document.querySelector('.mr-tab.active')?.dataset.tab, line: target?.dataset.line || '', text: target?.innerText || '', file: target?.closest('.mr-diff-file')?.dataset.filePath || '', focus: document.activeElement?.dataset?.tab || '' }; })()`);
  check('review comment jumps to its diff line', jumpState.tab === 'files' && jumpState.line === '9' && jumpState.text.includes('TimeoutThresholds') && jumpState.file === 'internal/fulfillment/timeout.go' && jumpState.focus === 'files', JSON.stringify(jumpState).slice(0, 220));

  const paneState = await evaluate(`(() => ({ panes: document.querySelectorAll('.mr-detail .mr-pane').length, visible: Array.from(document.querySelectorAll('.mr-detail .mr-pane')).filter((el) => !el.hidden).length }))()`);
  check('mr keeps four panes mounted with one visible', paneState.panes === 4 && paneState.visible === 1, JSON.stringify(paneState));
  const totalsState = await evaluate(`(() => {
    const header = document.querySelector('.mr-head')?.innerText || '';
    const h = header.match(/\\+(\\d+)\\s*[−-](\\d+)/);
    const commits = Array.from(document.querySelectorAll('.mr-commit-stat')).map((el) => el.innerText.match(/\\+(\\d+)\\s*[−-](\\d+)/));
    const sum = commits.reduce((acc, m) => ({ additions: acc.additions + Number(m?.[1] || 0), deletions: acc.deletions + Number(m?.[2] || 0) }), { additions: 0, deletions: 0 });
    return { header: h ? { additions: Number(h[1]), deletions: Number(h[2]) } : null, sum };
  })()`);
  check('mr totals equal the sum of commit stats', totalsState.header && totalsState.header.additions === totalsState.sum.additions && totalsState.header.deletions === totalsState.sum.deletions, JSON.stringify(totalsState));
  await evaluate(`(() => { const button = document.querySelector('.mr-review-meta'); button.dataset.line = '9999'; button.click(); return true; })()`);
  await sleep(250);
  const fallbackState = await evaluate(`({ file: !!document.querySelector('.mr-diff-file.is-target'), line: !!document.querySelector('.mr-diff-line.is-target') })`);
  check('missing diff line falls back to the file header', fallbackState.file && !fallbackState.line, JSON.stringify(fallbackState));

  await evaluate(`document.querySelector('.mr-tabs [data-tab="overview"]').click()`);
  await evaluate(`window.scrollTo(0, 0)`);
  await sleep(250);
  await send('Page.captureScreenshot', { format: 'png' }).then((shot) => writeFileSync('d:/Code/AI/ai-devops/.tmp-e2e/mr-detail.png', Buffer.from(shot.data, 'base64')));

  const beforeRefresh = await evaluate(`document.querySelector('.mr-freshness')?.dataset.fetchedAt || ''`);
  await evaluate(`document.querySelector('[data-action="mr-refresh"]').click()`);
  await waitDom(`!!document.querySelector('.mr-loading')`);
  await waitDom(`!!document.querySelector('.mr-detail[data-loaded="true"]')`);
  const afterRefresh = await evaluate(`document.querySelector('.mr-freshness')?.dataset.fetchedAt || ''`);
  check('manual refresh refetches and updates freshness', beforeRefresh && afterRefresh && beforeRefresh !== afterRefresh, `${beforeRefresh} -> ${afterRefresh}`);

  await evaluate(`(() => { window.__mockBff.failNext('getMr', 'GITEA_503', 'Gitea 暂时不可用（模拟）'); document.querySelector('[data-action="mr-refresh"]').click(); return true; })()`);
  await waitDom(`!!document.querySelector('.mr-error')`);
  const errorState = await evaluate(`(() => ({ text: document.querySelector('.mr-error')?.innerText || '', retry: !!document.querySelector('[data-action="mr-retry"]') }))()`);
  check('failed refresh shows error and retry', errorState.text.includes('GITEA_503') && errorState.text.includes('重试') && errorState.retry, errorState.text.slice(0, 160));
  await evaluate(`document.querySelector('[data-action="mr-retry"]').click()`);
  await waitDom(`!!document.querySelector('.mr-detail[data-loaded="true"]')`);
  check('retry recovers the MR after a mock Gitea failure', true);

  await evaluate(`document.querySelector('.mr-tabs [data-tab="files"]').click()`);
  await waitDom(`!document.querySelector('#mr-pane-files').hidden`);
  const lineButton = await evaluate(`(() => { const file = Array.from(document.querySelectorAll('#mr-pane-files .mr-diff-file')).find((el) => el.dataset.filePath === 'internal/fulfillment/timeout.go'); const line = file ? Array.from(file.querySelectorAll('.mr-diff-line')).find((el) => el.dataset.newLine === '9') : null; return line?.querySelector('.mr-line-add')?.getAttribute('aria-label') || ''; })()`);
  check('diff lines expose an inline add-comment action', lineButton.includes('第 9 行'), lineButton);
  await evaluate(`(() => { const file = Array.from(document.querySelectorAll('#mr-pane-files .mr-diff-file')).find((el) => el.dataset.filePath === 'internal/fulfillment/timeout.go'); const line = Array.from(file.querySelectorAll('.mr-diff-line')).find((el) => el.dataset.newLine === '9'); line.querySelector('.mr-line-add').click(); return true; })()`);
  await waitDom(`!!document.querySelector('#mr-line-input')`);
  check('line comment composer opens inline', true);
  await evaluate(`document.querySelector('#mr-line-input').scrollIntoView({ block: 'center' })`);
  await sleep(200);
  await send('Page.captureScreenshot', { format: 'png' }).then((shot) => writeFileSync('d:/Code/AI/ai-devops/.tmp-e2e/mr-line-comment.png', Buffer.from(shot.data, 'base64')));
  await evaluate(`(() => { const input = document.querySelector('#mr-line-input'); input.value = '行评论：请补充错误码映射'; document.querySelector('[data-action="mr-line-submit"]').click(); return true; })()`);
  await waitDom(`!!document.querySelector('.mr-detail[data-loaded="true"]') && !!document.querySelector('.mr-line-add.has-comments')`);
  check('line comment is written and counted on the diff', true);
  await evaluate(`document.querySelector('.mr-tabs [data-tab="discussion"]').click()`);
  await waitDom(`document.querySelector('#mr-pane-discussion')?.innerText.includes('行评论：请补充错误码映射')`);
  check('line comment appears in the discussion timeline', true);

  await evaluate(`(() => { const input = document.querySelector('#mr-comment-input'); input.value = '测试评论：review 通过后合并'; document.querySelector('[data-action="add-mr-comment"]').click(); return true; })()`);
  await waitDom(`document.querySelector('#mr-conversation')?.innerText.includes('测试评论：review 通过后合并')`);
  check('mr comment can be added', true);

  await evaluate(`document.querySelector('[data-action="request-changes"]').click()`);
  await waitDom(`!!document.querySelector('#mr-request-form')`);
  await evaluate(`(() => { const form = document.querySelector('#mr-request-form'); form.elements.body.value = '请补充错误上下文与回滚说明'; document.querySelector('[form="mr-request-form"]').click(); return true; })()`);
  await waitDom(`document.querySelector('.mr-title-row .pill')?.textContent.trim() === '待修改'`);
  check('request changes moves the MR to changes requested', true);
  await evaluate(`document.querySelector('[data-action="mr-merge"]').click()`);
  await waitDom(`!!document.querySelector('#mr-merge-form')`);
  await sleep(250);
  await send('Page.captureScreenshot', { format: 'png' }).then((shot) => writeFileSync('d:/Code/AI/ai-devops/.tmp-e2e/mr-merge-blocked.png', Buffer.from(shot.data, 'base64')));
  const blockedState = await evaluate(`(() => ({ blocked: !!document.querySelector('.mr-merge-readiness.blocked'), text: document.querySelector('.mr-blockers')?.innerText || '', disabled: document.querySelector('[form="mr-merge-form"]')?.disabled }))()`);
  check('merge dialog shows the request-changes blocker', blockedState.blocked && blockedState.text.includes('修改请求') && blockedState.disabled === true, JSON.stringify(blockedState).slice(0, 200));
  await evaluate(`document.querySelector('[data-action="close-overlay"]').click()`);
  await evaluate(`document.querySelector('[data-action="dismiss-changes"]').click()`);
  await waitDom(`document.querySelector('.mr-title-row .pill')?.textContent.trim() === '待评审'`);
  check('changes request can be withdrawn', true);

  await evaluate(`document.querySelector('[data-action="approve-mr"]').click()`);
  await waitDom(`document.querySelector('.mr-title-row .pill')?.textContent.trim() === '已批准'`);
  check('mr can be approved', (await evaluate(`!document.querySelector('[data-action="approve-mr"]')`)) === true);

  await evaluate(`document.querySelector('[data-action="mr-merge"]').click()`);
  await waitDom(`!!document.querySelector('#mr-merge-form')`);
  const mergeReady = await evaluate(`(() => ({ ready: !!document.querySelector('.mr-merge-readiness.ready'), disabled: document.querySelector('[form="mr-merge-form"]')?.disabled }))()`);
  check('merge readiness is ready after approval', mergeReady.ready && mergeReady.disabled === false, JSON.stringify(mergeReady));
  await evaluate(`(() => { const form = document.querySelector('#mr-merge-form'); form.elements.method.value = 'squash'; document.querySelector('[form="mr-merge-form"]').click(); return true; })()`);
  await waitDom(`document.querySelector('.mr-title-row .pill')?.textContent.trim() === '已合并'`);
  check('mr can be merged with squash', (await evaluate(`!!document.querySelector('.mr-merged-banner') && !document.querySelector('[data-action="mr-merge"]')`)) === true);
  await evaluate(`window.scrollTo(0, 0)`);
  await sleep(200);
  await send('Page.captureScreenshot', { format: 'png' }).then((shot) => writeFileSync('d:/Code/AI/ai-devops/.tmp-e2e/mr-merged.png', Buffer.from(shot.data, 'base64')));

  await evaluate(`document.querySelector('[data-action="back-repo-mrs"]').click()`);
  await waitDom(`!!document.querySelector('.repo-detail') && document.querySelector('.repo-tabs .tab.active')?.textContent.includes('合并请求')`);
  check('back returns to repo mrs tab with updated status', (await evaluate(`document.querySelector('[data-action="open-mr-page"][data-id="!128"]')?.innerText.includes('已合并')`)) === true);

  await evaluate(`location.hash = '#/code/repo-order-web/mrs/127'`);
  await waitDom(`!!document.querySelector('.mr-detail[data-id="!127"][data-loaded="true"]')`);
  const secondMr = await evaluate(`(() => ({ tab: document.querySelector('.mr-tab.active')?.dataset.tab, tabs: Array.from(document.querySelectorAll('.mr-tabs .mr-tab')).map((el) => el.textContent.trim()), files: document.querySelectorAll('#mr-pane-files .mr-diff-file').length, commits: document.querySelectorAll('#mr-pane-commits .mr-commit').length }))()`);
  check('second MR has its own files and commits', secondMr.tab === 'overview' && secondMr.tabs[1].includes('3') && secondMr.tabs[2].includes('2') && secondMr.files === 3 && secondMr.commits === 2, JSON.stringify(secondMr));
  await evaluate(`document.querySelector('.mr-tabs [data-tab="files"]').click()`);
  await waitDom(`!document.querySelector('#mr-pane-files').hidden`);
  const secondDiff = await evaluate(`(() => { const file = Array.from(document.querySelectorAll('#mr-pane-files .mr-diff-file')).find((el) => el.dataset.filePath === 'src/pages/Dashboard.tsx'); const line = file ? Array.from(file.querySelectorAll('.mr-diff-line')).find((el) => el.dataset.line === '16') : null; return { file: !!file, line: line?.innerText || '' }; })()`);
  check('second MR anchors the reviewed dashboard line', secondDiff.file && secondDiff.line.includes('useMediaQuery'), JSON.stringify(secondDiff));

  const mrCoverage = [];
  let mrCoverageOk = true;
  for (const [repoId, number, id, fileCount, commitCount] of [
    ['repo-order-worker', '126', '!126', 3, 2],
    ['repo-customer-portal', '129', '!129', 2, 1]
  ]) {
    await evaluate(`location.hash = '#/code/${repoId}/mrs/${number}'`);
    await waitDom(`!!document.querySelector('.mr-detail[data-id="${id}"][data-loaded="true"]')`);
    const state = await evaluate(`(() => ({ tabs: Array.from(document.querySelectorAll('.mr-tabs .mr-tab')).map((el) => el.textContent.trim()), files: document.querySelectorAll('#mr-pane-files .mr-diff-file').length, commits: document.querySelectorAll('#mr-pane-commits .mr-commit').length }))()`);
    const matches = state.tabs[1].includes(String(fileCount)) && state.tabs[2].includes(String(commitCount)) && state.files === fileCount && state.commits === commitCount;
    mrCoverage.push({ id, matches, ...state });
    mrCoverageOk = mrCoverageOk && matches;
  }
  check('every MR has its own diff and commit data', mrCoverageOk && mrCoverage.length === 2 && mrCoverage[0].id === '!126' && mrCoverage[1].id === '!129', JSON.stringify(mrCoverage));
  await evaluate(`location.hash = '#/code/repo-order-api'`);
  await waitDom(`!!document.querySelector('.repo-detail')`);
  await evaluate(`location.hash = '#/code/repo-order-api'`);
  await waitDom(`!!document.querySelector('.repo-detail')`);

  const settingsState = await evaluate(`(() => ({ tabs: Array.from(document.querySelectorAll('.repo-tabs .tab')).map((el) => el.textContent.trim()), form: !!document.querySelector('form[data-form="repo-settings"]'), gitea: !!document.querySelector('[data-action="toast"][data-msg*="Gitea"]') }))()`);
  check('repo settings are not rebuilt in the platform', settingsState.tabs.length === 2 && !settingsState.tabs.join('').includes('配置') && !settingsState.form && settingsState.gitea, JSON.stringify(settingsState));
  await send('Page.captureScreenshot', { format: 'png' }).then((shot) => writeFileSync('d:/Code/AI/ai-devops/.tmp-e2e/repo-detail-final.png', Buffer.from(shot.data, 'base64')));

  await evaluate(`document.querySelector('[data-action="back-repo-list"]').click()`);
  await waitDom(`!!document.querySelector('.repo-card')`);
  check('repo list still opens the repo after settings removal', (await evaluate(`document.querySelector('[data-action="open-repo"][data-id="repo-order-api"]')?.innerText.includes('order-api')`)) === true);

  check('no console errors', errors.length === 0, errors.join(' | '));
} catch (error) {
  if (errors.length) console.log(`CONSOLE ERRORS: ${errors.join(' | ')}`);
  check('test harness completed', false, error.stack || String(error));
} finally {
  try { await send('Browser.close'); } catch { /* noop */ }
  try { ws?.close(); } catch { /* noop */ }
  if (edge.pid) spawnSync('taskkill', ['/pid', String(edge.pid), '/T', '/F'], { stdio: 'ignore' });
  await sleep(800);
  try { rmSync(PROFILE, { recursive: true, force: true }); } catch { /* noop */ }
  const failed = results.filter((item) => !item.ok);
  console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
  process.exit(failed.length ? 1 : 0);
}
