/* =========================================================
   AI DevOps prototype — static data + hash router + UI logic
   No backend, no external dependencies.
   ========================================================= */
(() => {
  'use strict';

  /* ---------------- icons ---------------- */
  const ICONS = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/><path d="m3 17 9 5 9-5"/>',
    bot: '<rect x="4" y="7" width="16" height="12" rx="3"/><path d="M12 3v4"/><circle cx="9" cy="13" r="1"/><circle cx="15" cy="13" r="1"/><path d="M8 17h8"/>',
    code: '<path d="m8 8-4 4 4 4"/><path d="m16 8 4 4-4 4"/><path d="m14 4-4 16"/>',
    pipe: '<path d="M4 6h6v6H4z"/><path d="M14 12h6v6h-6z"/><path d="M10 9h4"/><path d="M17 12V9h-3"/>',
    rocket: '<path d="M14 5c3-2 5-2 5-2s0 2-2 5l-4 4-3-3 4-4Z"/><path d="m8 11-3 1-2 3 4-1"/><path d="m13 16 1 3 3 2-1-4"/><circle cx="15" cy="8" r="1"/>',
    server: '<rect x="3" y="4" width="18" height="6" rx="2"/><rect x="3" y="14" width="18" height="6" rx="2"/><path d="M7 7h.01M7 17h.01"/>',
    chart: '<path d="M4 19V5"/><path d="M4 19h16"/><path d="m7 15 3-4 3 2 4-6"/>',
    cap: '<path d="M12 3 3 8l9 5 9-5-9-5Z"/><path d="M3 12l9 5 9-5"/><path d="M3 16l9 5 9-5"/>',
    admin: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-1.42 1.42-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1.03 1.56V20h-2v-.08A1.7 1.7 0 0 0 12.4 18.4a1.7 1.7 0 0 0-1.88.34l-.06.06-1.42-1.42.06-.06A1.7 1.7 0 0 0 9.4 15a1.7 1.7 0 0 0-1.56-1.03H7.8v-2h.04A1.7 1.7 0 0 0 9.4 10.6a1.7 1.7 0 0 0-.34-1.88l-.06-.06 1.42-1.42.06.06A1.7 1.7 0 0 0 12.4 7.6 1.7 1.7 0 0 0 13.43 6.04V5.96h2v.08A1.7 1.7 0 0 0 16.46 7.6a1.7 1.7 0 0 0 1.88-.34l.06-.06 1.42 1.42-.06.06A1.7 1.7 0 0 0 19.4 10.6a1.7 1.7 0 0 0 1.56 1.03H21v2h-.04A1.7 1.7 0 0 0 19.4 15Z"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-1.42 1.42-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1.03 1.56V20h-2v-.08A1.7 1.7 0 0 0 12.4 18.4a1.7 1.7 0 0 0-1.88.34l-.06.06-1.42-1.42.06-.06A1.7 1.7 0 0 0 9.4 15a1.7 1.7 0 0 0-1.56-1.03H7.8v-2h.04A1.7 1.7 0 0 0 9.4 10.6a1.7 1.7 0 0 0-.34-1.88l-.06-.06 1.42-1.42.06.06A1.7 1.7 0 0 0 12.4 7.6 1.7 1.7 0 0 0 13.43 6.04V5.96h2v.08A1.7 1.7 0 0 0 16.46 7.6a1.7 1.7 0 0 0 1.88-.34l.06-.06 1.42 1.42-.06.06A1.7 1.7 0 0 0 19.4 10.6a1.7 1.7 0 0 0 1.56 1.03H21v2h-.04A1.7 1.7 0 0 0 19.4 15Z"/>',
    audit: '<path d="M9 4H6a2 2 0 0 0-2 2v14l3-2 3 2 3-2 3 2 3-2V6a2 2 0 0 0-2-2h-3"/><path d="M9 2h6v4H9z"/><path d="M9 11h6"/><path d="M9 15h4"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    alert: '<path d="M10.3 3.5 2.6 17a2 2 0 0 0 1.7 3h15.4a2 2 0 0 0 1.7-3L13.7 3.5a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
    arrow: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    external: '<path d="M14 3h7v7"/><path d="M10 14 21 3"/><path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"/>',
    refresh: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
    play: '<path d="m8 5 11 7-11 7V5Z"/>',
    rotate: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/>',
    filter: '<path d="M4 5h16"/><path d="M7 12h10"/><path d="M10 19h4"/>',
    more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
    git: '<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M8.5 6h7"/><path d="M7 8.2 10.8 16"/><path d="M17 8.2 13.2 16"/>',
    cube: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4 7.5 8 4.5 8-4.5"/><path d="M12 12v9"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/>',
    shield: '<path d="M12 3 5 6v5c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Z"/><path d="m9 12 2 2 4-4"/>',
    brain: '<path d="M9.5 3A3.5 3.5 0 0 0 6 6.5c0 .3 0 .6.1.9A3.5 3.5 0 0 0 4.5 14a3.5 3.5 0 0 0 3 5.5c.5 0 1-.1 1.5-.4V3.4c-.5-.2-1-.4-1.5-.4Z"/><path d="M14.5 3A3.5 3.5 0 0 1 18 6.5c0 .3 0 .6-.1.9A3.5 3.5 0 0 1 19.5 14a3.5 3.5 0 0 1-3 5.5c-.5 0-1-.1-1.5-.4V3.4c.5-.2 1-.4 1.5-.4Z"/><path d="M9 8H7"/><path d="M15 8h2"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/>',
    terminal: '<path d="m5 7 4 4-4 4"/><path d="M12 17h6"/>',
    plug: '<path d="M9 2v6"/><path d="M15 2v6"/><path d="M6 8h12v3a6 6 0 0 1-12 0V8Z"/><path d="M12 17v5"/>',
    arrowUp: '<path d="m6 15 6-6 6 6"/>',
    arrowDown: '<path d="m6 9 6 6 6-6"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'
  };

  const icon = (name, size = 18) =>
    `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.grid}</svg>`;

  /* ---------------- helpers ---------------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (value) => String(value == null ? '' : value).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const pct = (value) => Math.max(0, Math.min(100, Number(value) || 0));
  const nowTime = () => {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  };
  const nowDate = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };
  const dateAfter = (days) => {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };
  const uid = (prefix) => `${prefix}-${Date.now().toString(36).slice(-5)}`;

  function renderInlineMarkdown(text) {
    const codeSpans = [];
    let html = esc(String(text == null ? '' : text).replace(/\u0000/g, '')).replace(/`([^`]+)`/g, (match, code) => {
      codeSpans.push(code);
      return `\u0000${codeSpans.length - 1}\u0000`;
    });
    html = html.replace(/\*\*((?:[^*]|\*(?!\*))+)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>');
    html = html.replace(/~~([^~]+)~~/g, '<del>$1</del>');
    html = html.replace(/\[([^\]]+)\]\(((?:https?:\/\/|\/(?!\/)|\.{1,2}\/|#)[^\s)]*)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
    return html.replace(/\u0000(\d+)\u0000/g, (match, index) => `<code>${codeSpans[Number(index)]}</code>`);
  }

  const isMarkdownBlockStart = (line) => /^(#{1,6})\s+/.test(line) || /^```/.test(line) || /^>\s?/.test(line) || /^[-*]\s+/.test(line) || /^\d+\.\s+/.test(line) || /^---+$/.test(line.trim()) || /^\|/.test(line.trim());

  function renderMarkdown(source) {
    const lines = String(source || '').replace(/\r\n/g, '\n').split('\n');
    const html = [];
    let index = 0;
    while (index < lines.length) {
      const line = lines[index];
      if (!line.trim()) { index += 1; continue; }
      if (/^```/.test(line)) {
        const code = [];
        index += 1;
        while (index < lines.length && !/^```/.test(lines[index])) { code.push(lines[index]); index += 1; }
        index += 1;
        html.push(`<pre><code>${esc(code.join('\n'))}</code></pre>`);
        continue;
      }
      const heading = line.match(/^(#{1,6})\s+(.*)$/);
      if (heading) {
        html.push(`<h${heading[1].length}>${renderInlineMarkdown(heading[2])}</h${heading[1].length}>`);
        index += 1;
        continue;
      }
      if (/^---+$/.test(line.trim())) { html.push('<hr>'); index += 1; continue; }
      if (/^>\s?/.test(line)) {
        const quote = [];
        while (index < lines.length && /^>\s?/.test(lines[index])) { quote.push(lines[index].replace(/^>\s?/, '')); index += 1; }
        html.push(`<blockquote>${quote.map((item) => renderInlineMarkdown(item)).join('<br>')}</blockquote>`);
        continue;
      }
      if (/^[-*]\s+/.test(line)) {
        const items = [];
        while (index < lines.length && /^[-*]\s+/.test(lines[index])) { items.push(lines[index].replace(/^[-*]\s+/, '')); index += 1; }
        html.push(`<ul>${items.map((item) => `<li>${renderInlineMarkdown(item)}</li>`).join('')}</ul>`);
        continue;
      }
      if (/^\d+\.\s+/.test(line)) {
        const items = [];
        while (index < lines.length && /^\d+\.\s+/.test(lines[index])) { items.push(lines[index].replace(/^\d+\.\s+/, '')); index += 1; }
        html.push(`<ol>${items.map((item) => `<li>${renderInlineMarkdown(item)}</li>`).join('')}</ol>`);
        continue;
      }
      if (line.includes('|') && index + 1 < lines.length) {
        const parseRow = (row) => row.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((cell) => cell.trim());
        const headers = parseRow(line);
        const delimiters = parseRow(lines[index + 1]);
        if (delimiters.length === headers.length && delimiters.every((cell) => /^:?-{3,}:?$/.test(cell))) {
          index += 2;
          const rows = [];
          while (index < lines.length && lines[index].includes('|')) {
            const cells = parseRow(lines[index]);
            const normalized = headers.map((_, cellIndex) => cells[cellIndex] || '');
            if (cells.length > headers.length) normalized[headers.length - 1] = cells.slice(headers.length - 1).join(' | ');
            rows.push(normalized);
            index += 1;
          }
          html.push(`<div class="doc-table-wrap"><table><thead><tr>${headers.map((cell) => `<th>${renderInlineMarkdown(cell)}</th>`).join('')}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((cell) => `<td>${renderInlineMarkdown(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
          continue;
        }
      }
      const paragraph = [line];
      index += 1;
      while (index < lines.length && lines[index].trim() && !isMarkdownBlockStart(lines[index])) { paragraph.push(lines[index]); index += 1; }
      html.push(`<p>${renderInlineMarkdown(paragraph.join(' '))}</p>`);
    }
    return html.join('');
  }

  function docLineRange(value, start, end) {
    const lineStart = value.lastIndexOf('\n', start - 1) + 1;
    let lineEnd = end;
    if (end > start && value[end - 1] === '\n') {
      lineEnd = end - 1;
    } else if (lineEnd < value.length && value[lineEnd] !== '\n') {
      const nextBreak = value.indexOf('\n', lineEnd);
      lineEnd = nextBreak === -1 ? value.length : nextBreak;
    }
    return { lineStart, lineEnd };
  }

  function applyDocLineFormat(format) {
    const input = $('#doc-content-input');
    if (!input) return;
    const value = input.value;
    const { lineStart, lineEnd } = docLineRange(value, input.selectionStart, input.selectionEnd);
    const block = value.slice(lineStart, lineEnd);
    const lines = block.split('\n');
    const active = lines.filter((line) => line.trim());
    const prefixes = { h1: '# ', h2: '## ', ul: '- ', ol: '1. ', quote: '> ' };
    const placeholders = { h1: '标题', h2: '标题', ul: '列表项', ol: '列表项', quote: '引用' };
    if (!active.length) {
      const placeholder = placeholders[format] || '内容';
      const nextBlock = lines.map((line) => (line.trim() ? line : `${prefixes[format]}${placeholder}`)).join('\n');
      input.setRangeText(nextBlock, lineStart, lineEnd, 'end');
      input.focus();
      if (lines.length === 1) {
        const selectionStart = lineStart + prefixes[format].length;
        input.setSelectionRange(selectionStart, selectionStart + placeholder.length);
      } else {
        input.setSelectionRange(lineStart, lineStart + nextBlock.length);
      }
      state.docForceSnapshot = true;
      input.dispatchEvent(new Event('input', { bubbles: true }));
      return;
    }
    const blockMarker = /^(?:#{1,6}\s+|[-*]\s+|\d+\.\s+|>\s?)/;
    const listMarkers = { ul: /^[-*]\s+/, ol: /^\d+\.\s+/ };
    const toggle = !!listMarkers[format] && active.every((line) => listMarkers[format].test(line));
    const nextLines = lines.map((line) => {
      if (!line.trim()) return line;
      if (toggle) return line.replace(listMarkers[format], '');
      return `${prefixes[format]}${line.replace(blockMarker, '')}`;
    });
    const nextBlock = nextLines.join('\n');
    input.setRangeText(nextBlock, lineStart, lineEnd, 'end');
    input.focus();
    input.setSelectionRange(lineStart, lineStart + nextBlock.length);
    state.docForceSnapshot = true;
    input.dispatchEvent(new Event('input', { bubbles: true }));
  }

  function insertDocBlock(template, placeholder = '') {
    const input = $('#doc-content-input');
    if (!input) return;
    const value = input.value;
    const start = input.selectionStart;
    // Only code blocks wrap a selection; table/hr insert at a line boundary and keep selected text.
    if (input.selectionEnd > start && template.startsWith('```')) {
      const { lineStart, lineEnd } = docLineRange(value, input.selectionStart, input.selectionEnd);
      const content = value.slice(lineStart, lineEnd);
      const before = value.slice(0, lineStart);
      const following = value.slice(lineEnd);
      const prefix = before ? (before.endsWith('\n\n') ? '' : before.endsWith('\n') ? '\n' : '\n\n') : '';
      const suffix = following ? (following.startsWith('\n\n') ? '' : following.startsWith('\n') ? '\n' : '\n\n') : '';
      input.setRangeText(`${prefix}\`\`\`\n${content}\n\`\`\`${suffix}`, lineStart, lineEnd, 'end');
      const contentStart = lineStart + prefix.length + 4;
      input.focus();
      input.setSelectionRange(contentStart, contentStart + content.length);
      state.docForceSnapshot = true;
      input.dispatchEvent(new Event('input', { bubbles: true }));
      return;
    }
    const lineStart = value.lastIndexOf('\n', start - 1) + 1;
    const before = value.slice(0, lineStart);
    const following = value.slice(lineStart);
    const prefix = before ? (before.endsWith('\n\n') ? '' : before.endsWith('\n') ? '\n' : '\n\n') : '';
    const suffix = following ? (following.startsWith('\n\n') ? '' : following.startsWith('\n') ? '\n' : '\n\n') : '';
    input.setRangeText(`${prefix}${template}${suffix}`, lineStart, lineStart, 'end');
    const templateStart = lineStart + prefix.length;
    const caret = placeholder ? templateStart + template.indexOf(placeholder) : templateStart + template.length;
    input.focus();
    input.setSelectionRange(caret, caret + (placeholder ? placeholder.length : 0));
    state.docForceSnapshot = true;
    input.dispatchEvent(new Event('input', { bubbles: true }));
  }

  function applyDocFormat(format) {
    const input = $('#doc-content-input');
    if (!input) return;
    const lineFormats = ['h1', 'h2', 'ul', 'ol', 'quote'];
    if (lineFormats.includes(format)) { applyDocLineFormat(format); return; }
    if (format === 'undo') { undoDocEdit(); return; }
    if (format === 'redo') { redoDocEdit(); return; }
    if (format === 'code') { insertDocBlock('```\n代码\n```', '代码'); return; }
    if (format === 'table') { insertDocBlock('| 列 1 | 列 2 |\n| --- | --- |\n| 内容 | 内容 |', '内容'); return; }
    if (format === 'hr') { insertDocBlock('---'); return; }
    const start = input.selectionStart;
    const end = input.selectionEnd;
    const selected = input.value.slice(start, end);
    const insert = (before, after = '', placeholder = '') => {
      const text = selected || placeholder;
      input.setRangeText(`${before}${text}${after}`, start, end, 'end');
      input.focus();
      input.setSelectionRange(start + before.length, start + before.length + text.length);
      state.docForceSnapshot = true;
      input.dispatchEvent(new Event('input', { bubbles: true }));
    };
    if (format === 'bold') { insert('**', '**', '加粗文本'); return; }
    if (format === 'italic') { insert('*', '*', '斜体文本'); return; }
    if (format === 'strike') { insert('~~', '~~', '删除线'); return; }
    if (format === 'inline-code') { insert('`', '`', '代码'); return; }
    if (format === 'link') { insert('[', '](https://)', '链接文本'); return; }
  }

  function pushDocHistory(value, start, end, force = false) {
    const now = Date.now();
    const last = state.docHistory[state.docHistory.length - 1];
    if (last && last.value === value) {
      last.start = start;
      last.end = end;
      return;
    }
    if (!force && last && state.docHistory.length > 1 && now - (last.at || 0) < 500) {
      last.value = value;
      last.start = start;
      last.end = end;
      last.at = now;
    } else {
      state.docHistory.push({ value, start, end, at: now });
      if (state.docHistory.length > 50) state.docHistory.shift();
    }
    state.docRedo = [];
  }

  function applyDocEditorValue(snapshot) {
    if (state.docPreviewTimer) {
      clearTimeout(state.docPreviewTimer);
      state.docPreviewTimer = null;
    }
    const input = $('#doc-content-input');
    if (!input) return;
    input.value = snapshot.value;
    input.focus();
    input.setSelectionRange(snapshot.start, snapshot.end);
    const preview = $('#doc-preview');
    if (preview) preview.innerHTML = renderMarkdown(snapshot.value);
    const count = $('#doc-word-count');
    if (count) count.textContent = `字数 ${snapshot.value.replace(/\s/g, '').length}`;
  }

  function undoDocEdit() {
    if (state.docHistory.length <= 1) return;
    state.docRedo.push(state.docHistory.pop());
    applyDocEditorValue(state.docHistory[state.docHistory.length - 1]);
  }

  function redoDocEdit() {
    const next = state.docRedo.pop();
    if (!next) return;
    next.at = Date.now();
    state.docHistory.push(next);
    applyDocEditorValue(next);
  }

  function toneFor(status) {
    const s = String(status);
    if (['成功', '健康', '活跃', '发布', '已发布', '已完成', '已处理', '已启用', '低', 'SUCCEEDED', 'APPROVED', 'RELEASED', '待发布', '已批准', '已合并', '进行中'].includes(s)) return 'success';
    if (['失败', '已取消', '已中止', '已回滚', '高', '严重', 'FAILED', 'ROLLED_BACK', 'PARTIALLY_ROLLED_BACK'].includes(s)) return 'danger';
    if (['待确认', '待审批', '等待审批', '等待部署', '排队中', '部分失败', '已延期', '测试', '中', '警告', 'PARTIALLY_FAILED', 'PENDING_APPROVAL', 'BLOCKED', '待修改'].includes(s)) return 'warning';
    if (['分析', '开发', '开发中', '方案中', '运行中', '发布中', '部署中', '验证中', '构建中', '扫描中', '镜像构建中', '预检中', 'RELEASING', 'DEPLOYING', 'PENDING', '待分析', '未开始'].includes(s)) return 'info';
    if (['设计'].includes(s)) return 'teal';
    return 'neutral';
  }
  const STATUS_LABEL = {
    PENDING_APPROVAL: '待审批',
    APPROVED: '已审批',
    RELEASING: '发布中',
    SUCCEEDED: '成功',
    PARTIALLY_FAILED: '部分失败',
    FAILED: '失败',
    ROLLED_BACK: '已回滚',
    PARTIALLY_ROLLED_BACK: '部分回滚',
    PENDING: '待部署',
    DEPLOYING: '部署中',
    BLOCKED: '已阻断',
    RELEASED: '已发布'
  };
  const pill = (status, extra = '') => `<span class="pill ${toneFor(status)} ${extra}" title="${esc(status)}">${esc(STATUS_LABEL[status] || status)}</span>`;
  const rolePill = (role) => `<span class="role-pill role-${String(role).toLowerCase()}">${esc(role)}</span>`;
  const PROJECT_ROLES = ['Maintainer', 'Developer', 'Viewer', 'Auditor'];
  const priorityPill = (p) => `<span class="pill ${p === 'P0' ? 'danger' : p === 'P1' ? 'warning' : p === 'P2' ? 'info' : 'neutral'}">${esc(p)}</span>`;
  const riskPill = (risk) => `<span class="risk ${risk === '低' ? 'low' : risk === '中' ? 'medium' : 'high'}">${risk === '高' ? '●' : risk === '中' ? '●' : '●'} ${esc(risk)}风险</span>`;

  function progress(value, tone = '') {
    return `<div class="progress ${tone}"><div class="progress-bar" style="width:${pct(value)}%"></div></div>`;
  }
  function progressLabel(value, tone = '') {
    return `<div class="progress-label">${progress(value, tone)}<span>${pct(value)}%</span></div>`;
  }
  function emptyTable(message) {
    return `<div class="empty-table">${esc(message)}</div>`;
  }
  function avatar(name, color = '#175cd3', small = false) {
    return `<span class="${small ? 'avatar-sm' : 'avatar'}" style="background:${color};color:#fff">${esc(name.slice(0, 1))}</span>`;
  }
  function listToolbar(meta = '', actions = '') {
    if (!meta && !actions) return '';
    return `<div class="list-toolbar">${meta ? `<div class="list-toolbar-meta">${meta}</div>` : ''}${actions ? `<div class="list-toolbar-actions">${actions}</div>` : ''}</div>`;
  }

  function tabsWithActions(tabsHtml, actions = '') {
    return `<div class="tabs-with-actions">${tabsHtml}${actions ? `<div class="tabs-actions">${actions}</div>` : ''}</div>`;
  }

  function detailHead(title, sub, actions = '') {
    return `<div class="detail-head">
      <div><div class="detail-title-row"><h1 class="detail-title">${esc(title)}</h1></div>${sub ? `<p class="detail-sub">${sub}</p>` : ''}</div>
      ${actions ? `<div class="page-actions">${actions}</div>` : ''}
    </div>`;
  }

  function detailSummary(items) {
    return `<div class="detail-summary">${items.map((item) => `<div class="detail-summary-item">
      <div class="detail-summary-label">${esc(item.label)}</div>
      <div class="detail-summary-value">${item.value}</div>
      ${item.meta ? `<small>${item.meta}</small>` : ''}
    </div>`).join('')}</div>`;
  }

  function detailWorkspace(main, rail) {
    return `<div class="detail-workspace"><div class="detail-main">${main}</div><div class="detail-rail">${rail}</div></div>`;
  }

  function detailCard(title, sub, body, actions = '') {
    return `<section class="card detail-card">
      <div class="card-head"><div><div class="card-title">${esc(title)}</div>${sub ? `<div class="card-sub">${sub}</div>` : ''}</div>${actions ? `<div class="card-actions">${actions}</div>` : ''}</div>
      <div class="card-body">${body}</div>
    </section>`;
  }

  function detailEmpty(message) {
    return `<div class="detail-empty">${esc(message)}</div>`;
  }

  function detailCodeBlock(id, title, value, collapsible = true) {
    const text = typeof value === 'string' ? value : JSON.stringify(value, null, 2);
    return `<div class="detail-code-block">
      <div class="schema-block-head">${icon('code', 13)} ${esc(title)}</div>
      <pre class="detail-code-pre" id="${esc(id)}">${esc(text)}</pre>
      ${collapsible ? `<button class="detail-code-toggle" type="button" data-action="toggle-detail-code" data-target="${esc(id)}" aria-expanded="false">展开完整内容 →</button>` : ''}
    </div>`;
  }
  function kpi(label, value, meta = '', opts = {}) {
    return `<div class="kpi ${opts.hero ? 'hero' : ''}">
      <div class="kpi-label">${esc(label)}</div>
      <div class="kpi-value">${value}</div>
      <div class="kpi-meta">${meta}</div>
      ${opts.icon ? `<div class="kpi-icon">${icon(opts.icon, 16)}</div>` : ''}
    </div>`;
  }
  function card(title, sub, body, actions = '', extraClass = '') {
    return `<section class="card ${extraClass}">
      <div class="card-head">
        <div><div class="card-title">${esc(title)}</div>${sub ? `<div class="card-sub">${esc(sub)}</div>` : ''}</div>
        <div class="card-actions">${actions}</div>
      </div>
      <div class="card-body">${body}</div>
    </section>`;
  }
  function barChart(values, labels, opts = {}) {
    const max = Math.max(...values, 1);
    return `<div class="bars">${values.map((value, index) => `
      <div class="bar-item">
        <div class="bar-track"><div class="bar ${opts.soft ? 'soft' : ''}" style="height:${Math.max(5, (value / max) * 100)}%" title="${esc(labels[index])}: ${value}"></div></div>
        <div class="bar-label">${esc(labels[index])}</div>
      </div>`).join('')}</div>`;
  }
  let chartSeq = 0;
  function lineChart(values, labels, color = '#175cd3') {
    const w = 640;
    const h = 190;
    const padX = 30;
    const padTop = 20;
    const padBottom = 28;
    const max = Math.max(...values);
    const min = Math.min(...values);
    const span = Math.max(1, max - min);
    const points = values.map((value, index) => [
      padX + index * (w - padX * 2) / (values.length - 1),
      h - padBottom - ((value - min) / span) * (h - padTop - padBottom)
    ]);
    const line = points.map((point, index) => `${index ? 'L' : 'M'}${point[0].toFixed(1)},${point[1].toFixed(1)}`).join(' ');
    const area = `M${points[0][0]},${h - padBottom} L${points.map((point) => point.join(',')).join(' L')} L${points[points.length - 1][0]},${h - padBottom} Z`;
    const gid = `chart-g-${++chartSeq}`;
    return `<svg class="line-chart" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" role="img" aria-label="趋势图">
      <defs><linearGradient id="${gid}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${color}" stop-opacity=".20"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs>
      <path d="${area}" fill="url(#${gid})"></path>
      <path d="${line}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path>
      ${points.map((point) => `<circle cx="${point[0]}" cy="${point[1]}" r="3.5" fill="#fff" stroke="${color}" stroke-width="2"></circle>`).join('')}
      ${labels.map((label, index) => `<text x="${points[index][0]}" y="${h - 7}" text-anchor="middle" font-size="10" fill="#6b7688">${esc(label)}</text>`).join('')}
    </svg>`;
  }

  /* ---------------- static data ---------------- */
  const PROJECTS = [
    {
      id: 'p-order', name: '订单中心', code: 'ORDER', owner: '张明', status: '活跃', iterationId: 'it-24', health: 98, color: '#175cd3', desc: '订单履约、异常单处理与履约看板', createdAt: '2026-03-12',
      members: [
        { userId: 'u-1', role: 'Owner', joinedAt: '2026-03-12' },
        { userId: 'u-2', role: 'Maintainer', joinedAt: '2026-04-02' },
        { userId: 'u-4', role: 'Developer', joinedAt: '2026-04-18' },
        { userId: 'u-7', role: 'Developer', joinedAt: '2026-07-08' },
        { userId: 'u-8', role: 'Developer', joinedAt: '2026-08-15' },
        { userId: 'u-9', role: 'Maintainer', joinedAt: '2026-09-01' },
        { userId: 'u-10', role: 'Viewer', joinedAt: '2026-06-10' }
      ]
    },
    {
      id: 'p-customer', name: '客户运营', code: 'CRM', owner: '李娜', status: '活跃', iterationId: 'it-23', health: 96, color: '#0e9384', desc: '客户分层、标签运营与客户门户', createdAt: '2026-04-02',
      members: [
        { userId: 'u-2', role: 'Owner', joinedAt: '2026-04-02' },
        { userId: 'u-5', role: 'Auditor', joinedAt: '2026-04-15' }
      ]
    },
    {
      id: 'p-support', name: '智能客服', code: 'SUPPORT', owner: '王磊', status: '规划中', iterationId: 'it-25', health: 92, color: '#4e5ba6', desc: '客服知识库、智能问答与工单辅助', createdAt: '2026-09-18',
      members: [
        { userId: 'u-3', role: 'Owner', joinedAt: '2026-09-18' }
      ]
    }
  ];

  const ITERATIONS = [
    { id: 'it-24', name: 'v2.4 订单履约优化', version: 'v2.4', projectId: 'p-order', status: '发布中', start: '2026-10-08', end: '2026-10-24', owner: '张明', goal: '缩短订单履约链路，提升异常单处理效率' },
    { id: 'it-25', name: 'v2.5 客服知识库', version: 'v2.5', projectId: 'p-support', status: '规划中', start: '2026-10-20', end: '2026-11-07', owner: '王磊', goal: '构建客服知识库与多轮问答，降低人工工单量' },
    { id: 'it-23', name: 'v2.3 客户分层运营', version: 'v2.3', projectId: 'p-customer', status: '已发布', start: '2026-09-15', end: '2026-09-30', owner: '李娜', goal: '完成客户标签与分层看板，支撑精细化运营' }
  ];

  const REQUIREMENTS = [
    { id: 'RQ-101', title: '订单履约超时预警', projectId: 'p-order', iterationId: 'it-24', status: '测试', priority: 'P0', owner: '张明', apps: ['order-api', 'order-web'], updated: '10:18', ready: true, desc: '对履约节点超时进行实时预警，支持按仓库/承运商维度配置阈值。', acceptance: '超时 5 分钟内触发告警；支持站内通知与邮件；可在履约看板查看。', taskId: 'T-201' },
    { id: 'RQ-102', title: '异常单自动分派', projectId: 'p-order', iterationId: 'it-24', status: '测试', priority: 'P1', owner: '陈晨', apps: ['order-api'], updated: '10:05', ready: true, desc: '按异常类型、仓配能力和历史处理人自动分派异常单。', acceptance: '分派准确率 ≥90%；支持人工改派；分派记录可追溯。', taskId: 'T-202' },
    { id: 'RQ-103', title: '履约看板移动端适配', projectId: 'p-order', iterationId: 'it-24', status: '测试', priority: 'P2', owner: '张明', apps: ['order-web'], updated: '09:52', ready: true, desc: '让履约看板在移动端可查看核心指标与异常列表。', acceptance: '390px 宽度可用；核心指标完整；首屏 ≤2 秒。', taskId: 'T-204' },
    { id: 'RQ-104', title: '订单导出性能优化', projectId: 'p-order', iterationId: 'it-24', status: '设计', priority: 'P2', owner: '陈晨', apps: ['order-api'], updated: '09:40', ready: false, deferredTo: 'it-25', desc: '将大批量订单导出改为异步任务，避免接口超时。', acceptance: '100 万行导出 ≤5 分钟；支持断点续传。', taskId: null },
    { id: 'RQ-110', title: '订单风控规则配置', projectId: 'p-order', iterationId: 'it-24', status: '分析', priority: 'P1', owner: '张明', apps: ['order-api'], updated: '09:35', ready: false, deferredTo: 'it-25', desc: '提供风控规则的可视化配置与灰度发布。', acceptance: '规则可配置；变更审计；灰度可回滚。', taskId: null },
    { id: 'RQ-111', title: '履约节点配置化', projectId: 'p-order', iterationId: 'it-24', status: '测试', priority: 'P1', owner: '陈晨', apps: ['order-api'], updated: '09:28', ready: true, desc: '把履约节点从硬编码改为可配置，支持不同业务线差异。', acceptance: '节点可增删；变更即时生效；历史订单不受影响。', taskId: 'T-203' },
    { id: 'RQ-112', title: '订单状态机可视化', projectId: 'p-order', iterationId: 'it-24', status: '测试', priority: 'P2', owner: '张明', apps: ['order-web'], updated: '09:15', ready: true, desc: '以图形化方式展示订单状态与流转路径，辅助排障。', acceptance: '状态图可交互；异常流转高亮；支持按订单查询。', taskId: null },
    { id: 'RQ-113', title: '履约异常通知', projectId: 'p-order', iterationId: 'it-24', status: '测试', priority: 'P2', owner: '陈晨', apps: ['order-api'], updated: '09:02', ready: true, desc: '履约异常按严重度通知到对应负责人与群组。', acceptance: '通知可配置；去重；支持升级。', taskId: null },
    { id: 'RQ-116', title: '批量打印面单', projectId: 'p-order', iterationId: 'it-24', status: '发布', priority: 'P2', owner: '张明', apps: ['order-api'], updated: '08:58', ready: true, desc: '支持按波次批量打印面单，减少仓库重复操作。', acceptance: '单次支持 500 单；打印失败可重试；操作留痕。', taskId: null },
    { id: 'RQ-117', title: '履约 SLA 阈值配置', projectId: 'p-order', iterationId: 'it-24', status: '发布', priority: 'P2', owner: '李娜', apps: ['order-api'], updated: '08:52', ready: true, desc: '按业务线与仓库配置履约 SLA 阈值，并支持版本化。', acceptance: '阈值可配置；变更审计；历史版本可回滚。', taskId: null },
    { id: 'RQ-118', title: '搜索性能优化', projectId: 'p-order', iterationId: 'it-24', status: '发布', priority: 'P2', owner: '张明', apps: ['order-api'], updated: '08:46', ready: true, desc: '优化订单列表组合查询索引，降低高并发下的查询延迟。', acceptance: 'p95 ≤300ms；慢查询可观测；索引变更可回滚。', taskId: null },
    { id: 'RQ-119', title: '异常单处理看板', projectId: 'p-order', iterationId: 'it-24', status: '发布', priority: 'P2', owner: '李娜', apps: ['order-api'], updated: '08:40', ready: true, desc: '按异常类型与处理人聚合展示处理进度与积压。', acceptance: '支持筛选；数据实时刷新；可导出。', taskId: null },
    { id: 'RQ-120', title: '履约日报', projectId: 'p-order', iterationId: 'it-24', status: '发布', priority: 'P2', owner: '张明', apps: ['order-api'], updated: '08:34', ready: true, desc: '每日生成履约时效、异常与积压摘要并推送负责人。', acceptance: '每日 08:00 推送；支持订阅；失败可重试。', taskId: null },
    { id: 'RQ-105', title: '客户标签批量导入', projectId: 'p-customer', iterationId: 'it-23', status: '发布', priority: 'P1', owner: '李娜', apps: ['customer-portal'], updated: '昨天', ready: true, desc: '支持 CSV 批量导入客户标签并自动去重。', acceptance: '10 万行导入 ≤2 分钟；错误行可下载。', taskId: null },
    { id: 'RQ-106', title: '客户分层看板', projectId: 'p-customer', iterationId: 'it-23', status: '发布', priority: 'P2', owner: '李娜', apps: ['customer-portal'], updated: '昨天', ready: true, desc: '展示客户分层、活跃度与标签分布。', acceptance: '支持筛选；数据 T+1；可导出。', taskId: null },
    { id: 'RQ-107', title: '客服知识库检索', projectId: 'p-support', iterationId: 'it-25', status: '设计', priority: 'P1', owner: '王磊', apps: ['support-bot'], updated: '10:22', ready: false, desc: '基于向量检索的知识库问答，支持引用溯源。', acceptance: 'Top3 命中率 ≥85%；答案带引用；可反馈。', taskId: 'T-206' },
    { id: 'RQ-108', title: '智能问答多轮会话', projectId: 'p-support', iterationId: 'it-25', status: '分析', priority: 'P0', owner: '王磊', apps: ['support-bot'], updated: '10:10', ready: false, desc: '支持多轮追问与上下文记忆。', acceptance: '3 轮上下文保持；可转人工；会话可审计。', taskId: null },
    { id: 'RQ-109', title: '工单自动摘要', projectId: 'p-support', iterationId: 'it-25', status: '开发', priority: 'P2', owner: '王磊', apps: ['support-bot'], updated: '09:48', ready: false, desc: '自动生成工单摘要与处理建议。', acceptance: '摘要 ≤200 字；关键信息完整；可编辑。', taskId: null },
    { id: 'RQ-114', title: '客服意图识别优化', projectId: 'p-support', iterationId: 'it-25', status: '测试', priority: 'P1', owner: '王磊', apps: ['support-bot'], updated: '09:30', ready: true, desc: '优化意图分类模型，提升常见问题识别率。', acceptance: '意图准确率 ≥92%；badcase 可回流。', taskId: null },
    { id: 'RQ-115', title: '知识库文档同步', projectId: 'p-support', iterationId: 'it-25', status: '测试', priority: 'P2', owner: '王磊', apps: ['support-bot'], updated: '09:12', ready: true, desc: '支持飞书/本地 Markdown 文档增量同步到知识库。', acceptance: '同步延迟 ≤5 分钟；失败可重试；删除可传播。', taskId: null }
  ];

  const DEFECTS = [
    { id: 'BUG-201', title: '订单导出大批量数据时接口超时', projectId: 'p-order', iterationId: 'it-24', requirementId: 'RQ-104', severity: '严重', priority: 'P1', status: '处理中', owner: '陈晨', reporter: '李娜', updated: '10:26', createdAt: '2026-11-01 16:20', taskId: 'T-207', desc: '导出 50 万行订单时接口在 30 秒后超时，导出任务一直停留在处理中，用户无法下载文件。' },
    { id: 'BUG-202', title: '订单搜索组合条件查询缓慢', projectId: 'p-order', iterationId: 'it-24', requirementId: 'RQ-118', severity: '一般', priority: 'P2', status: '处理中', owner: '张明', reporter: '张明', updated: '10:12', createdAt: '2026-11-01 14:05', taskId: 'T-209', desc: '同时选择时间范围、订单状态与仓库时，p95 延迟升至 1.8 秒，慢查询日志命中未使用索引的 SQL。' },
    { id: 'BUG-203', title: '移动端履约看板指标卡重叠', projectId: 'p-order', iterationId: 'it-24', requirementId: 'RQ-103', severity: '一般', priority: 'P2', status: '待验证', owner: '张明', reporter: '陈晨', updated: '09:58', createdAt: '2026-10-31 11:30', taskId: null, desc: 'iOS Safari 窄屏下，履约时效与异常单两张指标卡重叠，部分数值不可见。' },
    { id: 'BUG-204', title: '异常单自动分派命中离职人员', projectId: 'p-order', iterationId: 'it-24', requirementId: 'RQ-102', severity: '严重', priority: 'P1', status: '待处理', owner: '陈晨', reporter: '李娜', updated: '09:46', createdAt: '2026-11-02 09:12', taskId: null, desc: '已停用账号仍出现在分派候选列表中，异常单被分派后无人处理并触发超时升级。' },
    { id: 'BUG-205', title: '履约节点配置修改后历史订单状态错乱', projectId: 'p-order', iterationId: 'it-24', requirementId: 'RQ-111', severity: '致命', priority: 'P0', status: '待处理', owner: '张明', reporter: '张明', updated: '09:31', createdAt: '2026-11-03 08:55', taskId: null, desc: '调整履约节点顺序后，部分历史订单被重新映射到新节点，详情页展示的状态与操作记录不一致。' },
    { id: 'BUG-206', title: '客户标签导入错误行提示缺失', projectId: 'p-customer', iterationId: 'it-23', requirementId: 'RQ-105', severity: '轻微', priority: 'P3', status: '已关闭', owner: '李娜', reporter: '李娜', updated: '昨天', createdAt: '2026-09-28 15:40', taskId: null, desc: 'CSV 中存在重复标签时导入成功，但结果页没有列出被忽略的行号。' },
    { id: 'BUG-207', title: '知识库检索结果缺少引用来源', projectId: 'p-support', iterationId: 'it-25', requirementId: 'RQ-107', severity: '严重', priority: 'P1', status: '待处理', owner: '王磊', reporter: '王磊', updated: '10:20', createdAt: '2026-11-03 09:25', taskId: null, desc: '智能问答返回的答案没有附带文档引用，无法追溯命中的知识片段。' }
  ];

  const REQUIREMENT_COMMENTS = [
    { id: 'C-201', requirementId: 'RQ-101', author: '张明', time: '10:02', content: '已补充超时阈值配置范围，请确认是否需要按仓库区分。' },
    { id: 'C-202', requirementId: 'RQ-101', author: '陈晨', time: '10:12', content: '建议先覆盖华东仓与华南仓，后续扩展到全部仓库。' },
    { id: 'C-203', requirementId: 'RQ-102', author: '李娜', time: '09:45', content: '异常类型需要支持人工维护，避免自动分派误判。' }
  ];

  const REQUIREMENT_HISTORY = [
    {
      id: 'H-301', requirementId: 'RQ-101', actor: '张明', time: '10:18', action: '更新需求',
      changes: [{ label: '优先级', before: 'P1', after: 'P0' }, { label: '验收标准', updated: true }]
    },
    {
      id: 'H-302', requirementId: 'RQ-101', actor: '陈晨', time: '09:40', action: '更新需求',
      changes: [{ label: '状态', before: '设计', after: '测试' }, { label: '责任人', before: '陈晨', after: '张明' }]
    },
    {
      id: 'H-303', requirementId: 'RQ-101', actor: '张明', time: '09:12', action: '创建需求',
      changes: [{ label: '初始状态', after: '分析' }, { label: '优先级', after: 'P1' }, { label: '关联应用', after: 'order-api、order-web' }]
    },
    {
      id: 'H-304', requirementId: 'RQ-102', actor: '陈晨', time: '10:05', action: '更新需求',
      changes: [{ label: '状态', before: '开发', after: '测试' }]
    },
    {
      id: 'H-305', requirementId: 'RQ-102', actor: '陈晨', time: '09:30', action: '创建需求',
      changes: [{ label: '初始状态', after: '分析' }, { label: '优先级', after: 'P1' }, { label: '关联应用', after: 'order-api' }]
    },
    {
      id: 'H-306', requirementId: 'RQ-107', actor: '王磊', time: '10:22', action: '更新需求',
      changes: [{ label: '状态', before: '分析', after: '设计' }, { label: '责任人', before: '张明', after: '王磊' }]
    },
    {
      id: 'H-307', requirementId: 'RQ-107', actor: '王磊', time: '09:50', action: '创建需求',
      changes: [{ label: '初始状态', after: '分析' }, { label: '关联应用', after: 'support-bot' }]
    },
    {
      id: 'H-308', requirementId: 'RQ-104', actor: '陈晨', time: '09:40', action: '更新需求',
      changes: [{ label: '状态', before: '分析', after: '设计' }, { label: '优先级', before: 'P1', after: 'P2' }]
    }
  ];

  const TASKS = [
    {
      id: 'T-901', title: '流水线修复 · order-worker 健康检查超时', agent: 'Coding', type: '流水线修复', projectId: 'p-order', requirementId: 'RQ-111', status: '运行中', progress: 58, started: '10:00', duration: '2m 18s', tokens: '8.6k', steps: 7, updated: '10:02', owner: '陈晨',
      summary: 'RUN-9912 验证阶段健康检查超时。已定位到 worker 启动时等待数据库迁移锁，准备补充重试与就绪探针配置。',
      pipelineRunId: 'RUN-9912', stageName: '验证', failureSignature: 'order-worker:RUN-9912:验证:health-timeout', attempt: 1, linkedMrId: null,
      tools: [{ name: '读取失败日志', status: '成功', meta: 'RUN-9912 · 验证' }, { name: '对比最近成功运行', status: '成功', meta: '发现启动顺序差异' }, { name: '沙箱复现', status: '运行中', meta: '模拟迁移锁等待' }],
      logs: '[10:00:02] pipeline failure received\n[10:00:04] read RUN-9912 logs\n[10:01:12] compare last successful deployment\n[10:02:08] reproduce startup lock wait', diff: null
    },
    {
      id: 'T-902', title: '流水线修复 · order-worker 错误率异常', agent: 'Coding', type: '流水线修复', projectId: 'p-order', requirementId: 'RQ-111', status: '待确认', progress: 100, started: '09:35', duration: '3m 42s', tokens: '11.2k', steps: 10, updated: '09:39', owner: '陈晨',
      summary: 'RUN-9932 观察窗口错误率超过阈值，prod 已先自动回滚。已生成修复 MR !132，Agent 未修改 prod 或直接推送 main。',
      previewHead: 'c9a4f02', previewApp: 'order-worker', previewTitle: 'Order Worker 运行健康',
      pipelineRunId: 'RUN-9932', stageName: '观察窗口', failureSignature: 'order-worker:RUN-9932:观察窗口:error-rate', attempt: 1, linkedMrId: '!132',
      tools: [{ name: '读取部署指标', status: '成功', meta: '错误率 6.8%' }, { name: '定位异常提交', status: '成功', meta: 'c9a4f02' }, { name: '创建修复 MR', status: '成功', meta: '!132 · 等待人工审批' }],
      logs: '[09:35:02] prod rollback confirmed\n[09:36:10] inspect worker error logs\n[09:38:22] create fix branch\n[09:39:02] open MR !132', diff: null
    },
    {
      id: 'T-201', title: '需求分析 · 订单履约超时预警', agent: '需求分析', type: '需求分析', projectId: 'p-order', requirementId: 'RQ-101', status: '待确认', progress: 100, started: '10:02', duration: '3m 12s', tokens: '12.4k', steps: 8, updated: '10:05',
      summary: '已识别 3 个履约节点、2 个外部依赖，建议拆分为 4 个子任务。',
      tools: [
        { name: '读取需求与附件', status: '成功', meta: '3 个附件' },
        { name: '检索历史项目', status: '成功', meta: '命中 6 条' },
        { name: '调用需求分析图', status: '成功', meta: '12.4k tokens' },
        { name: '写回分析结果', status: '成功', meta: 'RQ-101' }
      ],
      logs: '[10:02:11] task leased by agent-worker-2\n[10:02:13] load requirement RQ-101\n[10:02:18] retrieve 6 related docs\n[10:03:42] analysis graph completed\n[10:05:02] write back analysis_ready\n[10:05:03] waiting for human confirmation',
      diff: null
    },
    {
      id: 'T-202', title: '方案设计 · 异常单自动分派', agent: '方案设计', type: '方案设计', projectId: 'p-order', requirementId: 'RQ-102', status: '运行中', progress: 68, started: '10:12', duration: '6m 40s', tokens: '18.7k', steps: 14, updated: '10:19',
      summary: '正在生成接口变更与任务拆解，已读取 2 个相关仓库。',
      tools: [
        { name: '读取仓库上下文', status: '成功', meta: 'order-api' },
        { name: '查询能力目录', status: '成功', meta: '3 个能力' },
        { name: '生成方案草稿', status: '运行中', meta: '68%' }
      ],
      logs: '[10:12:04] task leased by agent-worker-1\n[10:12:09] load RQ-102 and RQ-101 analysis\n[10:13:21] read repo order-api\n[10:16:40] capability lookup done\n[10:19:02] generating solution draft...',
      diff: null
    },
    {
      id: 'T-203', title: '需求开发 · 订单状态机可视化', agent: 'Coding', type: '需求开发', projectId: 'p-order', requirementId: 'RQ-111', status: '待审批', progress: 100, started: '09:40', duration: '18m 06s', tokens: '42.1k', steps: 36, updated: '09:58',
      summary: '已完成 4 个文件修改，单测 24/24 通过，等待人工审批 MR。',
      previewHead: '7c2e1ab', previewApp: 'order-web', previewTitle: '订单状态机可视化',
      tools: [
        { name: '读取仓库', status: '成功', meta: 'order-web' },
        { name: '修改文件', status: '成功', meta: '4 个文件' },
        { name: '运行单测', status: '成功', meta: '24 passed' },
        { name: '创建 MR', status: '成功', meta: '!128' }
      ],
      logs: '[09:40:02] task leased by coding-worker-1\n[09:40:08] lease sandbox sb-9f2a\n[09:41:12] read 14 files from order-web\n[09:48:30] applied 4 file changes\n[09:55:20] run unit tests: 24 passed\n[09:58:04] opened MR !128\n[09:58:05] waiting for approval',
      diff: {
        files: 4, additions: 126, deletions: 38,
        lines: [
          { type: 'meta', text: 'diff --git a/src/order/state-machine.ts b/src/order/state-machine.ts' },
          { type: 'meta', text: '@@ -18,7 +18,9 @@ export class OrderStateMachine {' },
          { type: 'del', text: '  private transitions = {' },
          { type: 'add', text: '  private transitions = new Map<string, Transition[]>()' },
          { type: 'add', text: '  private visualizer?: StateVisualizer' },
          { type: 'meta', text: '@@ -42,6 +44,14 @@ export class OrderStateMachine {' },
          { type: 'add', text: '  attachVisualizer(visualizer: StateVisualizer) {' },
          { type: 'add', text: '    this.visualizer = visualizer' },
          { type: 'add', text: '    visualizer.render(this.snapshot())' },
          { type: 'add', text: '  }' },
          { type: 'meta', text: 'diff --git a/src/order/state-visualizer.tsx b/src/order/state-visualizer.tsx' },
          { type: 'add', text: 'export function StateVisualizer(props: Props) {' },
          { type: 'add', text: '  return <Graph nodes={props.nodes} edges={props.edges} />' },
          { type: 'add', text: '}' }
        ]
      }
    },
    {
      id: 'T-204', title: '测试生成 · 履约看板移动端', agent: '测试生成', type: '测试生成', projectId: 'p-order', requirementId: 'RQ-103', status: '成功', progress: 100, started: '09:20', duration: '2m 18s', tokens: '8.2k', steps: 9, updated: '09:22',
      summary: '生成 18 条用例，覆盖 6 个验收标准，沙箱执行全部通过。',
      tools: [
        { name: '读取验收标准', status: '成功', meta: '6 条' },
        { name: '生成测试用例', status: '成功', meta: '18 条' },
        { name: '沙箱执行', status: '成功', meta: '18 passed' }
      ],
      logs: '[09:20:01] task leased by agent-worker-3\n[09:20:06] load RQ-103 acceptance criteria\n[09:21:10] generated 18 test cases\n[09:22:01] sandbox run: 18 passed\n[09:22:02] report written to OSS',
      diff: null
    },
    {
      id: 'T-205', title: '运维诊断 · customer-portal 延迟升高', agent: '运维诊断', type: '运维诊断', projectId: 'p-customer', requirementId: null, status: '失败', progress: 100, started: '09:48', duration: '4m 02s', tokens: '6.9k', steps: 11, updated: '09:52',
      summary: '查询链路指标时权限不足，任务已失败。',
      tools: [
        { name: '查询 Prometheus', status: '失败', meta: '403 Forbidden' },
        { name: '查询 Loki', status: '未执行', meta: '—' },
        { name: '生成诊断结论', status: '未执行', meta: '—' }
      ],
      logs: '[09:48:02] task leased by agent-worker-2\n[09:48:10] query prometheus: customer-portal\n[09:48:11] ERROR 403 Forbidden: capability observability.query not granted\n[09:52:01] task failed after 11 steps',
      diff: null
    },
    {
      id: 'T-206', title: '需求分析 · 客服知识库检索', agent: '需求分析', type: '需求分析', projectId: 'p-support', requirementId: 'RQ-107', status: '排队中', progress: 0, started: '—', duration: '—', tokens: '0', steps: 0, updated: '10:22',
      summary: '等待 Agent worker 空闲。',
      tools: [],
      logs: '[10:22:01] task enqueued\n[10:22:01] waiting for available agent worker',
      diff: null
    },
    {
      id: 'T-207', title: '缺陷修复 · 订单导出超时', agent: 'Coding', type: '缺陷修复', projectId: 'p-order', requirementId: 'RQ-104', status: '运行中', progress: 42, started: '10:24', duration: '4m 12s', tokens: '21.6k', steps: 18, updated: '10:28',
      summary: '已定位导出任务未分片，正在改为按游标分批导出并补充超时重试。',
      tools: [
        { name: '检索导出链路', status: '成功', meta: '8 个文件' },
        { name: '读取任务配置', status: '成功', meta: 'export-worker' },
        { name: '运行单测', status: '运行中', meta: '12/18 passed' }
      ],
      logs: '[10:24:01] task leased by coding-worker-1\n[10:24:08] search export pipeline\n[10:25:16] read internal/export/worker.go\n[10:26:42] apply cursor batch patch\n[10:28:01] run unit tests: 12/18 passed',
      diff: null
    },
    {
      id: 'T-208', title: '需求开发 · 批量打印面单', agent: 'Coding', type: '需求开发', projectId: 'p-order', requirementId: 'RQ-116', status: '排队中', progress: 0, started: '—', duration: '—', tokens: '0', steps: 0, updated: '10:26',
      summary: '等待 Coding worker 与沙箱配额。',
      tools: [],
      logs: '[10:26:03] task enqueued\n[10:26:03] waiting for coding-worker',
      diff: null
    },
    {
      id: 'T-209', title: '缺陷修复 · 订单搜索慢查询', agent: 'Coding', type: '缺陷修复', projectId: 'p-order', requirementId: 'RQ-118', status: '失败', progress: 100, started: '09:30', duration: '7m 48s', tokens: '15.3k', steps: 22, updated: '09:38',
      summary: '索引变更未生效，SQL 仍走全表扫描，任务失败等待人工处理。',
      tools: [
        { name: '分析慢查询', status: '成功', meta: 'p95 1.8s' },
        { name: '生成索引变更', status: '成功', meta: '2 个迁移' },
        { name: '测试环境验证', status: '失败', meta: '仍为全表扫描' }
      ],
      logs: '[09:30:02] task leased by coding-worker-2\n[09:31:18] analyze slow query\n[09:34:02] generate index migration\n[09:37:40] test env validation failed\n[09:38:01] task failed after 22 steps',
      diff: null
    }
  ];

  const TASK_VIEWS = {
    'T-207': {
      files: [
        {
          path: 'internal/export/worker.go', status: 'M', additions: 38, deletions: 12,
          diff: [
            { type: 'meta', text: 'diff --git a/internal/export/worker.go b/internal/export/worker.go' },
            { type: 'meta', text: '@@ -86,9 +86,15 @@ func (w *Worker) Export(ctx context.Context, req ExportRequest) error {' },
            { type: 'del', text: '  orders, err := w.repo.ListByTimeRange(ctx, req.Start, req.End)' },
            { type: 'add', text: '  cursor := NewCursor(req.Start, 0)' },
            { type: 'add', text: '  for {' },
            { type: 'add', text: '    orders, next, err := w.repo.ListBatch(ctx, cursor, 500)' },
            { type: 'add', text: '    if err != nil { return fmt.Errorf("list batch: %w", err) }' },
            { type: 'add', text: '    if err := w.writeBatch(ctx, orders); err != nil { return err }' },
            { type: 'add', text: '    if next.Empty() { break }' },
            { type: 'add', text: '    cursor = next' },
            { type: 'add', text: '  }' }
          ]
        },
        {
          path: 'internal/export/cursor.go', status: 'A', additions: 64, deletions: 0,
          diff: [
            { type: 'meta', text: 'diff --git a/internal/export/cursor.go b/internal/export/cursor.go' },
            { type: 'meta', text: '@@ -0,0 +1,64 @@' },
            { type: 'add', text: 'package export' },
            { type: 'add', text: '' },
            { type: 'add', text: 'type Cursor struct { CreatedAt time.Time; ID int64 }' },
            { type: 'add', text: 'func (c Cursor) Empty() bool { return c.ID == 0 }' },
            { type: 'add', text: 'func NewCursor(at time.Time, id int64) Cursor { return Cursor{at, id} }' }
          ]
        },
        {
          path: 'internal/export/worker_test.go', status: 'M', additions: 26, deletions: 4,
          diff: [
            { type: 'meta', text: 'diff --git a/internal/export/worker_test.go b/internal/export/worker_test.go' },
            { type: 'meta', text: '@@ -120,4 +120,26 @@' },
            { type: 'add', text: 'func TestExportCursorBatches(t *testing.T) {' },
            { type: 'add', text: '  // 1200 rows in 3 batches, no duplicates' },
            { type: 'add', text: '}' }
          ]
        }
      ],
      events: [
        { type: 'system', time: '10:24:01', content: '任务启动 · 缺陷修复 · order-api' },
        { type: 'plan', time: '10:24:04', title: '执行计划', items: [
          { text: '定位导出超时根因', done: true, active: false },
          { text: '实现游标分批导出', done: false, active: true },
          { text: '补充超时重试与监控', done: false, active: false },
          { text: '运行单测与冒烟验证', done: false, active: false }
        ] },
        { type: 'thinking', time: '10:24:08', duration: '8s', content: '导出接口一次性加载全部订单，10 万行时内存和查询时间都会超限。需要改为按游标分批读取，并在批次之间做超时保护。' },
        { type: 'tool', time: '10:24:18', name: 'search_code', args: 'pattern="ExportOrders" path="internal/export"', status: '成功', duration: '1.2s', result: '命中 8 个文件；入口在 internal/export/worker.go。' },
        { type: 'tool', time: '10:24:36', name: 'read_file', args: 'internal/export/worker.go', status: '成功', duration: '0.4s', result: '读取 326 行；发现 ListByTimeRange 全量查询，无分页。' },
        { type: 'thinking', time: '10:25:02', duration: '12s', content: '采用 created_at + id 的复合游标，避免同一时间戳下的重复或漏导；批次大小 500，最大并发 2。' },
        { type: 'file', time: '10:26:42', path: 'internal/export/worker.go', additions: 38, deletions: 12 },
        { type: 'file', time: '10:26:50', path: 'internal/export/cursor.go', additions: 64, deletions: 0 },
        { type: 'tool', time: '10:27:12', name: 'apply_patch', args: 'internal/export/worker.go, cursor.go', status: '成功', duration: '0.8s', result: '2 个文件已更新。' },
        { type: 'tool', time: '10:28:01', name: 'run_tests', args: 'go test ./internal/export/...', status: '运行中', duration: '—', result: '12/18 passed，测试仍在运行…' }
      ]
    },
    'T-203': {
      files: [
        {
          path: 'src/order/state-machine.ts', status: 'M', additions: 28, deletions: 9,
          diff: [
            { type: 'meta', text: 'diff --git a/src/order/state-machine.ts b/src/order/state-machine.ts' },
            { type: 'meta', text: '@@ -18,7 +18,9 @@ export class OrderStateMachine {' },
            { type: 'del', text: '  private transitions = {' },
            { type: 'add', text: '  private transitions = new Map<string, Transition[]>()' },
            { type: 'add', text: '  private visualizer?: StateVisualizer' },
            { type: 'meta', text: '@@ -42,6 +44,14 @@ export class OrderStateMachine {' },
            { type: 'add', text: '  attachVisualizer(visualizer: StateVisualizer) {' },
            { type: 'add', text: '    this.visualizer = visualizer' },
            { type: 'add', text: '    visualizer.render(this.snapshot())' },
            { type: 'add', text: '  }' }
          ]
        },
        {
          path: 'src/order/state-visualizer.tsx', status: 'A', additions: 52, deletions: 0,
          diff: [
            { type: 'meta', text: 'diff --git a/src/order/state-visualizer.tsx b/src/order/state-visualizer.tsx' },
            { type: 'add', text: 'export function StateVisualizer(props: Props) {' },
            { type: 'add', text: '  return <Graph nodes={props.nodes} edges={props.edges} />' },
            { type: 'add', text: '}' }
          ]
        },
        {
          path: 'src/order/__tests__/state-machine.test.ts', status: 'M', additions: 46, deletions: 12,
          diff: [
            { type: 'meta', text: 'diff --git a/src/order/__tests__/state-machine.test.ts b/src/order/__tests__/state-machine.test.ts' },
            { type: 'add', text: 'it("renders the state graph", async () => {' },
            { type: 'add', text: '  render(<StateVisualizer nodes={nodes} edges={edges} />)' },
            { type: 'add', text: '})' }
          ]
        },
        {
          path: 'src/order/types.ts', status: 'M', additions: 8, deletions: 4,
          diff: [
            { type: 'meta', text: 'diff --git a/src/order/types.ts b/src/order/types.ts' },
            { type: 'add', text: 'export type StateGraph = { nodes: StateNode[]; edges: StateEdge[] }' }
          ]
        }
      ],
      events: [
        { type: 'system', time: '09:40:02', content: '任务启动 · 需求开发 · order-web' },
        { type: 'thinking', time: '09:40:10', duration: '14s', content: '先读取状态机实现与现有页面结构，确认可视化组件应挂载在订单详情的状态区，避免改动订单查询接口。' },
        { type: 'tool', time: '09:41:12', name: 'read_repo', args: 'repository="order-web" branch="main"', status: '成功', duration: '3.4s', result: '读取 14 个文件，定位 order/state-machine.ts 与订单详情页。' },
        { type: 'tool', time: '09:48:30', name: 'apply_patch', args: '4 files changed', status: '成功', duration: '1.1s', result: '已完成 4 个文件修改，新增状态图组件与关联类型。' },
        { type: 'file', time: '09:48:31', path: 'src/order/state-machine.ts', additions: 28, deletions: 9 },
        { type: 'file', time: '09:48:32', path: 'src/order/state-visualizer.tsx', additions: 52, deletions: 0 },
        { type: 'file', time: '09:48:33', path: 'src/order/__tests__/state-machine.test.ts', additions: 46, deletions: 12 },
        { type: 'tool', time: '09:55:20', name: 'run_tests', args: 'pnpm test state-machine', status: '成功', duration: '42s', result: '24 passed，0 failed。' },
        { type: 'tool', time: '09:58:04', name: 'create_mr', args: 'target="main"', status: '成功', duration: '0.6s', result: '已创建 MR !128，等待人工审批。' },
        { type: 'message', role: 'assistant', time: '09:58:05', content: '已完成订单状态机可视化改造：新增可交互状态图、异常流转高亮，并补充 24 条单测。MR !128 等待审批。' },
        { type: 'system', time: '09:58:06', content: '任务进入待审批状态，等待人工确认。' }
      ]
    },
    'T-209': {
      files: [
        {
          path: 'migrations/20261029_add_order_search_index.sql', status: 'A', additions: 18, deletions: 0,
          diff: [
            { type: 'meta', text: 'diff --git a/migrations/20261029_add_order_search_index.sql b/migrations/20261029_add_order_search_index.sql' },
            { type: 'add', text: 'CREATE INDEX CONCURRENTLY idx_orders_search' },
            { type: 'add', text: 'ON orders (status, created_at DESC, id DESC);' }
          ]
        }
      ],
      events: [
        { type: 'system', time: '09:30:02', content: '任务启动 · 缺陷修复 · order-api' },
        { type: 'thinking', time: '09:31:04', duration: '9s', content: '慢查询集中在订单列表的组合过滤与排序，需要确认现有索引是否覆盖 (status, created_at, id) 顺序。' },
        { type: 'tool', time: '09:31:18', name: 'analyze_slow_query', args: 'p95 > 1s window=30m', status: '成功', duration: '2.8s', result: 'p95 1.8s；EXPLAIN 显示 orders 全表扫描。' },
        { type: 'file', time: '09:34:02', path: 'migrations/20261029_add_order_search_index.sql', additions: 18, deletions: 0 },
        { type: 'tool', time: '09:37:40', name: 'test_env_validation', args: 'EXPLAIN ANALYZE', status: '失败', duration: '1.6s', result: '迁移在测试库未生效，执行计划仍为 Seq Scan。' },
        { type: 'message', role: 'assistant', time: '09:38:00', content: '索引迁移已生成，但测试环境未生效，任务失败。建议检查迁移执行权限与 CONCURRENTLY 事务限制后重试。' },
        { type: 'system', time: '09:38:01', content: '任务失败，等待人工处理或重试。' }
      ]
    }
  };

  const APPS = [
    {
      id: 'order-api', name: 'order-api', projectId: 'p-order', repo: 'platform/order-api',
      envs: {
        prod: { version: 'v2.4.0', status: '健康', pods: '3/3', cpu: 38, mem: 62, lastDeploy: '2026-10-23 18:40', digest: 'sha256:8f3a9c2e7b41', url: 'https://order-api.order.apps.ai-devops.local', namespace: 'app-order-prod' },
        test: { version: 'v2.4.0-rc3', status: '健康', pods: '2/2', cpu: 26, mem: 48, lastDeploy: '2026-10-24 10:08', digest: 'sha256:3c1d7f9a2b08', url: 'https://order-api.order.test.apps.ai-devops.local', namespace: 'app-order-test' }
      }
    },
    {
      id: 'order-web', name: 'order-web', projectId: 'p-order', repo: 'platform/order-web',
      envs: {
        prod: { version: 'v2.4.0', status: '健康', pods: '2/2', cpu: 22, mem: 41, lastDeploy: '2026-10-24 10:14', digest: 'sha256:2c9d71be0a55', url: 'https://order-web.order.apps.ai-devops.local', namespace: 'app-order-prod' },
        test: { version: 'v2.4.0-rc3', status: '健康', pods: '2/2', cpu: 18, mem: 36, lastDeploy: '2026-10-24 09:16', digest: 'sha256:7a2e5c9d1f30', url: 'https://order-web.order.test.apps.ai-devops.local', namespace: 'app-order-test' }
      }
    },
    {
      id: 'order-worker', name: 'order-worker', projectId: 'p-order', repo: 'platform/order-worker',
      envs: {
        prod: { version: 'v2.3.9', status: '健康', pods: '2/2', cpu: 44, mem: 58, lastDeploy: '2026-10-18 16:20', digest: 'sha256:5b8f0a2c7d19', url: 'https://order-worker.order.apps.ai-devops.local', namespace: 'app-order-prod' },
        test: { version: 'v2.4.0-rc2', status: '健康', pods: '1/1', cpu: 31, mem: 44, lastDeploy: '2026-10-24 10:00', digest: 'sha256:b4e2d7c0a918', url: 'https://order-worker.order.test.apps.ai-devops.local', namespace: 'app-order-test' }
      }
    },
    {
      id: 'order-admin', name: 'order-admin', projectId: 'p-order', repo: 'platform/order-admin',
      envs: {
        prod: { version: 'v2.3.5', status: '健康', pods: '2/2', cpu: 17, mem: 33, lastDeploy: '2026-10-12 11:05', digest: 'sha256:9e1c4b7a2f60', url: 'https://order-admin.order.apps.ai-devops.local', namespace: 'app-order-prod' },
        test: { version: 'v2.4.0-rc1', status: '健康', pods: '1/1', cpu: 12, mem: 29, lastDeploy: '2026-10-23 18:40', digest: 'sha256:1f7a3d9c5b22', url: 'https://order-admin.order.test.apps.ai-devops.local', namespace: 'app-order-test' }
      }
    },
    {
      id: 'customer-portal', name: 'customer-portal', projectId: 'p-customer', repo: 'platform/customer-portal',
      envs: {
        prod: { version: 'v2.3.1', status: '降级', pods: '2/3', cpu: 71, mem: 78, lastDeploy: '2026-10-23 18:40', digest: 'sha256:71be2c9d4f08', url: 'https://customer-portal.crm.apps.ai-devops.local', namespace: 'app-crm-prod' },
        test: { version: 'v2.3.2-rc1', status: '健康', pods: '1/1', cpu: 24, mem: 39, lastDeploy: '2026-10-23 17:10', digest: 'sha256:0d8e2a5f7c31', url: 'https://customer-portal.crm.test.apps.ai-devops.local', namespace: 'app-crm-test' }
      }
    },
    {
      id: 'support-bot', name: 'support-bot', projectId: 'p-support', repo: 'platform/support-bot',
      envs: {
        test: { version: 'v0.9.0', status: '健康', pods: '1/1', cpu: 18, mem: 35, lastDeploy: '2026-10-24 09:30', digest: 'sha256:9d02a1f3c9e6', url: 'https://support-bot.support.test.apps.ai-devops.local', namespace: 'app-support-test' }
      }
    }
  ];

  const APPLICATIONS = [
    { id: 'app-order', projectId: 'p-order', name: '订单交付', description: '订单履约业务的服务集合', serviceIds: ['order-web', 'order-api', 'order-worker', 'order-admin'] },
    { id: 'app-crm', projectId: 'p-customer', name: '客户门户', description: '客户分层与门户服务', serviceIds: ['customer-portal'] },
    { id: 'app-support', projectId: 'p-support', name: '智能客服', description: '知识库与问答服务', serviceIds: ['support-bot'] }
  ];

  const SERVICE_META = {
    'order-web': { repository: 'platform/order-web', owner: '张明', stack: 'Vue 3 · TypeScript', changedSinceProd: true, testVerifiedDigest: null, candidateVersion: 'v2.4.0-rc3', autoRepair: true },
    'order-api': { repository: 'platform/order-api', owner: '张明', stack: 'Go · PostgreSQL', changedSinceProd: true, testVerifiedDigest: 'sha256:3c1d7f9a2b08', candidateVersion: 'v2.4.0-rc3', autoRepair: true },
    'order-worker': { repository: 'platform/order-worker', owner: '陈晨', stack: 'Go · Worker', changedSinceProd: true, testVerifiedDigest: null, candidateVersion: 'v2.4.0-rc2', autoRepair: true },
    'order-admin': { repository: 'platform/order-admin', owner: '张明', stack: 'React · TypeScript', changedSinceProd: false, testVerifiedDigest: 'sha256:1f7a3d9c5b22', candidateVersion: null, autoRepair: true },
    'customer-portal': { repository: 'platform/customer-portal', owner: '李娜', stack: 'Vue 3 · Node.js', changedSinceProd: true, testVerifiedDigest: 'sha256:0d8e2a5f7c31', candidateVersion: 'v2.3.2-rc1', autoRepair: true },
    'support-bot': { repository: 'platform/support-bot', owner: '王磊', stack: 'Python · FastAPI', changedSinceProd: true, testVerifiedDigest: null, candidateVersion: 'v0.9.0', autoRepair: true }
  };

  const PROJECT_APPROVERS = {
    'p-order': ['u-1'],
    'p-customer': ['u-2'],
    'p-support': ['u-3']
  };

  const PIPELINE_TYPE_LABEL = { mr: 'MR 流水线', test: 'Test 流水线', prod: 'Prod 流水线' };
  const PIPELINE_STAGE_NAMES = {
    mr: ['准备', '代码检查', '构建与测试', '安全扫描', '报告'],
    test: ['准备', '构建镜像', '镜像扫描', '推送 Harbor', '等待部署', '迁移', '部署 test', '验证', '登记'],
    prod: ['预检', '等待审批', '迁移', '部署 prod', '验证', '观察窗口', '完成']
  };

  function pipelineSeedStages(type, overrides = {}) {
    return PIPELINE_STAGE_NAMES[type].map((name, index) => {
      const status = overrides[name] || '成功';
      const duration = status === '成功' ? `${8 + index * 4}s` : status === '运行中' ? `${Math.max(5, index * 7 + 5)}s` : '—';
      return { name, status, duration };
    });
  }

  function makePipelineRun(run) {
    const time = run.time || '10:30';
    return {
      projectId: 'p-order', branch: 'main', status: '成功', triggerType: '合并 main', triggeredBy: '张明',
      time, duration: '3m 18s', artifactDigest: null, releaseId: null, approval: null,
      failureSummary: null, failureSignature: null, agentTaskId: null, candidateVersion: null,
      previousDigest: null, previousVersion: null, mrId: null,
      stages: pipelineSeedStages(run.type),
      ...run,
      events: run.events || [
        { time, type: '运行', text: `${PIPELINE_TYPE_LABEL[run.type]}已创建 · ${run.triggerType || '合并 main'}` },
        { time, type: '状态', text: `当前状态：${run.status}` }
      ],
      logs: run.logs || `[${time}] ${run.id} ${PIPELINE_TYPE_LABEL[run.type]}\n[${time}] ${run.branch} · ${run.commit}\n[${time}] 当前状态：${run.status}`
    };
  }

  const PIPELINES = [
    makePipelineRun({
      id: 'RUN-9902', serviceId: 'order-web', type: 'mr', branch: 'feat/mobile-dashboard', commit: 'b7d2e11', status: '运行中', triggerType: 'MR 提交', mrId: '!127', time: '10:28', duration: '1m 42s', candidateVersion: 'v2.4.0-rc3',
      stages: pipelineSeedStages('mr', { '代码检查': '成功', '构建与测试': '运行中', '安全扫描': '等待中', '报告': '等待中' }),
      events: [{ time: '10:28', type: '触发', text: 'MR !127 提交更新，自动触发检查。' }, { time: '10:29', type: '阶段', text: '代码检查通过，正在运行单元与集成测试。' }]
    }),
    makePipelineRun({
      id: 'RUN-9911', serviceId: 'order-web', type: 'test', commit: 'b7d2e11', status: '等待部署', artifactDigest: 'sha256:b7d2e11c903f', candidateVersion: 'v2.4.0-rc3', time: '10:16', duration: '2m 46s',
      stages: pipelineSeedStages('test', { '等待部署': '等待中', '迁移': '等待中', '部署 test': '等待中', '验证': '等待中', '登记': '等待中' }),
      events: [{ time: '10:16', type: '触发', text: 'MR 合入集成分支 main，自动构建候选版本。' }, { time: '10:19', type: '制品', text: '镜像已推送到 Harbor，等待 Maintainer 或 Owner 手动部署。' }]
    }),
    makePipelineRun({
      id: 'RUN-9910', serviceId: 'order-api', type: 'test', commit: 'a1f3c9e', artifactDigest: 'sha256:3c1d7f9a2b08', candidateVersion: 'v2.4.0-rc3', time: '10:02', duration: '4m 12s', testVerification: { status: '有效', verifiedAt: '2026-10-24 10:08', expiresAt: '2026-10-31 10:08', smoke: '通过', e2e: '通过' },
      events: [{ time: '10:02', type: '触发', text: 'MR !128 合并后自动构建。' }, { time: '10:05', type: '部署', text: '张明手动部署 test，滚动更新完成。' }, { time: '10:06', type: '验证', text: '冒烟与 E2E 全部通过，候选 digest 已登记。' }]
    }),
    makePipelineRun({
      id: 'RUN-9901', serviceId: 'order-api', type: 'mr', branch: 'feat/order-timeout', commit: 'a1f3c9e', triggerType: 'MR 提交', mrId: '!128', time: '09:48', duration: '3m 26s',
      events: [{ time: '09:48', type: '触发', text: 'MR !128 创建，开始代码检查与测试。' }, { time: '09:50', type: '检查', text: '构建、单元/集成测试、安全扫描全部通过。' }, { time: '09:51', type: '完成', text: 'MR 检查通过，等待人工审核合入集成分支。' }]
    }),
    makePipelineRun({
      id: 'RUN-9931', serviceId: 'order-api', type: 'prod', commit: 'a1f3c9e', status: '等待审批', triggerType: '人工发起', releaseId: 'REL-101', artifactDigest: 'sha256:3c1d7f9a2b08', candidateVersion: 'v2.4.0-rc3', previousDigest: 'sha256:8f3a9c2e7b41', previousVersion: 'v2.4.0', time: '10:20', duration: '—',
      stages: pipelineSeedStages('prod', { '等待审批': '等待中', '迁移': '等待中', '部署 prod': '等待中', '验证': '等待中', '观察窗口': '等待中', '完成': '等待中' }),
      approval: { status: '待审批', requiredRole: '生产审批人', initiator: '张明', approver: null, requestedAt: '2026-10-24 10:20', expiresAt: '2026-10-24 12:20' },
      events: [{ time: '10:20', type: '发起', text: '张明关联 REL-101 发起 prod 晋升。' }, { time: '10:20', type: '预检', text: '发布窗口、test 验证与 Harbor digest 校验通过。' }, { time: '10:20', type: '审批', text: '等待生产审批人审批；发起人具备角色时可自审。' }]
    }),
    makePipelineRun({
      id: 'RUN-9912', serviceId: 'order-worker', type: 'test', branch: 'main', commit: 'c9a4f02', status: '失败', artifactDigest: 'sha256:b4e2d7c0a918', candidateVersion: 'v2.4.0-rc2', time: '09:56', duration: '4m 08s', agentTaskId: 'T-901', failureSummary: '部署后 /healthz 在 30 秒内未就绪，已回滚 test 上一版本。', failureSignature: 'order-worker:RUN-9912:验证:health-timeout',
      stages: pipelineSeedStages('test', { '验证': '失败', '登记': '已跳过' }),
      events: [{ time: '09:56', type: '触发', text: '合并 main 后自动构建并部署 test。' }, { time: '10:00', type: '失败', text: '健康检查超时，test 自动回滚。' }, { time: '10:00', type: 'Agent', text: '已自动创建 T-901 流水线修复任务。' }]
    }),
    makePipelineRun({
      id: 'RUN-9932', serviceId: 'order-worker', type: 'prod', commit: 'c9a4f02', status: '已回滚', triggerType: '人工发起', releaseId: 'REL-101', artifactDigest: 'sha256:b4e2d7c0a918', candidateVersion: 'v2.4.0-rc2', previousDigest: 'sha256:5b8f0a2c7d19', previousVersion: 'v2.3.9', time: '09:32', duration: '5m 12s', agentTaskId: 'T-902', failureSummary: '滚动更新后错误率超过阈值，已自动回滚到 sha256:5b8f0a2c7d19。', failureSignature: 'order-worker:RUN-9932:观察窗口:error-rate',
      stages: pipelineSeedStages('prod', { '观察窗口': '失败', '完成': '已跳过' }),
      approval: { status: '已批准', requiredRole: '生产审批人', initiator: '陈晨', approver: '张明', requestedAt: '2026-10-24 09:30', expiresAt: '2026-10-24 11:30' },
      events: [{ time: '09:32', type: '审批', text: '张明以生产审批人角色批准本次 digest。' }, { time: '09:35', type: '回滚', text: '观察窗口错误率超过阈值，自动回滚上一 prod digest。' }, { time: '09:35', type: 'Agent', text: '已自动创建 T-902，Agent 只生成修复 MR，不操作 prod。' }]
    }),
    makePipelineRun({
      id: 'RUN-9913', serviceId: 'order-admin', type: 'test', commit: 'f8a2c11', artifactDigest: 'sha256:1f7a3d9c5b22', time: '09:12', duration: '3m 36s', testVerification: { status: '有效', verifiedAt: '2026-10-23 18:40', expiresAt: '2026-10-30 18:40', smoke: '通过', e2e: '通过' },
      events: [{ time: '09:12', type: '验证', text: '历史候选已验证；自上次 prod 后无代码变更，本次无需发布。' }]
    }),
    makePipelineRun({
      id: 'RUN-9921', projectId: 'p-customer', serviceId: 'customer-portal', type: 'test', commit: 'd2e8a77', artifactDigest: 'sha256:0d8e2a5f7c31', candidateVersion: 'v2.3.2-rc1', triggeredBy: '李娜', time: '09:18', duration: '5m 44s', testVerification: { status: '有效', verifiedAt: '2026-10-23 17:10', expiresAt: '2026-10-30 17:10', smoke: '通过', e2e: '通过' }
    }),
    makePipelineRun({
      id: 'RUN-9922', projectId: 'p-support', serviceId: 'support-bot', type: 'mr', branch: 'feat/kb-search', commit: 'e5f1b90', triggerType: 'MR 提交', triggeredBy: '王磊', time: '09:30', duration: '3m 51s', mrId: '!115'
    })
  ];
  const CAPABILITIES = [
    {
      id: 'CAP-001', name: '项目查询', tool: 'project.query', method: 'GET', path: '/v1/projects/{id}', owner: 'ReqMgmt', risk: '低', rest: true, mcp: true, calls: '12.4k', p95: '42ms', version: 'v1.3',
      description: '按项目 ID 查询项目、成员与当前迭代。', scopes: ['project:read'], rateLimit: '600/min',
      example: { id: 'p-order' },
      response: { ok: true, project: { id: 'p-order', name: '订单中心', owner: '张明' }, iteration: { id: 'it-24', version: 'v2.4' } },
      schema: {
        type: 'object', required: ['id'], properties: {
          id: { type: 'string', description: '项目 ID' }
        }
      }
    },
    {
      id: 'CAP-002', name: '需求创建', tool: 'requirement.create', method: 'POST', path: '/v1/requirements', owner: 'ReqMgmt', risk: '中', rest: true, mcp: true, calls: '3.1k', p95: '86ms', version: 'v1.5',
      description: '在指定项目下创建需求，写入验收标准并关联迭代。', scopes: ['requirement:write'], rateLimit: '120/min',
      example: { project_id: 'p-order', title: '订单履约超时预警', priority: 'P1', acceptance: '超时 5 分钟内告警' },
      response: { ok: true, requirement: { id: 'RQ-120', status: 'draft', project_id: 'p-order' } },
      schema: {
        type: 'object', required: ['project_id', 'title', 'priority'], properties: {
          project_id: { type: 'string' },
          title: { type: 'string', maxLength: 120 },
          priority: { type: 'string', enum: ['P0', 'P1', 'P2', 'P3'] },
          acceptance: { type: 'string' }
        }
      }
    },
    {
      id: 'CAP-003', name: '流水线触发', tool: 'pipeline.run', method: 'POST', path: '/v1/pipelines/{id}/runs', owner: 'CICD', risk: '高', rest: true, mcp: false, calls: '890', p95: '120ms', version: 'v1.2',
      description: '触发指定应用的构建与 test 部署流水线。', scopes: ['pipeline:write'], rateLimit: '30/min',
      example: { pipeline_id: 'order-api', branch: 'main' },
      response: { ok: true, run_id: 'RUN-8831', status: 'QUEUED' },
      schema: {
        type: 'object', required: ['pipeline_id', 'branch'], properties: {
          pipeline_id: { type: 'string' },
          branch: { type: 'string' }
        }
      }
    },
    {
      id: 'CAP-004', name: '发布晋升', tool: 'release.promote', method: 'POST', path: '/v1/releases/{id}/promote', owner: 'CICD', risk: '高', rest: true, mcp: false, calls: '210', p95: '150ms', version: 'v1.1',
      description: '按审批后的 release 计划晋升到 prod；仅人工发起。', scopes: ['release:promote'], rateLimit: '10/min',
      example: { release_id: 'rel-24', approver: '李娜' },
      response: { ok: true, release_id: 'rel-24', status: 'APPROVED' },
      schema: {
        type: 'object', required: ['release_id', 'approver'], properties: {
          release_id: { type: 'string' },
          approver: { type: 'string' }
        }
      }
    },
    {
      id: 'CAP-005', name: '观测查询', tool: 'observability.query', method: 'POST', path: '/v1/observability/query', owner: 'Observability', risk: '低', rest: true, mcp: true, calls: '8.7k', p95: '60ms', version: 'v1.4',
      description: '查询指标、日志与链路，用于 Agent 运维诊断。', scopes: ['observability:read'], rateLimit: '300/min',
      example: { project_id: 'p-order', query: 'order-api p95', range: '1h' },
      response: { ok: true, series: [{ metric: 'http_request_p95', value: 528, unit: 'ms' }] },
      schema: {
        type: 'object', required: ['project_id', 'query', 'range'], properties: {
          project_id: { type: 'string' },
          query: { type: 'string' },
          range: { type: 'string', enum: ['1h', '24h', '7d'] }
        }
      }
    },
    {
      id: 'CAP-006', name: 'MR 创建', tool: 'git.mr.create', method: 'POST', path: '/v1/repos/{id}/mrs', owner: 'DocRepo', risk: '中', rest: true, mcp: true, calls: '1.2k', p95: '95ms', version: 'v1.2',
      description: '在指定仓库创建合并请求，绑定需求与 Agent 任务。', scopes: ['repo:write'], rateLimit: '60/min',
      example: { repo_id: 'order-api', title: 'feat: timeout alert', source: 'feat/order-timeout', target: 'main' },
      response: { ok: true, mr: { id: '!129', status: 'open' } },
      schema: {
        type: 'object', required: ['repo_id', 'title', 'source', 'target'], properties: {
          repo_id: { type: 'string' }, title: { type: 'string' }, source: { type: 'string' }, target: { type: 'string' }
        }
      }
    },
    {
      id: 'CAP-007', name: '迭代查询', tool: 'iteration.query', method: 'GET', path: '/v1/iterations/{id}', owner: 'ReqMgmt', risk: '低', rest: true, mcp: true, calls: '2.4k', p95: '38ms', version: 'v1.1',
      description: '查询迭代、需求范围、就绪度与发布状态。', scopes: ['iteration:read'], rateLimit: '600/min',
      example: { id: 'it-24' },
      response: { ok: true, iteration: { id: 'it-24', version: 'v2.4', ready: 6, deferred: 2 } },
      schema: {
        type: 'object', required: ['id'], properties: { id: { type: 'string' } }
      }
    }
  ];

  const ALERTS = [
    { id: 'A-01', severity: '严重', title: 'order-api p95 延迟超过 500ms', source: 'Prometheus', time: '10:18', status: '未处理', projectId: 'p-order', desc: 'order-api p95 已持续 10 分钟高于 500ms，当前 528ms，错误率 1.6%。', runbook: ['确认入口 QPS 与错误率', '查看 order-api 下游依赖与数据库连接池', '检查最近一次发布是否引入慢查询', '必要时回滚到上一 digest'] },
    { id: 'A-02', severity: '警告', title: 'customer-portal Pod 重启 3 次', source: 'kube-state-metrics', time: '10:12', status: '未处理', projectId: 'p-customer', desc: 'customer-portal prod 命名空间 1 个 Pod 处于 CrashLoopBackOff，已重启 3 次。', runbook: ['查看 Pod 事件与上一次退出码', '检查启动探针与配置项', '对比最近一次部署的镜像 digest', '必要时回滚'] },
    { id: 'A-03', severity: '警告', title: 'LLM Gateway 错误率 6.2%', source: 'LangFuse', time: '09:58', status: '处理中', projectId: 'p-order', desc: 'DeepSeek 上游 5xx 升高，LLM Gateway 已触发重试与降级。', runbook: ['确认上游状态', '检查重试预算与队列 backlog', '必要时切换备用模型', '通知受影响项目'] },
    { id: 'A-04', severity: '提示', title: 'Gitea 磁盘使用率 78%', source: 'node-exporter', time: '09:30', status: '已处理', projectId: 'p-order', desc: 'Gitea 数据盘使用率 78%，已清理过期 LFS 对象，当前 71%。', runbook: ['检查仓库与 LFS 增长', '清理过期对象', '评估扩容'] }
  ];

  const USERS = [
    { id: 'u-1', name: '张明', username: 'zhangming', role: '项目 Owner', projects: ['订单中心'], mfa: '已启用', status: '活跃', lastLogin: '10:21', color: '#175cd3', email: 'zhangming@example.com' },
    { id: 'u-2', name: '李娜', username: 'lina', role: '项目 Owner', projects: ['订单中心', '客户运营'], mfa: '已启用', status: '活跃', lastLogin: '09:48', color: '#0e9384', email: 'lina@example.com' },
    { id: 'u-3', name: '王磊', username: 'wanglei', role: '项目 Maintainer', projects: ['智能客服'], mfa: '已启用', status: '活跃', lastLogin: '10:05', color: '#0e7090', email: 'wanglei@example.com' },
    { id: 'u-4', name: '陈晨', username: 'chenchen', role: 'Developer', projects: ['订单中心'], mfa: '未启用', status: '活跃', lastLogin: '09:32', color: '#3e4784', email: 'chenchen@example.com' },
    { id: 'u-5', name: '赵敏', username: 'zhaomin', role: '审计员', projects: ['全部项目'], mfa: '已启用', status: '活跃', lastLogin: '08:55', color: '#067647', email: 'zhaomin@example.com' },
    { id: 'u-6', name: '刘洋', username: 'liuyang', role: '平台管理员', projects: ['平台'], mfa: '已启用', status: '活跃', lastLogin: '10:10', color: '#b54708', email: 'liuyang@example.com' },
    { id: 'u-7', name: '孙悦', username: 'sunyue', role: 'Developer', projects: ['订单中心'], mfa: '已启用', status: '活跃', lastLogin: '09:20', color: '#c01048', email: 'sunyue@example.com' },
    { id: 'u-8', name: '周航', username: 'zhouhang', role: 'Developer', projects: ['订单中心'], mfa: '未启用', status: '活跃', lastLogin: '09:05', color: '#4e5ba6', email: 'zhouhang@example.com' },
    { id: 'u-9', name: '吴桐', username: 'wutong', role: '项目 Maintainer', projects: ['订单中心'], mfa: '已启用', status: '活跃', lastLogin: '08:42', color: '#107569', email: 'wutong@example.com' },
    { id: 'u-10', name: '郑洁', username: 'zhengjie', role: 'Developer', projects: ['订单中心'], mfa: '已启用', status: '活跃', lastLogin: '09:10', color: '#b42318', email: 'zhengjie@example.com' }
  ];
  const CURRENT_USER = '张明';

  const AUDIT = [
    { id: 'AUD-1021', time: '10:21', actor: '张明', action: '审批发布', resource: 'rel-24', result: '成功', ip: '10.0.8.21', trace: 'tr-8f3a2c', detail: { before: { status: 'PENDING_APPROVAL' }, after: { status: 'APPROVED' } } },
    { id: 'AUD-1020', time: '10:18', actor: '系统', action: '告警触发', resource: 'A-01 order-api p95', result: '成功', ip: '—', trace: 'tr-71be4d', detail: { before: null, after: { severity: '严重', value: '528ms' } } },
    { id: 'AUD-1018', time: '10:08', actor: '系统', action: '部署应用', resource: 'order-api prod', result: '成功', ip: '—', trace: 'tr-5c2d8e', detail: { before: { digest: 'sha256:3c1d...' }, after: { digest: 'sha256:8f3a...' } } },
    { id: 'AUD-1015', time: '09:55', actor: '李娜', action: '关闭能力 MCP', resource: 'cap:pipeline.run', result: '成功', ip: '10.0.8.34', trace: 'tr-2a9f1c', detail: { before: { mcp: true }, after: { mcp: false } } },
    { id: 'AUD-1012', time: '09:40', actor: '王磊', action: '创建迭代', resource: 'it-25 v2.5', result: '成功', ip: '10.0.8.42', trace: 'tr-9d02a1', detail: { before: null, after: { iteration: 'v2.5', project: '智能客服' } } },
    { id: 'AUD-1009', time: '09:12', actor: '刘洋', action: '修改功能开关', resource: 'release.require_two_approvers', result: '成功', ip: '10.0.8.10', trace: 'tr-6f7b3a', detail: { before: { enabled: false }, after: { enabled: true } } },
    { id: 'AUD-1004', time: '08:50', actor: '赵敏', action: '导出审计日志', resource: 'audit/2026-10-24', result: '成功', ip: '10.0.8.55', trace: 'tr-3e8c4b', detail: { before: null, after: { rows: 128, format: 'CSV' } } }
  ];

  const FLAGS = [
    { id: 'flag-1', name: 'Agent 自动部署 test', key: 'agent.auto_test_deploy', desc: 'Coding Agent 通过测试后可自动部署到 test；prod 仍需人工审批。', enabled: true, owner: '平台运维', updated: '2026-10-20' },
    { id: 'flag-2', name: '能力 MCP 总开关', key: 'capability.mcp_enabled', desc: '关闭后所有 MCP 工具不可用，REST 不受影响。', enabled: true, owner: '平台管理员', updated: '2026-10-18' },
    { id: 'flag-4', name: 'prod 双人审批', key: 'release.require_two_approvers', desc: 'prod 晋升至少需要两名审批人。', enabled: true, owner: '平台运维', updated: '2026-10-24' },
    { id: 'flag-5', name: '外部 LLM 提供方', key: 'llm.external_provider', desc: '允许经 LLM Gateway 调用外部 DeepSeek；脱敏与审计始终开启。', enabled: true, owner: '平台管理员', updated: '2026-10-16' },
    { id: 'flag-6', name: '沙箱 gVisor', key: 'sandbox.gvisor', desc: '强制沙箱 Pod 使用 gVisor runtimeClass。', enabled: true, owner: '平台运维', updated: '2026-10-21' },
    { id: 'flag-7', name: '新导航入口', key: 'ui.new_navigation', desc: '启用工作台、应用中心、原始需求等新入口（占位）。', enabled: true, owner: '平台管理员', updated: '2026-10-24' }
  ];

  const ENVIRONMENTS = [
    { id: 'test', name: 'test 运行集群', badge: 'TEST', status: '健康', nodes: 6, cpu: 48, mem: 62, pods: '86/200', namespaces: 12, region: '同城可用区 A/B' },
    { id: 'prod', name: 'prod 运行集群', badge: 'PROD', status: '健康', nodes: 8, cpu: 41, mem: 55, pods: '64/240', namespaces: 8, region: '同城可用区 A/B/C' }
  ];

  const DATA_SERVICES = [
    { name: 'PostgreSQL · 平台元数据', version: '16.4', ha: '3 实例', usage: 54, status: '健康' },
    { name: 'PostgreSQL · app-data', version: '16.4', ha: '3 实例', usage: 61, status: '健康' },
    { name: 'Redis', version: '7.2', ha: 'Sentinel', usage: 43, status: '健康' },
    { name: 'MinIO', version: '2026.08', ha: '纠删码', usage: 38, status: '健康' },
    { name: 'Qdrant', version: '1.12', ha: '2 副本', usage: 29, status: '健康' },
    { name: 'Gitea', version: '1.22', ha: '单主 + 备份', usage: 78, status: '注意' },
    { name: 'Harbor', version: '2.11', ha: '≥2 副本', usage: 47, status: '健康' }
  ];

  const QUOTAS = [
    { projectId: 'p-order', name: '订单中心', cpu: 42, mem: 58, pods: 36, storage: 44 },
    { projectId: 'p-customer', name: '客户运营', cpu: 28, mem: 47, pods: 24, storage: 31 },
    { projectId: 'p-support', name: '智能客服', cpu: 36, mem: 52, pods: 22, storage: 25 }
  ];

  const CAP_AUDIT = [
    { time: '09:55', actor: '李娜', capability: 'pipeline.run', change: '关闭 MCP 暴露', version: 'v12', result: '成功' },
    { time: '09:42', actor: '刘洋', capability: 'requirement.create', change: '限流 120/min → 80/min', version: 'v11', result: '成功' },
    { time: '09:20', actor: '刘洋', capability: 'observability.query', change: '新增只读 scope', version: 'v10', result: '成功' },
    { time: '昨天', actor: '张明', capability: 'project.query', change: 'Schema 增加 members 字段', version: 'v9', result: '成功' }
  ];

  const REPOS = [
    { id: 'repo-order-api', name: 'order-api', projectId: 'p-order', path: 'platform/order-api', defaultBranch: 'main', lastCommit: 'a1f3c9e', lastMsg: 'feat: add fulfillment timeout alert', updated: '10:02', mrs: 2, docs: 4, lang: 'Go', description: '订单履约核心 API', visibility: '私有' },
    { id: 'repo-order-web', name: 'order-web', projectId: 'p-order', path: 'platform/order-web', defaultBranch: 'main', lastCommit: 'b7d2e11', lastMsg: 'feat: mobile dashboard layout', updated: '10:16', mrs: 1, docs: 3, lang: 'React', description: '订单履约运营前端', visibility: '公开' },
    { id: 'repo-order-worker', name: 'order-worker', projectId: 'p-order', path: 'platform/order-worker', defaultBranch: 'main', lastCommit: 'c9a4f02', lastMsg: 'fix: state machine transition', updated: '09:56', mrs: 1, docs: 2, lang: 'Go', description: '履约任务与状态机 Worker', visibility: '私有' },
    { id: 'repo-order-admin', name: 'order-admin', projectId: 'p-order', path: 'platform/order-admin', defaultBranch: 'main', lastCommit: 'f8a2c11', lastMsg: 'chore: perf tuning', updated: '10:20', mrs: 0, docs: 1, lang: 'React', description: '订单中心后台管理', visibility: '私有' },
    { id: 'repo-customer-portal', name: 'customer-portal', projectId: 'p-customer', path: 'platform/customer-portal', defaultBranch: 'main', lastCommit: 'd2e8a77', lastMsg: 'fix: health check timeout', updated: '09:18', mrs: 1, docs: 2, lang: 'React', description: '客户运营门户', visibility: '公开' },
    { id: 'repo-support-bot', name: 'support-bot', projectId: 'p-support', path: 'platform/support-bot', defaultBranch: 'main', lastCommit: 'e5f1b90', lastMsg: 'feat: kb search pipeline', updated: '09:30', mrs: 0, docs: 2, lang: 'Python', description: '客服知识库与问答机器人', visibility: '私有' }
  ];

  const REPO_BRANCHES = {
    'repo-order-api': ['main', 'feat/order-timeout', 'fix/export-timeout'],
    'repo-order-web': ['main', 'feat/mobile-dashboard'],
    'repo-order-worker': ['main', 'fix/state-machine'],
    'repo-order-admin': ['main'],
    'repo-customer-portal': ['main', 'fix/health-check'],
    'repo-support-bot': ['main', 'feat/kb-search']
  };

  function repoDomain(repo) {
    return {
      'repo-order-api': 'fulfillment',
      'repo-order-web': 'order',
      'repo-order-worker': 'order',
      'repo-order-admin': 'admin',
      'repo-customer-portal': 'customer',
      'repo-support-bot': 'support'
    }[repo.id] || 'app';
  }

  function buildRepoFiles(repo) {
    const domain = repoDomain(repo);
    const readme = `# ${repo.name}

${repo.description}

## 本地开发

1. 安装依赖
2. 配置本地环境变量
3. 启动服务并访问 /healthz

## 目录

- 业务代码位于 src / internal
- 部署配置见 Dockerfile`;
    if (repo.lang === 'Go') {
      const files = [
        { path: 'README.md', content: readme },
        { path: 'go.mod', content: `module platform/${repo.name}\n\ngo 1.23\n` },
        { path: 'cmd/server/main.go', content: `package main

import (
  "log"
  "net/http"
)

func main() {
  mux := http.NewServeMux()
  mux.HandleFunc("/healthz", func(w http.ResponseWriter, r *http.Request) {
    w.WriteHeader(http.StatusOK)
  })
  log.Println("${repo.name} listening on :8080")
  log.Fatal(http.ListenAndServe(":8080", mux))
}` },
        { path: `internal/${domain}/service.go`, content: `package ${domain}

import "context"

type Service struct {
  repo Repository
}

func (s *Service) Check(ctx context.Context, id string) error {
  return s.repo.Validate(ctx, id)
}` },
        { path: `internal/${domain}/handler.go`, content: `package ${domain}

import "net/http"

func (s *Service) Handle(w http.ResponseWriter, r *http.Request) {
  w.Header().Set("Content-Type", "application/json")
  w.Write([]byte("ok"))
}` },
        { path: 'configs/app.yaml', content: `app: ${repo.name}\nport: 8080\nlogLevel: info` },
        { path: 'Dockerfile', content: 'FROM golang:1.23 AS build\nWORKDIR /src\nCOPY . .\nRUN go build -o /out/app ./cmd/server\nFROM gcr.io/distroless/base\nCOPY --from=build /out/app /app\nENTRYPOINT ["/app"]' }
      ];
      if (repo.id === 'repo-order-api') {
        files.push({ path: 'internal/fulfillment/timeout.go', content: `package fulfillment

import (
  "context"
  "fmt"
)

func (s *Service) CheckTimeout(ctx context.Context) error {
  thresholds, err := s.cfg.TimeoutThresholds(ctx)
  if err != nil {
    return fmt.Errorf("load threshold: %w", err)
  }
  for _, order := range s.orders {
    if order.IsOverdue(thresholds) {
      s.notifier.Warn(ctx, order)
    }
  }
  return nil
}` });
      }
      if (repo.id === 'repo-order-worker') {
        files.push({ path: 'internal/order/state.go', content: `package order

type State string

const (
  StateCreated State = "CREATED"
  StatePaid State = "PAID"
  StatePicked State = "PICKED"
  StateShipped State = "SHIPPED"
)

func Next(state State, picked bool) State {
  if state == StatePaid && picked {
    return StateShipped
  }
  return state
}` });
      }
      return files;
    }
    if (repo.lang === 'React') {
      const page = repo.id === 'repo-order-admin' ? 'Orders' : 'Dashboard';
      return [
        { path: 'README.md', content: readme },
        { path: 'package.json', content: `{\n  "name": "${repo.name}",\n  "private": true,\n  "scripts": { "dev": "vite", "build": "vite build" },\n  "dependencies": { "react": "^19.0.0", "react-dom": "^19.0.0" }\n}` },
        { path: 'vite.config.ts', content: `import { defineConfig } from 'vite';\nimport react from '@vitejs/plugin-react';\n\nexport default defineConfig({ plugins: [react()] });` },
        { path: 'src/main.tsx', content: `import { createRoot } from 'react-dom/client';\nimport App from './App';\n\ncreateRoot(document.getElementById('root')!).render(<App />);` },
        { path: 'src/App.tsx', content: `import ${page} from './pages/${page}';\n\nexport default function App() {\n  return <${page} />;\n}` },
        { path: `src/pages/${page}.tsx`, content: `export default function ${page}() {\n  return (\n    <main>\n      <h1>${repo.name}</h1>\n      <p>${repo.description}</p>\n    </main>\n  );\n}` },
        { path: 'Dockerfile', content: 'FROM node:22 AS build\nWORKDIR /src\nCOPY . .\nRUN npm install && npm run build\nFROM nginx:alpine\nCOPY --from=build /src/dist /usr/share/nginx/html' }
      ];
    }
    if (repo.lang === 'Python') {
      return [
        { path: 'README.md', content: readme },
        { path: 'pyproject.toml', content: `[project]\nname = "${repo.name}"\nversion = "0.1.0"\nrequires-python = ">=3.12"` },
        { path: 'app/main.py', content: `from fastapi import FastAPI\n\napp = FastAPI()\n\n@app.get("/healthz")\ndef healthz():\n    return {"ok": True}` },
        { path: 'app/rag.py', content: `def retrieve(query: str) -> list[str]:\n    """Retrieve documents from Qdrant."""\n    return [query]` },
        { path: 'tests/test_rag.py', content: `from app.rag import retrieve\n\ndef test_retrieve():\n    assert retrieve("hello") == ["hello"]` },
        { path: 'Dockerfile', content: 'FROM python:3.12-slim\nWORKDIR /app\nCOPY . .\nRUN pip install -e .\nCMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]' }
      ];
    }
    return [{ path: 'README.md', content: readme }];
  }

  const REPO_FILES = Object.fromEntries(REPOS.map((repo) => [repo.id, buildRepoFiles(repo)]));

  const MRS = [
    {
      id: '!125', repoId: 'repo-order-api', projectId: 'p-order', title: 'feat: 履约节点配置化与订单拆单', author: 'Coding Agent', source: 'feat/fulfillment-config', target: 'main', status: '已合并', updated: '10:06',
      checks: [{ name: 'build', status: '成功' }, { name: 'test', status: '成功' }, { name: 'scan', status: '成功' }, { name: 'review', status: '成功' }]
    },
    {
      id: '!128', repoId: 'repo-order-api', projectId: 'p-order', title: 'feat: 订单履约超时预警', author: 'Coding Agent', source: 'feat/order-timeout', target: 'main', status: '待评审', updated: '10:18',
      checks: [{ name: 'build', status: '成功' }, { name: 'test', status: '成功' }, { name: 'scan', status: '成功' }, { name: 'review', status: '待处理' }]
    },
    {
      id: '!127', repoId: 'repo-order-web', projectId: 'p-order', title: 'feat: 履约看板移动端适配', author: 'Coding Agent', source: 'feat/mobile-dashboard', target: 'main', status: '待评审', updated: '10:16',
      checks: [{ name: 'build', status: '成功' }, { name: 'test', status: '成功' }, { name: 'scan', status: '运行中' }, { name: 'review', status: '待处理' }]
    },
    {
      id: '!129', repoId: 'repo-customer-portal', projectId: 'p-customer', title: 'fix: health check timeout', author: 'Coding Agent', source: 'fix/health-check', target: 'main', status: '已批准', updated: '09:18',
      checks: [{ name: 'build', status: '成功' }, { name: 'test', status: '成功' }, { name: 'scan', status: '成功' }, { name: 'review', status: '成功' }]
    },
    {
      id: '!126', repoId: 'repo-order-worker', projectId: 'p-order', title: 'fix: state machine transition', author: 'Coding Agent', source: 'fix/state-machine', target: 'main', status: '已合并', updated: '09:56',
      checks: [{ name: 'build', status: '成功' }, { name: 'test', status: '成功' }, { name: 'scan', status: '成功' }, { name: 'review', status: '成功' }]
    },
    {
      id: '!132', repoId: 'repo-order-worker', projectId: 'p-order', title: 'fix: worker 错误率修复', author: 'Coding Agent', source: 'fix/worker-error-rate', target: 'main', status: '待评审', updated: '09:39',
      checks: [{ name: 'build', status: '成功' }, { name: 'test', status: '成功' }, { name: 'scan', status: '成功' }, { name: 'review', status: '待处理' }]
    }
  ];

  const MR_EXTRAS = {
    '!125': {
      description: '将履约节点改为可配置，新增拆单与履约事件接口，并同步调整订单创建与节点查询契约。',
      requirementId: 'RQ-111',
      reviews: [{ id: 'RV-125-1', author: '张明', event: 'APPROVED', time: '10:05', body: '契约变更已确认；拆单接口保持向后兼容，破坏性变更进入发布评审。', dismissed: false }],
      mergedAt: '10:06',
      comments: [
        { id: 'MC-125-1', author: '陈晨', time: '10:03', kind: 'comment', content: '拆单接口的 items 校验已补充单测，openapi.yaml 已同步。' },
        { id: 'MC-125-2', author: '张明', time: '10:05', kind: 'comment', content: '破坏性变更已在 API 目录标记，合并后观察 test 验证结果。' }
      ]
    },
    '!128': {
      description: '新增履约超时阈值读取与预警通知，补充超时判断单测。',
      requirementId: 'RQ-101',
      reviews: [],
      comments: [
        { id: 'MC-128-1', author: '陈晨', time: '10:12', kind: 'review', file: 'internal/fulfillment/timeout.go', line: 9, code: 'thresholds, err := s.cfg.TimeoutThresholds(ctx)', content: '这里需要判断 err 并返回带上下文的错误；建议补充 nil 判断。' },
        { id: 'MC-128-2', author: '张明', time: '10:15', kind: 'comment', content: '整体方案没问题，补齐错误处理后可以进入合并。' },
        { id: 'MC-128-3', author: 'Coding Agent', time: '10:17', kind: 'review', file: 'internal/fulfillment/timeout.go', line: 15, code: 'if order.IsOverdue(thresholds) {', content: '已补充阈值校验与错误上下文，并增加单测覆盖。' }
      ]
    },
    '!127': {
      description: '为履约看板增加移动端断点适配与移动指标卡。',
      requirementId: 'RQ-103',
      reviews: [],
      comments: [
        { id: 'MC-127-1', author: '李娜', time: '10:14', kind: 'review', file: 'src/pages/Dashboard.tsx', line: 16, code: 'const isMobile = useMediaQuery("(max-width: 640px)")', content: '移动端断点建议与设计规范保持一致。' }
      ]
    },
    '!126': {
      description: '修复已支付但未拣货订单被错误推进到已发货的问题。',
      requirementId: 'RQ-111',
      reviews: [{ id: 'RV-126-1', author: '张明', event: 'APPROVED', time: '09:56', body: '状态机分支已覆盖，合并后观察异常单。', dismissed: false }],
      mergedAt: '09:58',
      comments: [
        { id: 'MC-126-1', author: '张明', time: '09:58', kind: 'comment', content: '状态机分支已覆盖，合并后观察异常单。' }
      ]
    },
    '!129': {
      description: '延长健康检查超时时间，修复探针偶发失败。',
      requirementId: null,
      reviews: [{ id: 'RV-129-1', author: '李娜', event: 'APPROVED', time: '09:20', body: '测试环境验证通过，已批准。', dismissed: false }],
      comments: [
        { id: 'MC-129-1', author: '李娜', time: '09:20', kind: 'comment', content: '测试环境验证通过，已批准。' }
      ]
    },
    '!132': {
      description: '修复 worker 错误率异常，增加重试与就绪探针配置。',
      requirementId: 'RQ-111',
      reviews: [],
      comments: []
    }
  };
  MRS.forEach((mr) => Object.assign(mr, MR_EXTRAS[mr.id] || { description: '', requirementId: null, comments: [] }));

  /* ---------------- static data: API catalog ---------------- */
  const API_SERVICE_CONTRACTS = [
    {
      serviceId: 'order-api', projectId: 'p-order', appId: 'app-order', repoId: 'repo-order-api',
      openapiPath: 'server/openapi.yaml', stack: 'Go · PostgreSQL',
      integrationRev: 5, testRev: 5, prodRev: 4,
      integrationCommit: 'a1f3c9e', testCommit: 'a1f3c9e', prodCommit: '8f3a9c2',
      testDeployedAt: '2026-10-24 10:08', prodDeployedAt: '2026-10-23 18:40',
      parsedAt: '10:08', status: 'ok', note: ''
    },
    {
      serviceId: 'order-worker', projectId: 'p-order', appId: 'app-order', repoId: 'repo-order-worker',
      openapiPath: 'server/openapi.yaml', stack: 'Go · Worker',
      integrationRev: 4, testRev: 4, prodRev: 3,
      integrationCommit: 'c9a4f02', testCommit: 'c9a4f02', prodCommit: '5b8f0a2',
      testDeployedAt: '2026-10-24 10:00', prodDeployedAt: '2026-10-18 16:20',
      parsedAt: '09:58', status: 'warning', note: 'openapi.yaml 第 42 行 responses.200.schema 缺少 type；已沿用上一有效快照 rev 4，修复合并后自动更新。'
    },
    {
      serviceId: 'customer-portal', projectId: 'p-customer', appId: 'app-crm', repoId: 'repo-customer-portal',
      openapiPath: 'server/openapi.yaml', stack: 'Node.js · Vue 3',
      integrationRev: 4, testRev: 4, prodRev: 3,
      integrationCommit: 'd2e8a77', testCommit: 'd2e8a77', prodCommit: 'a7c2e10',
      testDeployedAt: '2026-10-23 17:10', prodDeployedAt: '2026-10-23 18:40',
      parsedAt: '09:18', status: 'ok', note: ''
    },
    {
      serviceId: 'support-bot', projectId: 'p-support', appId: 'app-support', repoId: 'repo-support-bot',
      openapiPath: 'server/openapi.yaml', stack: 'Python · FastAPI',
      integrationRev: 3, testRev: 2, prodRev: 0,
      integrationCommit: 'e5f1b90', testCommit: 'b8d1c47', prodCommit: null,
      testDeployedAt: '2026-10-24 09:30', prodDeployedAt: null,
      parsedAt: '09:30', status: 'ok', note: ''
    }
  ];

  function makeApiEndpoint(endpoint) {
    const contract = API_SERVICE_CONTRACTS.find((item) => item.serviceId === endpoint.serviceId);
    return {
      projectId: contract.projectId,
      appId: contract.appId,
      deprecated: false,
      removedRev: null,
      lastChangeRev: endpoint.sinceRev || 1,
      auth: 'Bearer JWT',
      params: [],
      requestBody: null,
      responses: [],
      errors: [],
      requirementIds: [],
      mrIds: [],
      taskIds: [],
      openapiLine: 20,
      ...endpoint
    };
  }

  const API_ENDPOINTS = [
    makeApiEndpoint({
      id: 'API-ORD-001', serviceId: 'order-api', method: 'GET', path: '/api/apps/order-api/orders',
      summary: '查询订单列表', description: '按订单状态、仓库与时间范围分页查询订单，供履约看板与运营列表使用。',
      tag: '订单查询', sinceRev: 1, lastChangeRev: 5, auth: 'Bearer JWT · order:read', openapiLine: 18,
      params: [
        { in: 'query', name: 'status', type: 'string', required: false, desc: '订单状态，多个用逗号分隔' },
        { in: 'query', name: 'warehouseId', type: 'string', required: false, desc: '仓库 ID' },
        { in: 'query', name: 'page', type: 'integer', required: false, desc: '页码，默认 1' },
        { in: 'query', name: 'pageSize', type: 'integer', required: false, desc: '每页条数，默认 20，最大 100' }
      ],
      responses: [{
        status: 200, desc: '订单分页',
        schema: { type: 'object', properties: { items: { type: 'array', items: { type: 'object', properties: { orderId: { type: 'string' }, status: { type: 'string' }, fulfillmentStage: { type: 'string' }, warehouseId: { type: 'string' }, updatedAt: { type: 'string', format: 'date-time' } } } }, total: { type: 'integer' } } },
        example: { items: [{ orderId: 'ORD-20261024-001', status: 'PAID', fulfillmentStage: 'PICKING', warehouseId: 'WH-SH-01', updatedAt: '2026-10-24T10:03:00+08:00' }], total: 128 }
      }],
      errors: [{ status: 400, code: 'INVALID_STATUS', desc: '状态参数不合法' }, { status: 403, code: 'FORBIDDEN', desc: '缺少 order:read scope' }],
      requirementIds: ['RQ-118', 'RQ-119'], mrIds: [], taskIds: []
    }),
    makeApiEndpoint({
      id: 'API-ORD-002', serviceId: 'order-api', method: 'GET', path: '/api/apps/order-api/orders/{orderId}',
      summary: '查询订单详情', description: '返回订单主信息、履约阶段、商品明细与最近一次状态变更。',
      tag: '订单查询', sinceRev: 1, lastChangeRev: 4, auth: 'Bearer JWT · order:read', openapiLine: 38,
      params: [{ in: 'path', name: 'orderId', type: 'string', required: true, desc: '订单 ID' }],
      responses: [{
        status: 200, desc: '订单详情',
        schema: { type: 'object', properties: { orderId: { type: 'string' }, status: { type: 'string' }, fulfillmentStage: { type: 'string' }, warehouseId: { type: 'string' }, items: { type: 'array', items: { type: 'object', properties: { sku: { type: 'string' }, quantity: { type: 'integer' } } } } } },
        example: { orderId: 'ORD-20261024-001', status: 'PAID', fulfillmentStage: 'PICKING', warehouseId: 'WH-SH-01', items: [{ sku: 'SKU-001', quantity: 2 }] }
      }],
      errors: [{ status: 404, code: 'ORDER_NOT_FOUND', desc: '订单不存在' }],
      requirementIds: ['RQ-119'], mrIds: [], taskIds: []
    }),
    makeApiEndpoint({
      id: 'API-ORD-003', serviceId: 'order-api', method: 'POST', path: '/api/apps/order-api/orders',
      summary: '创建订单', description: '创建订单并初始化履约流程；channel 为本次新增的必填字段。',
      tag: '订单写入', sinceRev: 1, lastChangeRev: 5, auth: 'Bearer JWT · order:write', openapiLine: 64,
      requestBody: {
        required: true, contentType: 'application/json',
        schema: { type: 'object', required: ['channel', 'items'], properties: { channel: { type: 'string', enum: ['web', 'app', 'openapi'] }, items: { type: 'array', items: { type: 'object', required: ['sku', 'quantity'], properties: { sku: { type: 'string' }, quantity: { type: 'integer', minimum: 1 } } } }, remark: { type: 'string', maxLength: 200 } } },
        example: { channel: 'openapi', items: [{ sku: 'SKU-001', quantity: 2 }], remark: 'B2B 订单' }
      },
      responses: [{ status: 201, desc: '订单已创建', schema: { type: 'object', properties: { orderId: { type: 'string' } } }, example: { orderId: 'ORD-20261024-002' } }],
      errors: [{ status: 409, code: 'DUPLICATE_ORDER', desc: '重复下单' }, { status: 422, code: 'INVALID_ITEM', desc: '商品信息不合法' }],
      requirementIds: ['RQ-101', 'RQ-102'], mrIds: ['!125'], taskIds: ['T-203']
    }),
    makeApiEndpoint({
      id: 'API-ORD-004', serviceId: 'order-api', method: 'PATCH', path: '/api/apps/order-api/orders/{orderId}/status',
      summary: '流转订单状态', description: '按履约节点推进订单状态；变更需携带原因与版本号以防并发覆盖。',
      tag: '订单写入', sinceRev: 2, lastChangeRev: 4, auth: 'Bearer JWT · order:write', openapiLine: 92,
      params: [{ in: 'path', name: 'orderId', type: 'string', required: true, desc: '订单 ID' }],
      requestBody: {
        required: true, contentType: 'application/json',
        schema: { type: 'object', required: ['to', 'reason', 'version'], properties: { to: { type: 'string' }, reason: { type: 'string' }, version: { type: 'integer' } } },
        example: { to: 'PICKED', reason: '仓库已拣货', version: 7 }
      },
      responses: [{ status: 200, desc: '状态已更新', schema: { type: 'object', properties: { orderId: { type: 'string' }, status: { type: 'string' }, version: { type: 'integer' } } }, example: { orderId: 'ORD-20261024-001', status: 'PICKED', version: 8 } }],
      errors: [{ status: 409, code: 'INVALID_TRANSITION', desc: '状态流转不合法' }, { status: 422, code: 'STALE_VERSION', desc: '版本号已过期' }],
      requirementIds: ['RQ-111'], mrIds: [], taskIds: []
    }),
    makeApiEndpoint({
      id: 'API-ORD-005', serviceId: 'order-api', method: 'POST', path: '/api/apps/order-api/orders/{orderId}/cancel',
      summary: '取消订单', description: '取消未发货订单；履约中的订单返回 ORDER_IN_FULFILLMENT。',
      tag: '订单写入', sinceRev: 2, lastChangeRev: 5, auth: 'Bearer JWT · order:write', openapiLine: 110,
      params: [{ in: 'path', name: 'orderId', type: 'string', required: true, desc: '订单 ID' }],
      requestBody: { required: true, contentType: 'application/json', schema: { type: 'object', required: ['reason'], properties: { reason: { type: 'string', maxLength: 200 } } }, example: { reason: '客户取消' } },
      responses: [{ status: 200, desc: '订单已取消', schema: { type: 'object', properties: { orderId: { type: 'string' }, status: { type: 'string' } } }, example: { orderId: 'ORD-20261024-001', status: 'CANCELLED' } }],
      errors: [{ status: 409, code: 'ORDER_IN_FULFILLMENT', desc: '订单履约中，不能取消' }, { status: 404, code: 'ORDER_NOT_FOUND', desc: '订单不存在' }],
      requirementIds: ['RQ-113'], mrIds: ['!125'], taskIds: []
    }),
    makeApiEndpoint({
      id: 'API-ORD-006', serviceId: 'order-api', method: 'POST', path: '/api/apps/order-api/orders/{orderId}/split',
      summary: '拆单', description: '按商品与仓库将订单拆分为多个子订单；本次新增。',
      tag: '订单写入', sinceRev: 5, lastChangeRev: 5, auth: 'Bearer JWT · order:write', openapiLine: 128,
      params: [{ in: 'path', name: 'orderId', type: 'string', required: true, desc: '订单 ID' }],
      requestBody: { required: true, contentType: 'application/json', schema: { type: 'object', required: ['items'], properties: { items: { type: 'array', items: { type: 'object', required: ['sku', 'quantity', 'warehouseId'], properties: { sku: { type: 'string' }, quantity: { type: 'integer' }, warehouseId: { type: 'string' } } } } } }, example: { items: [{ sku: 'SKU-001', quantity: 1, warehouseId: 'WH-SH-01' }, { sku: 'SKU-001', quantity: 1, warehouseId: 'WH-GZ-01' }] } },
      responses: [{ status: 201, desc: '拆单成功', schema: { type: 'object', properties: { childOrderIds: { type: 'array', items: { type: 'string' } } } }, example: { childOrderIds: ['ORD-20261024-001-A', 'ORD-20261024-001-B'] } }],
      errors: [{ status: 422, code: 'SPLIT_NOT_ALLOWED', desc: '当前状态不允许拆单' }],
      requirementIds: ['RQ-111'], mrIds: ['!125'], taskIds: ['T-203']
    }),
    makeApiEndpoint({
      id: 'API-ORD-007', serviceId: 'order-api', method: 'GET', path: '/api/apps/order-api/orders/{orderId}/timeline',
      summary: '查询履约时间线（已下线）', description: '已由 GET /orders/{orderId}/events 替代；历史调用方需在下次发布前迁移。',
      tag: '订单查询', sinceRev: 2, lastChangeRev: 5, removedRev: 5, auth: 'Bearer JWT · order:read', openapiLine: 150,
      params: [{ in: 'path', name: 'orderId', type: 'string', required: true, desc: '订单 ID' }],
      responses: [{ status: 200, desc: '履约时间线', schema: { type: 'object', properties: { events: { type: 'array', items: { type: 'object' } } } } }],
      errors: [{ status: 404, code: 'ORDER_NOT_FOUND', desc: '订单不存在' }],
      requirementIds: ['RQ-111'], mrIds: ['!125'], taskIds: []
    }),
    makeApiEndpoint({
      id: 'API-ORD-008', serviceId: 'order-api', method: 'GET', path: '/api/apps/order-api/orders/{orderId}/events',
      summary: '查询履约事件', description: '替代履约时间线，支持游标分页与事件类型过滤。',
      tag: '订单查询', sinceRev: 5, lastChangeRev: 5, auth: 'Bearer JWT · order:read', openapiLine: 170,
      params: [{ in: 'path', name: 'orderId', type: 'string', required: true, desc: '订单 ID' }, { in: 'query', name: 'cursor', type: 'string', required: false, desc: '分页游标' }, { in: 'query', name: 'limit', type: 'integer', required: false, desc: '返回条数，默认 20' }],
      responses: [{ status: 200, desc: '履约事件列表', schema: { type: 'object', properties: { items: { type: 'array', items: { type: 'object', properties: { type: { type: 'string' }, occurredAt: { type: 'string', format: 'date-time' }, payload: { type: 'object' } } } }, nextCursor: { type: 'string' } } }, example: { items: [{ type: 'STATUS_CHANGED', occurredAt: '2026-10-24T10:03:00+08:00', payload: { from: 'PAID', to: 'PICKED' } }], nextCursor: 'evt_102' } }],
      errors: [{ status: 404, code: 'ORDER_NOT_FOUND', desc: '订单不存在' }],
      requirementIds: ['RQ-111'], mrIds: ['!125'], taskIds: []
    }),
    makeApiEndpoint({
      id: 'API-ORD-009', serviceId: 'order-api', method: 'POST', path: '/api/apps/order-api/orders/export',
      summary: '创建订单导出任务', description: '按筛选条件创建异步导出任务，避免大批量导出阻塞请求。',
      tag: '订单导出', sinceRev: 4, lastChangeRev: 4, auth: 'Bearer JWT · order:write', openapiLine: 196,
      requestBody: { required: true, contentType: 'application/json', schema: { type: 'object', properties: { status: { type: 'string' }, warehouseId: { type: 'string' }, from: { type: 'string', format: 'date' }, to: { type: 'string', format: 'date' } } }, example: { status: 'PAID', warehouseId: 'WH-SH-01', from: '2026-10-01', to: '2026-10-24' } },
      responses: [{ status: 202, desc: '导出任务已创建', schema: { type: 'object', properties: { taskId: { type: 'string' } } }, example: { taskId: 'EXP-20261024-001' } }],
      errors: [{ status: 429, code: 'EXPORT_TOO_FREQUENT', desc: '导出任务过于频繁' }],
      requirementIds: ['RQ-104'], mrIds: [], taskIds: []
    }),
    makeApiEndpoint({
      id: 'API-ORD-010', serviceId: 'order-api', method: 'GET', path: '/api/apps/order-api/orders/export/{taskId}',
      summary: '查询导出任务', description: '查询导出进度、失败行数与下载地址。',
      tag: '订单导出', sinceRev: 4, lastChangeRev: 4, auth: 'Bearer JWT · order:read', openapiLine: 218,
      params: [{ in: 'path', name: 'taskId', type: 'string', required: true, desc: '导出任务 ID' }],
      responses: [{ status: 200, desc: '导出任务状态', schema: { type: 'object', properties: { status: { type: 'string', enum: ['PENDING', 'RUNNING', 'DONE', 'FAILED'] }, rows: { type: 'integer' }, downloadUrl: { type: 'string', format: 'uri' } } }, example: { status: 'DONE', rows: 12800, downloadUrl: 'https://oss.example.com/exports/EXP-20261024-001.csv' } }],
      errors: [{ status: 404, code: 'TASK_NOT_FOUND', desc: '导出任务不存在' }],
      requirementIds: ['RQ-104'], mrIds: [], taskIds: []
    }),
    makeApiEndpoint({
      id: 'API-ORD-011', serviceId: 'order-api', method: 'GET', path: '/api/apps/order-api/fulfillment/nodes',
      summary: '查询履约节点配置', description: '返回业务线可用的履约节点与 SLA 阈值。',
      tag: '履约配置', sinceRev: 4, lastChangeRev: 5, auth: 'Bearer JWT · order:read', openapiLine: 240,
      responses: [{
        status: 200, desc: '履约节点列表',
        schema: { type: 'object', properties: { nodes: { type: 'array', items: { type: 'object', properties: { code: { type: 'string' }, name: { type: 'string' }, businessLine: { type: 'string' }, slaMinutes: { type: 'integer' } } } } } },
        example: { nodes: [{ code: 'PICKING', name: '拣货', businessLine: 'B2C', slaMinutes: 30 }, { code: 'SHIPPING', name: '发货', businessLine: 'B2C', slaMinutes: 120 }] }
      }],
      errors: [{ status: 403, code: 'FORBIDDEN', desc: '缺少 order:read scope' }],
      requirementIds: ['RQ-117', 'RQ-111'], mrIds: ['!125'], taskIds: []
    }),
    makeApiEndpoint({
      id: 'API-ORD-012', serviceId: 'order-api', method: 'GET', path: '/api/apps/order-api/orders/{orderId}/status',
      summary: '查询订单状态（已废弃）', description: '已废弃，请使用 GET /orders/{orderId}；保留至下一主版本。',
      tag: '订单查询', sinceRev: 1, lastChangeRev: 1, deprecated: true, auth: 'Bearer JWT · order:read', openapiLine: 262,
      params: [{ in: 'path', name: 'orderId', type: 'string', required: true, desc: '订单 ID' }],
      responses: [{ status: 200, desc: '订单状态', schema: { type: 'object', properties: { orderId: { type: 'string' }, status: { type: 'string' } } }, example: { orderId: 'ORD-20261024-001', status: 'PAID' } }],
      errors: [{ status: 404, code: 'ORDER_NOT_FOUND', desc: '订单不存在' }],
      requirementIds: ['RQ-119'], mrIds: [], taskIds: []
    }),
    makeApiEndpoint({
      id: 'API-WRK-001', serviceId: 'order-worker', method: 'POST', path: '/internal/jobs/{jobId}/retry',
      summary: '重试履约任务', description: '重新入队失败任务；本次新增必填原因字段。',
      tag: '任务运维', sinceRev: 3, lastChangeRev: 4, auth: 'Service Token · worker:write', openapiLine: 24,
      params: [{ in: 'path', name: 'jobId', type: 'string', required: true, desc: '任务 ID' }],
      requestBody: { required: true, contentType: 'application/json', schema: { type: 'object', required: ['reason'], properties: { reason: { type: 'string', maxLength: 200 } } }, example: { reason: '修复后重试' } },
      responses: [{ status: 202, desc: '已重新入队', schema: { type: 'object', properties: { jobId: { type: 'string' }, attempt: { type: 'integer' } } }, example: { jobId: 'JOB-9012', attempt: 2 } }],
      errors: [{ status: 409, code: 'JOB_NOT_RETRYABLE', desc: '任务当前不可重试' }],
      requirementIds: ['RQ-111'], mrIds: ['!126'], taskIds: []
    }),
    makeApiEndpoint({
      id: 'API-WRK-002', serviceId: 'order-worker', method: 'GET', path: '/internal/jobs/{jobId}',
      summary: '查询履约任务', description: '返回任务状态、重试次数与最近一次错误。',
      tag: '任务运维', sinceRev: 1, lastChangeRev: 3, auth: 'Service Token · worker:read', openapiLine: 48,
      params: [{ in: 'path', name: 'jobId', type: 'string', required: true, desc: '任务 ID' }],
      responses: [{ status: 200, desc: '任务详情', schema: { type: 'object', properties: { jobId: { type: 'string' }, state: { type: 'string' }, attempts: { type: 'integer' }, lastError: { type: 'string' } } }, example: { jobId: 'JOB-9012', state: 'FAILED', attempts: 1, lastError: 'HEALTH_TIMEOUT' } }],
      errors: [{ status: 404, code: 'JOB_NOT_FOUND', desc: '任务不存在' }],
      requirementIds: ['RQ-111'], mrIds: [], taskIds: []
    }),
    makeApiEndpoint({
      id: 'API-WRK-003', serviceId: 'order-worker', method: 'GET', path: '/internal/jobs',
      summary: '查询任务列表', description: '按状态分页查询履约任务；本次新增 state 过滤参数。',
      tag: '任务运维', sinceRev: 2, lastChangeRev: 4, auth: 'Service Token · worker:read', openapiLine: 66,
      params: [{ in: 'query', name: 'state', type: 'string', required: false, desc: '任务状态' }, { in: 'query', name: 'limit', type: 'integer', required: false, desc: '返回条数，默认 50' }],
      responses: [{ status: 200, desc: '任务列表', schema: { type: 'object', properties: { items: { type: 'array', items: { type: 'object', properties: { jobId: { type: 'string' }, state: { type: 'string' }, attempts: { type: 'integer' } } } } } } }],
      errors: [{ status: 400, code: 'INVALID_STATE', desc: '状态参数不合法' }],
      requirementIds: ['RQ-111'], mrIds: ['!126'], taskIds: []
    }),
    makeApiEndpoint({
      id: 'API-WRK-004', serviceId: 'order-worker', method: 'GET', path: '/healthz',
      summary: '健康检查', description: '集群内探针使用，不对外暴露，不需要鉴权。',
      tag: '运行时', sinceRev: 1, lastChangeRev: 1, auth: '无需鉴权 · 集群内探针', openapiLine: 84,
      responses: [{ status: 200, desc: '服务健康', schema: { type: 'object', properties: { status: { type: 'string' } } }, example: { status: 'ok' } }],
      errors: [],
      requirementIds: [], mrIds: [], taskIds: []
    }),
    makeApiEndpoint({
      id: 'API-CRM-001', serviceId: 'customer-portal', method: 'GET', path: '/api/apps/customer-portal/customers',
      summary: '查询客户列表', description: '按分层与活跃度分页查询客户。',
      tag: '客户查询', sinceRev: 1, lastChangeRev: 1, auth: 'Bearer JWT · customer:read', openapiLine: 16,
      params: [{ in: 'query', name: 'tier', type: 'string', required: false, desc: '客户分层：S/A/B/C' }, { in: 'query', name: 'page', type: 'integer', required: false, desc: '页码，默认 1' }],
      responses: [{ status: 200, desc: '客户分页', schema: { type: 'object', properties: { items: { type: 'array', items: { type: 'object', properties: { customerId: { type: 'string' }, name: { type: 'string' }, tier: { type: 'string' } } } }, total: { type: 'integer' } } }, example: { items: [{ customerId: 'C-1001', name: '示例客户', tier: 'A' }], total: 352 } }],
      errors: [{ status: 403, code: 'FORBIDDEN', desc: '缺少 customer:read scope' }],
      requirementIds: ['RQ-106'], mrIds: [], taskIds: []
    }),
    makeApiEndpoint({
      id: 'API-CRM-002', serviceId: 'customer-portal', method: 'GET', path: '/api/apps/customer-portal/customers/{customerId}',
      summary: '查询客户详情', description: '返回客户基本信息、分层与标签。',
      tag: '客户查询', sinceRev: 1, lastChangeRev: 1, auth: 'Bearer JWT · customer:read', openapiLine: 36,
      params: [{ in: 'path', name: 'customerId', type: 'string', required: true, desc: '客户 ID' }],
      responses: [{ status: 200, desc: '客户详情', schema: { type: 'object', properties: { customerId: { type: 'string' }, tier: { type: 'string' }, tags: { type: 'array', items: { type: 'string' } } } }, example: { customerId: 'C-1001', tier: 'A', tags: ['高价值', '复购'] } }],
      errors: [{ status: 404, code: 'CUSTOMER_NOT_FOUND', desc: '客户不存在' }],
      requirementIds: ['RQ-106'], mrIds: [], taskIds: []
    }),
    makeApiEndpoint({
      id: 'API-CRM-003', serviceId: 'customer-portal', method: 'POST', path: '/api/apps/customer-portal/customers/tags/import',
      summary: '批量导入客户标签', description: '上传 CSV 同步导入标签；大数据量请使用异步导入任务。',
      tag: '客户标签', sinceRev: 3, lastChangeRev: 3, auth: 'Bearer JWT · customer:write', openapiLine: 58,
      requestBody: { required: true, contentType: 'multipart/form-data', schema: { type: 'object', required: ['file'], properties: { file: { type: 'string', format: 'binary' } } }, example: { file: 'customers-tags.csv' } },
      responses: [{ status: 202, desc: '导入完成', schema: { type: 'object', properties: { imported: { type: 'integer' }, failed: { type: 'integer' } } }, example: { imported: 980, failed: 20 } }],
      errors: [{ status: 422, code: 'INVALID_CSV', desc: 'CSV 格式不合法' }],
      requirementIds: ['RQ-105'], mrIds: [], taskIds: []
    }),
    makeApiEndpoint({
      id: 'API-CRM-004', serviceId: 'customer-portal', method: 'POST', path: '/api/apps/customer-portal/customers/tags/imports',
      summary: '创建标签导入任务', description: '创建异步导入任务，适用于十万行以上文件。',
      tag: '客户标签', sinceRev: 4, lastChangeRev: 4, auth: 'Bearer JWT · customer:write', openapiLine: 80,
      requestBody: { required: true, contentType: 'application/json', schema: { type: 'object', required: ['fileName', 'rows'], properties: { fileName: { type: 'string' }, rows: { type: 'integer' } } }, example: { fileName: 'tags-20261020.csv', rows: 100000 } },
      responses: [{ status: 202, desc: '导入任务已创建', schema: { type: 'object', properties: { importId: { type: 'string' } } }, example: { importId: 'IMP-20261020-001' } }],
      errors: [{ status: 413, code: 'FILE_TOO_LARGE', desc: '文件超过 100MB' }],
      requirementIds: ['RQ-105'], mrIds: [], taskIds: []
    }),
    makeApiEndpoint({
      id: 'API-CRM-005', serviceId: 'customer-portal', method: 'GET', path: '/api/apps/customer-portal/customers/tags/imports/{importId}',
      summary: '查询标签导入任务', description: '查询导入进度、失败行数与错误报告地址。',
      tag: '客户标签', sinceRev: 4, lastChangeRev: 4, auth: 'Bearer JWT · customer:read', openapiLine: 102,
      params: [{ in: 'path', name: 'importId', type: 'string', required: true, desc: '导入任务 ID' }],
      responses: [{ status: 200, desc: '导入任务状态', schema: { type: 'object', properties: { status: { type: 'string' }, failedRows: { type: 'integer' }, reportUrl: { type: 'string', format: 'uri' } } }, example: { status: 'DONE', failedRows: 12, reportUrl: 'https://oss.example.com/imports/IMP-20261020-001-errors.csv' } }],
      errors: [{ status: 404, code: 'IMPORT_NOT_FOUND', desc: '导入任务不存在' }],
      requirementIds: ['RQ-105'], mrIds: [], taskIds: []
    }),
    makeApiEndpoint({
      id: 'API-CRM-006', serviceId: 'customer-portal', method: 'GET', path: '/api/apps/customer-portal/segments',
      summary: '查询客户分层', description: '返回分层规则与各层客户数量。',
      tag: '客户分层', sinceRev: 4, lastChangeRev: 4, auth: 'Bearer JWT · customer:read', openapiLine: 124,
      responses: [{ status: 200, desc: '分层列表', schema: { type: 'object', properties: { segments: { type: 'array', items: { type: 'object', properties: { tier: { type: 'string' }, count: { type: 'integer' } } } } } }, example: { segments: [{ tier: 'S', count: 42 }, { tier: 'A', count: 188 }] } }],
      errors: [], requirementIds: ['RQ-106'], mrIds: [], taskIds: []
    }),
    makeApiEndpoint({
      id: 'API-CRM-007', serviceId: 'customer-portal', method: 'POST', path: '/api/apps/customer-portal/customers/{customerId}/tags',
      summary: '添加客户标签', description: '为单个客户追加标签；重复标签自动忽略。',
      tag: '客户标签', sinceRev: 2, lastChangeRev: 2, auth: 'Bearer JWT · customer:write', openapiLine: 146,
      params: [{ in: 'path', name: 'customerId', type: 'string', required: true, desc: '客户 ID' }],
      requestBody: { required: true, contentType: 'application/json', schema: { type: 'object', required: ['tags'], properties: { tags: { type: 'array', items: { type: 'string' } } } }, example: { tags: ['高价值', '复购'] } },
      responses: [{ status: 201, desc: '标签已添加', schema: { type: 'object', properties: { customerId: { type: 'string' }, tags: { type: 'array', items: { type: 'string' } } } }, example: { customerId: 'C-1001', tags: ['高价值', '复购'] } }],
      errors: [{ status: 404, code: 'CUSTOMER_NOT_FOUND', desc: '客户不存在' }],
      requirementIds: ['RQ-105'], mrIds: [], taskIds: []
    }),
    makeApiEndpoint({
      id: 'API-SUP-001', serviceId: 'support-bot', method: 'POST', path: '/api/apps/support-bot/kb/search',
      summary: '知识库检索', description: '基于向量检索返回知识片段与引用，供智能问答使用。',
      tag: '知识库', sinceRev: 3, lastChangeRev: 3, auth: 'Bearer JWT · support:read', openapiLine: 18,
      requestBody: { required: true, contentType: 'application/json', schema: { type: 'object', required: ['query'], properties: { query: { type: 'string', maxLength: 500 }, topK: { type: 'integer', minimum: 1, maximum: 10 } } }, example: { query: '如何修改收货地址', topK: 3 } },
      responses: [{ status: 200, desc: '检索结果', schema: { type: 'object', properties: { items: { type: 'array', items: { type: 'object', properties: { docId: { type: 'string' }, title: { type: 'string' }, score: { type: 'number' }, snippet: { type: 'string' } } } } } }, example: { items: [{ docId: 'doc-4', title: '客服知识库接入说明', score: 0.92, snippet: '地址修改需在订单发货前操作…' }] } }],
      errors: [{ status: 422, code: 'EMPTY_QUERY', desc: '查询内容为空' }],
      requirementIds: ['RQ-107'], mrIds: [], taskIds: []
    }),
    makeApiEndpoint({
      id: 'API-SUP-002', serviceId: 'support-bot', method: 'POST', path: '/api/apps/support-bot/chat',
      summary: '智能问答', description: '在会话中发送消息并返回答案与引用；支持多轮上下文。',
      tag: '智能问答', sinceRev: 1, lastChangeRev: 1, auth: 'Bearer JWT · support:write', openapiLine: 44,
      requestBody: { required: true, contentType: 'application/json', schema: { type: 'object', required: ['sessionId', 'message'], properties: { sessionId: { type: 'string' }, message: { type: 'string', maxLength: 2000 } } }, example: { sessionId: 'S-9001', message: '订单一直未发货怎么办？' } },
      responses: [{ status: 200, desc: '回答与引用', schema: { type: 'object', properties: { answer: { type: 'string' }, references: { type: 'array', items: { type: 'object' } } } }, example: { answer: '建议先查看履约节点；超过 SLA 可提交工单。', references: [{ docId: 'doc-4', title: '客服知识库接入说明' }] } }],
      errors: [{ status: 409, code: 'SESSION_CLOSED', desc: '会话已结束' }],
      requirementIds: ['RQ-108'], mrIds: [], taskIds: []
    }),
    makeApiEndpoint({
      id: 'API-SUP-003', serviceId: 'support-bot', method: 'POST', path: '/api/apps/support-bot/conversations',
      summary: '创建多轮会话', description: '创建会话并绑定渠道与客户；返回会话 ID。',
      tag: '智能问答', sinceRev: 2, lastChangeRev: 2, auth: 'Bearer JWT · support:write', openapiLine: 68,
      requestBody: { required: true, contentType: 'application/json', schema: { type: 'object', required: ['channel'], properties: { channel: { type: 'string', enum: ['web', 'app', 'wecom'] }, customerId: { type: 'string' } } }, example: { channel: 'web', customerId: 'C-1001' } },
      responses: [{ status: 201, desc: '会话已创建', schema: { type: 'object', properties: { conversationId: { type: 'string' } } }, example: { conversationId: 'S-9001' } }],
      errors: [{ status: 403, code: 'FORBIDDEN', desc: '缺少 support:write scope' }],
      requirementIds: ['RQ-108'], mrIds: [], taskIds: []
    }),
    makeApiEndpoint({
      id: 'API-SUP-004', serviceId: 'support-bot', method: 'GET', path: '/api/apps/support-bot/tickets/{ticketId}/summary',
      summary: '工单自动摘要', description: '返回工单摘要与处理建议；本次新增。',
      tag: '工单', sinceRev: 3, lastChangeRev: 3, auth: 'Bearer JWT · support:read', openapiLine: 90,
      params: [{ in: 'path', name: 'ticketId', type: 'string', required: true, desc: '工单 ID' }],
      responses: [{ status: 200, desc: '工单摘要', schema: { type: 'object', properties: { summary: { type: 'string' }, suggestions: { type: 'array', items: { type: 'string' } } } }, example: { summary: '客户反馈订单三天未发货，已超过 SLA。', suggestions: ['联系仓库确认拣货状态', '按超时规则补偿'] } }],
      errors: [{ status: 404, code: 'TICKET_NOT_FOUND', desc: '工单不存在' }],
      requirementIds: ['RQ-109'], mrIds: [], taskIds: []
    }),
    makeApiEndpoint({
      id: 'API-SUP-005', serviceId: 'support-bot', method: 'POST', path: '/api/apps/support-bot/kb/documents/sync',
      summary: '同步知识库文档', description: '触发文档增量同步与索引重建；本次新增。',
      tag: '知识库', sinceRev: 3, lastChangeRev: 3, auth: 'Bearer JWT · support:write', openapiLine: 112,
      requestBody: { required: true, contentType: 'application/json', schema: { type: 'object', required: ['source'], properties: { source: { type: 'string', enum: ['feishu', 'markdown'] } } }, example: { source: 'markdown' } },
      responses: [{ status: 202, desc: '同步任务已创建', schema: { type: 'object', properties: { syncId: { type: 'string' } } }, example: { syncId: 'SYNC-20261024-001' } }],
      errors: [{ status: 409, code: 'SYNC_IN_PROGRESS', desc: '已有同步任务进行中' }],
      requirementIds: ['RQ-115'], mrIds: [], taskIds: []
    })
  ];

  const API_CHANGES = [
    {
      id: 'CHG-501', projectId: 'p-order', appId: 'app-order', serviceId: 'order-api', apiId: 'API-ORD-006',
      method: 'POST', path: '/api/apps/order-api/orders/{orderId}/split', type: '新增', breaking: false,
      summary: '新增拆单接口，支持按仓库拆分商品', at: '2026-10-24 10:06', rev: 5, mrId: '!125',
      requirementId: 'RQ-111', taskId: 'T-203', iterationId: 'it-24', commit: 'a1f3c9e',
      details: [{ label: 'endpoint', before: '—', after: 'POST /orders/{orderId}/split', breaking: false }]
    },
    {
      id: 'CHG-502', projectId: 'p-order', appId: 'app-order', serviceId: 'order-api', apiId: 'API-ORD-003',
      method: 'POST', path: '/api/apps/order-api/orders', type: '修改', breaking: true,
      summary: '创建订单新增必填字段 channel', at: '2026-10-24 10:06', rev: 5, mrId: '!125',
      requirementId: 'RQ-111', taskId: 'T-203', iterationId: 'it-24', commit: 'a1f3c9e',
      details: [{ label: 'request.channel', before: '可选 string', after: 'required enum(web, app, openapi)', breaking: true }]
    },
    {
      id: 'CHG-503', projectId: 'p-order', appId: 'app-order', serviceId: 'order-api', apiId: 'API-ORD-007',
      method: 'GET', path: '/api/apps/order-api/orders/{orderId}/timeline', type: '删除', breaking: true,
      summary: '移除履约时间线接口，由 /events 替代', at: '2026-10-24 10:06', rev: 5, mrId: '!125',
      requirementId: 'RQ-111', taskId: null, iterationId: 'it-24', commit: 'a1f3c9e',
      details: [{ label: 'endpoint', before: 'GET /orders/{orderId}/timeline', after: '—', breaking: true }]
    },
    {
      id: 'CHG-504', projectId: 'p-order', appId: 'app-order', serviceId: 'order-api', apiId: 'API-ORD-008',
      method: 'GET', path: '/api/apps/order-api/orders/{orderId}/events', type: '新增', breaking: false,
      summary: '新增履约事件接口，支持游标分页', at: '2026-10-24 10:06', rev: 5, mrId: '!125',
      requirementId: 'RQ-111', taskId: null, iterationId: 'it-24', commit: 'a1f3c9e',
      details: [{ label: 'endpoint', before: '—', after: 'GET /orders/{orderId}/events', breaking: false }]
    },
    {
      id: 'CHG-505', projectId: 'p-order', appId: 'app-order', serviceId: 'order-api', apiId: 'API-ORD-001',
      method: 'GET', path: '/api/apps/order-api/orders', type: '修改', breaking: false,
      summary: '订单列表响应新增 fulfillmentStage 字段', at: '2026-10-24 10:06', rev: 5, mrId: '!125',
      requirementId: 'RQ-118', taskId: null, iterationId: 'it-24', commit: 'a1f3c9e',
      details: [{ label: 'response.items[].fulfillmentStage', before: '—', after: 'string', breaking: false }]
    },
    {
      id: 'CHG-506', projectId: 'p-order', appId: 'app-order', serviceId: 'order-api', apiId: 'API-ORD-005',
      method: 'POST', path: '/api/apps/order-api/orders/{orderId}/cancel', type: '修改', breaking: false,
      summary: '取消订单新增错误码 ORDER_IN_FULFILLMENT', at: '2026-10-24 10:06', rev: 5, mrId: '!125',
      requirementId: 'RQ-113', taskId: null, iterationId: 'it-24', commit: 'a1f3c9e',
      details: [{ label: 'responses.409.code', before: '—', after: 'ORDER_IN_FULFILLMENT', breaking: false }]
    },
    {
      id: 'CHG-507', projectId: 'p-order', appId: 'app-order', serviceId: 'order-api', apiId: 'API-ORD-011',
      method: 'GET', path: '/api/apps/order-api/fulfillment/nodes', type: '修改', breaking: true,
      summary: '履约节点 slaMinutes 由 string 改为 integer', at: '2026-10-24 10:06', rev: 5, mrId: '!125',
      requirementId: 'RQ-117', taskId: null, iterationId: 'it-24', commit: 'a1f3c9e',
      details: [{ label: 'response.nodes[].slaMinutes', before: 'string', after: 'integer', breaking: true }]
    },
    {
      id: 'CHG-508', projectId: 'p-order', appId: 'app-order', serviceId: 'order-api', apiId: 'API-ORD-004',
      method: 'PATCH', path: '/api/apps/order-api/orders/{orderId}/status', type: '修改', breaking: false,
      summary: '状态流转新增可选 reason 字段', at: '2026-10-22 16:20', rev: 4, mrId: null,
      requirementId: 'RQ-111', taskId: null, iterationId: 'it-24', commit: '8f3a9c2',
      details: [{ label: 'request.reason', before: '—', after: 'optional string', breaking: false }]
    },
    {
      id: 'CHG-509', projectId: 'p-order', appId: 'app-order', serviceId: 'order-api', apiId: 'API-ORD-009',
      method: 'POST', path: '/api/apps/order-api/orders/export', type: '修改', breaking: false,
      summary: '导出筛选新增 from / to 日期范围', at: '2026-10-22 16:12', rev: 4, mrId: null,
      requirementId: 'RQ-104', taskId: null, iterationId: 'it-24', commit: '8f3a9c2',
      details: [{ label: 'request.from / to', before: '—', after: 'optional date', breaking: false }]
    },
    {
      id: 'CHG-510', projectId: 'p-order', appId: 'app-order', serviceId: 'order-worker', apiId: 'API-WRK-001',
      method: 'POST', path: '/internal/jobs/{jobId}/retry', type: '修改', breaking: true,
      summary: '任务重试新增必填 reason 字段', at: '2026-10-24 09:58', rev: 4, mrId: '!126',
      requirementId: 'RQ-111', taskId: null, iterationId: 'it-24', commit: 'c9a4f02',
      details: [{ label: 'request.reason', before: '—', after: 'required string', breaking: true }]
    },
    {
      id: 'CHG-511', projectId: 'p-order', appId: 'app-order', serviceId: 'order-worker', apiId: 'API-WRK-003',
      method: 'GET', path: '/internal/jobs', type: '修改', breaking: false,
      summary: '任务列表新增 state 过滤参数', at: '2026-10-24 09:58', rev: 4, mrId: '!126',
      requirementId: 'RQ-111', taskId: null, iterationId: 'it-24', commit: 'c9a4f02',
      details: [{ label: 'query.state', before: '—', after: 'optional string', breaking: false }]
    },
    {
      id: 'CHG-512', projectId: 'p-customer', appId: 'app-crm', serviceId: 'customer-portal', apiId: 'API-CRM-004',
      method: 'POST', path: '/api/apps/customer-portal/customers/tags/imports', type: '新增', breaking: false,
      summary: '新增异步标签导入任务接口', at: '2026-10-20 14:10', rev: 4, mrId: null,
      requirementId: 'RQ-105', taskId: null, iterationId: 'it-23', commit: 'd2e8a77',
      details: [{ label: 'endpoint', before: '—', after: 'POST /customers/tags/imports', breaking: false }]
    },
    {
      id: 'CHG-513', projectId: 'p-customer', appId: 'app-crm', serviceId: 'customer-portal', apiId: 'API-CRM-005',
      method: 'GET', path: '/api/apps/customer-portal/customers/tags/imports/{importId}', type: '新增', breaking: false,
      summary: '新增导入任务查询接口', at: '2026-10-20 14:10', rev: 4, mrId: null,
      requirementId: 'RQ-105', taskId: null, iterationId: 'it-23', commit: 'd2e8a77',
      details: [{ label: 'endpoint', before: '—', after: 'GET /customers/tags/imports/{importId}', breaking: false }]
    },
    {
      id: 'CHG-514', projectId: 'p-support', appId: 'app-support', serviceId: 'support-bot', apiId: 'API-SUP-001',
      method: 'POST', path: '/api/apps/support-bot/kb/search', type: '新增', breaking: false,
      summary: '新增知识库检索接口', at: '2026-10-24 09:30', rev: 3, mrId: null,
      requirementId: 'RQ-107', taskId: null, iterationId: 'it-25', commit: 'e5f1b90',
      details: [{ label: 'endpoint', before: '—', after: 'POST /kb/search', breaking: false }]
    },
    {
      id: 'CHG-515', projectId: 'p-support', appId: 'app-support', serviceId: 'support-bot', apiId: 'API-SUP-004',
      method: 'GET', path: '/api/apps/support-bot/tickets/{ticketId}/summary', type: '新增', breaking: false,
      summary: '新增工单自动摘要接口', at: '2026-10-24 09:30', rev: 3, mrId: null,
      requirementId: 'RQ-109', taskId: null, iterationId: 'it-25', commit: 'e5f1b90',
      details: [{ label: 'endpoint', before: '—', after: 'GET /tickets/{ticketId}/summary', breaking: false }]
    },
    {
      id: 'CHG-516', projectId: 'p-support', appId: 'app-support', serviceId: 'support-bot', apiId: 'API-SUP-005',
      method: 'POST', path: '/api/apps/support-bot/kb/documents/sync', type: '新增', breaking: false,
      summary: '新增知识库文档同步接口', at: '2026-10-24 09:30', rev: 3, mrId: null,
      requirementId: 'RQ-115', taskId: null, iterationId: 'it-25', commit: 'e5f1b90',
      details: [{ label: 'endpoint', before: '—', after: 'POST /kb/documents/sync', breaking: false }]
    }
  ];

  /* ---------------- static data: test case catalog ---------------- */
  const TEST_ACCEPTANCE = {
    'RQ-101': [
      { id: 'AC-101-1', text: '超时 5 分钟内触发告警', order: 1 },
      { id: 'AC-101-2', text: '支持站内通知与邮件', order: 2 },
      { id: 'AC-101-3', text: '可在履约看板查看', order: 3 }
    ],
    'RQ-102': [
      { id: 'AC-102-1', text: '分派准确率 ≥90%', order: 1 },
      { id: 'AC-102-2', text: '支持人工改派', order: 2 },
      { id: 'AC-102-3', text: '分派记录可追溯', order: 3 }
    ],
    'RQ-103': [
      { id: 'AC-103-1', text: '390px 宽度下核心页面可用', order: 1 },
      { id: 'AC-103-2', text: '核心指标完整展示', order: 2 },
      { id: 'AC-103-3', text: '首屏加载 ≤2 秒', order: 3 }
    ],
    'RQ-111': [
      { id: 'AC-111-1', text: '履约节点可增删', order: 1 },
      { id: 'AC-111-2', text: '配置变更即时生效', order: 2 },
      { id: 'AC-111-3', text: '历史订单不受影响', order: 3 }
    ]
  };

  function splitAcceptanceText(text) {
    return String(text || '')
      .split(/[；;\n]+/)
      .map((item) => item.trim().replace(/[。.]$/, ''))
      .filter(Boolean);
  }

  function acceptanceCriteriaFor(req) {
    if (!req) return [];
    if (Array.isArray(req.acceptanceCriteria)) return req.acceptanceCriteria;
    const configured = TEST_ACCEPTANCE[req.id];
    if (configured) return configured.map((item) => ({ ...item }));
    return splitAcceptanceText(req.acceptance).map((text, index) => ({
      id: `AC-${String(req.id).replace(/^RQ-/, '')}-${index + 1}`,
      text,
      order: index + 1
    }));
  }

  REQUIREMENTS.forEach((req) => {
    req.acceptanceCriteria = acceptanceCriteriaFor(req);
  });

  function deriveTestCaseKey(plan, spec, index) {
    const req = plan.requirementId || 'UNLINKED';
    const ac = (spec.acIds || [])[0] || 'NO-AC';
    const slug = String(spec.title || `case-${index + 1}`)
      .trim()
      .replace(/[^\w一-龥]+/g, '-')
      .replace(/^-+|-+$/g, '') || `case-${index + 1}`;
    return `${req}::${spec.type || 'E2E'}::${slug}::${ac}`;
  }

  function makeTestCases(plan, specs) {
    const prefix = plan.requirementId ? plan.requirementId.replace(/^RQ-/, '') : 'UNLINK';
    return specs.map((spec, index) => {
      const type = spec.type || 'E2E';
      const keyDerived = spec.keyDerived === true || !spec.key;
      const caseKey = keyDerived ? deriveTestCaseKey(plan, spec, index) : spec.key;
      const result = {
        status: spec.status || '通过',
        duration: spec.duration || (type === '单元' ? '18ms' : type === '集成' ? '0.6s' : '1.4s'),
        environment: spec.environment || (type === 'E2E' ? 'preview' : 'sandbox'),
        at: spec.at || plan.generatedAt,
        error: spec.error || '',
        evidence: spec.evidence || []
      };
      if (result.status === '未执行') {
        result.duration = '—';
        result.environment = '—';
        result.at = '—';
      }
      return {
        id: `TC-${prefix}-${plan.version}-${String(index + 1).padStart(2, '0')}`,
        projectId: plan.projectId,
        iterationId: plan.iterationId,
        planId: plan.id,
        requirementId: plan.requirementId,
        caseKey,
        keyDerived,
        title: spec.title,
        type,
        priority: spec.priority || 'P1',
        acIds: spec.acIds || [],
        precondition: spec.precondition || '已登录平台虚拟账号，目标环境可访问。',
        steps: spec.steps || (type === '单元' ? [] : [`准备 ${plan.label || plan.requirementId || '预览'} 环境`, `执行场景：${spec.title}`, '检查页面、接口与断言结果']),
        expected: spec.expected || '结果与验收条目一致，无错误。',
        codeRef: spec.codeRef || `${plan.testBase || 'e2e/scenario.spec.ts'}:${24 + index * 7}`,
        serviceId: spec.serviceId || (plan.requirementId === 'RQ-103' || !plan.requirementId ? 'order-web' : 'order-api'),
        sourceTaskId: spec.sourceTaskId || plan.sourceTaskId || null,
        mrId: spec.mrId || plan.mrId || null,
        pipelineRunId: spec.pipelineRunId || plan.pipelineRunId || null,
        result
      };
    });
  }

  const TEST_PLANS = [
    {
      id: 'TP-103-02', projectId: 'p-order', requirementId: 'RQ-103', iterationId: 'it-24',
      version: 2, sourceTaskId: 'T-204', sourceNote: '测试生成任务', generatedAt: '2026-10-24 09:22',
      confirmation: '已确认', status: 'current', label: '履约看板移动端 · v2', testBase: 'e2e/mobile-dashboard.spec.ts',
      mrId: '!127', parseNote: '',
      artifact: { plan: 'test-plan.md', report: 'test-report.json', coverage: 'coverage.html', raw: 'test-cases.json', ref: 'oss://platform-artifacts/p-order/RQ-103/v2/' }
    },
    {
      id: 'TP-103-01', projectId: 'p-order', requirementId: 'RQ-103', iterationId: 'it-24',
      version: 1, sourceTaskId: 'T-191', sourceNote: '历史计划', generatedAt: '2026-10-18 16:05',
      confirmation: '已确认', status: 'superseded', label: '履约看板移动端 · v1', testBase: 'e2e/mobile-dashboard.spec.ts',
      mrId: null, parseNote: '',
      artifact: { plan: 'test-plan.md', report: 'test-report.json', coverage: 'coverage.html', raw: 'test-cases.json', ref: 'oss://platform-artifacts/p-order/RQ-103/v1/' }
    },
    {
      id: 'TP-101-01', projectId: 'p-order', requirementId: 'RQ-101', iterationId: 'it-24',
      version: 1, sourceTaskId: 'T-197', sourceNote: '历史计划', generatedAt: '2026-10-22 14:10',
      confirmation: '已确认', status: 'current', label: '履约超时预警 · v1', testBase: 'e2e/fulfillment-alerts.spec.ts',
      mrId: '!128', parseNote: '',
      artifact: { plan: 'test-plan.md', report: 'test-report.json', coverage: 'coverage.html', raw: 'test-cases.json', ref: 'oss://platform-artifacts/p-order/RQ-101/v1/' }
    },
    {
      id: 'TP-111-01', projectId: 'p-order', requirementId: 'RQ-111', iterationId: 'it-24',
      version: 1, sourceTaskId: 'T-203', sourceNote: '编码任务 · E2E 节点', generatedAt: '2026-10-24 09:58',
      confirmation: '已确认', status: 'current', label: '履约节点配置化 · E2E', testBase: 'e2e/fulfillment-nodes.spec.ts',
      mrId: '!125', pipelineRunId: 'RUN-9911', parseNote: '',
      artifact: { plan: 'test-plan.md', report: 'test-report.json', coverage: 'coverage.html', raw: 'test-cases.json', ref: 'oss://platform-artifacts/p-order/RQ-111/v1/' }
    },
    {
      id: 'TP-PREVIEW-01', projectId: 'p-order', requirementId: null, iterationId: 'it-24',
      version: 1, sourceTaskId: 'T-203', sourceNote: 'MR 预览 E2E', generatedAt: '2026-10-24 09:55',
      confirmation: '不适用', status: 'current', label: 'MR !127 预览 E2E', testBase: 'e2e/preview-contract.spec.ts',
      mrId: '!127', parseNote: '',
      artifact: { plan: 'test-plan.md', report: 'test-report.json', coverage: null, raw: 'test-cases.json', ref: 'oss://platform-artifacts/p-order/preview/!127/' }
    },
    {
      id: 'TP-102-01', projectId: 'p-order', requirementId: 'RQ-102', iterationId: 'it-24',
      version: 1, sourceTaskId: 'T-198', sourceNote: '历史计划', generatedAt: '2026-10-24 10:12',
      confirmation: '待确认', status: 'warning', label: '异常单自动分派 · v1', testBase: 'e2e/exception-dispatch.spec.ts',
      mrId: null, parseNote: 'test-cases.json 解析失败：cases[7].ac_ids 引用了不存在的验收条目 AC-102-9；整份产物未导入，无上一有效版本可沿用。',
      artifact: { plan: 'test-plan.md', report: 'test-report.json', coverage: null, raw: 'test-cases.json', ref: 'oss://platform-artifacts/p-order/RQ-102/v1/' }
    }
  ];

  const RQ103_BASE_SPECS = [
    { key: 'RQ-103::E2E::viewport-390', title: '390px 视口初始化', type: 'E2E', priority: 'P0', acIds: ['AC-103-1'], expected: '页面以 390px 视口正常渲染，核心区域可见。', codeRef: 'e2e/mobile-dashboard.spec.ts:42' },
    { key: 'RQ-103::E2E::no-horizontal-scroll', title: '390px 无横向滚动', type: 'E2E', priority: 'P0', acIds: ['AC-103-1'], expected: '页面宽度不超过视口，无横向滚动。', codeRef: 'e2e/mobile-dashboard.spec.ts:58' },
    { key: 'RQ-103::E2E::sidebar-toggle', title: '侧栏收起与展开', type: 'E2E', priority: 'P1', acIds: ['AC-103-1'], expected: '侧栏可收起与展开，主内容不被遮挡。', codeRef: 'e2e/mobile-dashboard.spec.ts:74' },
    { key: 'RQ-103::E2E::touch-target', title: '触控目标 ≥44px', type: 'E2E', priority: 'P1', acIds: ['AC-103-1'], expected: '主要操作按钮触控区域不小于 44x44。', codeRef: 'e2e/mobile-dashboard.spec.ts:91' },
    { key: 'RQ-103::E2E::table-horizontal-scroll', title: '小屏表格横向滚动', type: 'E2E', priority: 'P1', acIds: ['AC-103-1'], expected: '宽表格在自身容器内横向滚动，不撑破页面。', codeRef: 'e2e/mobile-dashboard.spec.ts:108' },
    { key: 'RQ-103::E2E::route-layout', title: '路由切换后布局保持', type: 'E2E', priority: 'P1', acIds: ['AC-103-1'], expected: '路由切换后移动端布局与滚动位置符合预期。', codeRef: 'e2e/mobile-dashboard.spec.ts:126' },
    { key: 'RQ-103::E2E::filter-panel', title: '移动端筛选面板', type: 'E2E', priority: 'P1', acIds: ['AC-103-1'], expected: '筛选面板可打开、选择与重置，结果正确。', codeRef: 'e2e/mobile-dashboard.spec.ts:143' },
    { key: 'RQ-103::E2E::metric-cards', title: '核心指标卡片完整', type: 'E2E', priority: 'P0', acIds: ['AC-103-2'], serviceId: 'order-web', expected: '核心指标卡片全部展示，标题与数值可见。', codeRef: 'e2e/mobile-dashboard.spec.ts:162' },
    { key: 'RQ-103::INT::metric-definition', title: '指标口径与后端一致', type: '集成', priority: 'P0', acIds: ['AC-103-2'], serviceId: 'order-api', expected: '看板指标与 summary 接口口径一致。', codeRef: 'server/dashboard/metrics_test.go:88' },
    { key: 'RQ-103::INT::refresh-timestamp', title: '数据刷新与时间戳', type: '集成', priority: 'P1', acIds: ['AC-103-2'], serviceId: 'order-api', expected: '刷新后数据与时间戳同步更新。', codeRef: 'server/dashboard/metrics_test.go:112' },
    { key: 'RQ-103::UNIT::empty-value', title: '指标空值占位', type: '单元', priority: 'P2', acIds: ['AC-103-2'], serviceId: 'order-api', expected: '空值显示占位符，不出现 NaN 或 undefined。', codeRef: 'server/dashboard/format_test.go:31' },
    { key: 'RQ-103::E2E::metric-sort', title: '指标排序', type: 'E2E', priority: 'P2', acIds: ['AC-103-2'], expected: '按指标排序后列表顺序正确。', codeRef: 'e2e/mobile-dashboard.spec.ts:181' },
    { key: 'RQ-103::E2E::metric-drilldown', title: '指标下钻', type: 'E2E', priority: 'P2', acIds: ['AC-103-2'], expected: '点击指标可下钻到明细，返回后筛选保持。', codeRef: 'e2e/mobile-dashboard.spec.ts:198' },
    { key: 'RQ-103::INT::metric-permission', title: '指标权限过滤', type: '集成', priority: 'P1', acIds: ['AC-103-2'], serviceId: 'order-api', expected: '无权限指标不返回，不泄露客户数据。', codeRef: 'server/dashboard/metrics_test.go:147' }
  ];

  const RQ103_V2_EXTRA_SPECS = [
    {
      key: 'RQ-103::E2E::first-screen-budget', title: '首屏加载 ≤2 秒', type: 'E2E', priority: 'P0', acIds: ['AC-103-3'],
      expected: '首屏 LCP ≤2s，接口与静态资源加载完成。', codeRef: 'e2e/mobile-dashboard.spec.ts:216',
      status: '失败', duration: '2.8s', environment: 'preview',
      error: '首屏 LCP 2.8s，超过 2s 预算；主要耗时在 /api/dashboard/summary 串行请求。',
      evidence: [
        { kind: 'screenshot', label: '首屏性能瀑布图', ref: 'oss://platform-artifacts/p-order/RQ-103/v2/evidence/first-screen.png' },
        { kind: 'trace', label: 'Playwright Trace', ref: 'oss://platform-artifacts/p-order/RQ-103/v2/evidence/first-screen-trace.zip' }
      ]
    },
    { key: 'RQ-103::INT::first-screen-parallel', title: '首屏接口并发', type: '集成', priority: 'P1', acIds: ['AC-103-3'], serviceId: 'order-api', expected: 'summary 与 alerts 接口并发请求，总耗时符合预算。', codeRef: 'server/dashboard/loader_test.go:52' },
    { key: 'RQ-103::E2E::skeleton', title: '骨架屏展示', type: 'E2E', priority: 'P1', acIds: ['AC-103-3'], expected: '数据返回前展示骨架屏，无布局跳动。', codeRef: 'e2e/mobile-dashboard.spec.ts:233' },
    { key: 'RQ-103::INT::asset-cache', title: '静态资源缓存', type: '集成', priority: 'P2', acIds: ['AC-103-3'], serviceId: 'order-api', expected: '静态资源带 cache-control，重复访问命中缓存。', codeRef: 'server/dashboard/static_test.go:26' }
  ];

  const RQ101_SPECS = [
    { key: 'RQ-101::INT::threshold-trigger', title: '超时阈值触发', type: '集成', priority: 'P0', acIds: ['AC-101-1'], serviceId: 'order-api', expected: '节点超时 5 分钟内产生一条告警。', codeRef: 'server/fulfillment/alert_test.go:64' },
    { key: 'RQ-101::UNIT::threshold-boundary', title: '阈值边界 4:59 / 5:00', type: '单元', priority: 'P0', acIds: ['AC-101-1'], serviceId: 'order-api', expected: '4:59 不触发，5:00 触发一次。', codeRef: 'server/fulfillment/alert_test.go:91' },
    { key: 'RQ-101::INT::alert-dedupe', title: '告警去重', type: '集成', priority: 'P1', acIds: ['AC-101-1'], serviceId: 'order-api', expected: '同一节点连续超时只保留一条活跃告警。', codeRef: 'server/fulfillment/alert_test.go:118' },
    { key: 'RQ-101::INT::alert-escalation', title: '告警升级', type: '集成', priority: 'P1', acIds: ['AC-101-1'], serviceId: 'order-api', expected: '超时持续升级到对应负责人与群组。', codeRef: 'server/fulfillment/alert_test.go:146' },
    { key: 'RQ-101::INT::alert-recovery', title: '告警恢复', type: '集成', priority: 'P2', acIds: ['AC-101-1'], serviceId: 'order-api', expected: '节点恢复后告警自动关闭并留痕。', codeRef: 'server/fulfillment/alert_test.go:173' },
    { key: 'RQ-101::E2E::board-list', title: '看板列表展示', type: 'E2E', priority: 'P0', acIds: ['AC-101-3'], serviceId: 'order-web', expected: '履约看板展示全部超时节点与告警。', codeRef: 'e2e/fulfillment-alerts.spec.ts:38' },
    { key: 'RQ-101::E2E::board-warehouse-filter', title: '看板按仓库筛选', type: 'E2E', priority: 'P1', acIds: ['AC-101-3'], serviceId: 'order-web', expected: '按仓库筛选后仅展示对应节点。', codeRef: 'e2e/fulfillment-alerts.spec.ts:56' },
    { key: 'RQ-101::E2E::board-carrier-filter', title: '看板按承运商筛选', type: 'E2E', priority: 'P1', acIds: ['AC-101-3'], serviceId: 'order-web', expected: '按承运商筛选后仅展示对应节点。', codeRef: 'e2e/fulfillment-alerts.spec.ts:73' },
    { key: 'RQ-101::E2E::board-sort', title: '看板排序', type: 'E2E', priority: 'P2', acIds: ['AC-101-3'], serviceId: 'order-web', expected: '按超时时长与优先级排序正确。', codeRef: 'e2e/fulfillment-alerts.spec.ts:91' },
    { key: 'RQ-101::E2E::board-empty', title: '看板空状态', type: 'E2E', priority: 'P2', acIds: ['AC-101-3'], serviceId: 'order-web', expected: '无超时节点时展示空状态，不报错。', codeRef: 'e2e/fulfillment-alerts.spec.ts:108' },
    { key: 'RQ-101::E2E::board-export', title: '看板导出', type: 'E2E', priority: 'P2', acIds: ['AC-101-3'], serviceId: 'order-web', expected: '导出 CSV 字段完整，筛选条件生效。', codeRef: 'e2e/fulfillment-alerts.spec.ts:126' },
    { keyDerived: true, title: '看板权限', type: '集成', priority: 'P1', acIds: ['AC-101-3'], serviceId: 'order-api', expected: '仅项目成员可查看看板与导出。', codeRef: 'server/fulfillment/board_test.go:82' }
  ];

  const RQ111_SPECS = [
    { key: 'RQ-111::INT::add-node', title: '新增履约节点', type: '集成', priority: 'P0', acIds: ['AC-111-1'], serviceId: 'order-api', expected: '新增节点后配置生效并进入可选节点列表。', codeRef: 'server/fulfillment/nodes_test.go:44' },
    { key: 'RQ-111::INT::delete-unused-node', title: '删除未被引用节点', type: '集成', priority: 'P0', acIds: ['AC-111-1'], serviceId: 'order-api', expected: '未被订单引用的节点可删除。', codeRef: 'server/fulfillment/nodes_test.go:71' },
    { key: 'RQ-111::INT::delete-referenced-node', title: '删除被引用节点被拒绝', type: '集成', priority: 'P0', acIds: ['AC-111-1'], serviceId: 'order-api', expected: '存在历史订单引用时删除返回冲突错误。', codeRef: 'server/fulfillment/nodes_test.go:98' },
    { key: 'RQ-111::E2E::reorder-nodes', title: '节点顺序调整', type: 'E2E', priority: 'P1', acIds: ['AC-111-1'], serviceId: 'order-web', expected: '拖拽调整顺序后新流程按新顺序执行。', codeRef: 'e2e/fulfillment-nodes.spec.ts:36' },
    { key: 'RQ-111::UNIT::validate-node', title: '节点配置校验', type: '单元', priority: 'P2', acIds: ['AC-111-1'], serviceId: 'order-api', expected: '非法节点配置被拒绝并返回字段错误。', codeRef: 'server/fulfillment/nodes_test.go:126' },
    { key: 'RQ-111::INT::hot-reload', title: '配置变更热加载', type: '集成', priority: 'P0', acIds: ['AC-111-2'], serviceId: 'order-api', expected: '配置变更 30 秒内生效，无需重启服务。', codeRef: 'server/fulfillment/nodes_test.go:154' },
    { key: 'RQ-111::E2E::new-order-uses-new-node', title: '新订单使用新节点', type: 'E2E', priority: 'P0', acIds: ['AC-111-2'], serviceId: 'order-web', expected: '新创建订单按最新节点配置流转。', codeRef: 'e2e/fulfillment-nodes.spec.ts:58' },
    { key: 'RQ-111::E2E::old-connection-kept', title: '热加载期间旧连接保持', type: 'E2E', priority: 'P2', acIds: ['AC-111-2'], serviceId: 'order-web', status: '跳过', duration: '0.2s', environment: 'preview', error: '演示浏览器无法稳定模拟长连接复用，按计划跳过。', expected: '热加载期间已建立连接不被中断。', codeRef: 'e2e/fulfillment-nodes.spec.ts:81' },
    { key: 'RQ-111::E2E::config-rollback', title: '配置回滚', type: 'E2E', priority: 'P1', acIds: ['AC-111-2'], serviceId: 'order-web', status: '未执行', expected: '回滚后配置恢复到上一版本。', codeRef: 'e2e/fulfillment-nodes.spec.ts:104' }
  ];

  const PREVIEW_SPECS = [
    { key: 'PREVIEW::E2E::home-load', title: '预览首页加载', type: 'E2E', priority: 'P1', acIds: [], serviceId: 'order-web', expected: '预览首页在 2 秒内完成首屏渲染。', codeRef: 'e2e/preview-contract.spec.ts:18' },
    { key: 'PREVIEW::E2E::standalone-mount', title: '独立模式挂载', type: 'E2E', priority: 'P1', acIds: [], serviceId: 'order-web', expected: '独立模式可直接启动，无基座依赖。', codeRef: 'e2e/preview-contract.spec.ts:35' },
    { key: 'PREVIEW::E2E::shell-route-switch', title: '基座内路由切换', type: 'E2E', priority: 'P1', acIds: [], serviceId: 'order-web', expected: '基座内切换到子应用后路由与菜单状态正确。', codeRef: 'e2e/preview-contract.spec.ts:52' },
    { key: 'PREVIEW::E2E::unmount-clean', title: '卸载后无残留', type: 'E2E', priority: 'P1', acIds: [], serviceId: 'order-web', expected: '子应用卸载后定时器、事件监听与样式无残留。', codeRef: 'e2e/preview-contract.spec.ts:74' },
    { key: 'PREVIEW::E2E::load-failure-fallback', title: '加载失败降级', type: 'E2E', priority: 'P1', acIds: [], serviceId: 'order-web', expected: '子应用加载失败展示降级页，不影响基座。', codeRef: 'e2e/preview-contract.spec.ts:93' }
  ];

  const TEST_CASES = [
    ...makeTestCases(TEST_PLANS.find((plan) => plan.id === 'TP-103-02'), [...RQ103_BASE_SPECS, ...RQ103_V2_EXTRA_SPECS]),
    ...makeTestCases(TEST_PLANS.find((plan) => plan.id === 'TP-103-01'), RQ103_BASE_SPECS),
    ...makeTestCases(TEST_PLANS.find((plan) => plan.id === 'TP-101-01'), RQ101_SPECS),
    ...makeTestCases(TEST_PLANS.find((plan) => plan.id === 'TP-111-01'), RQ111_SPECS),
    ...makeTestCases(TEST_PLANS.find((plan) => plan.id === 'TP-PREVIEW-01'), PREVIEW_SPECS)
  ];


  /* ---------------- MR diffs and commits ---------------- */

  // The literal header only supplies the function context; old/new counts are derived from rows.
  function diffHunk(header, oldStart, newStart, rows) {
    const context = String(header).replace(/^@@[^@]*@@\s*/, '').trim();
    const oldCount = rows.filter((row) => !row.startsWith('+')).length;
    const newCount = rows.filter((row) => !row.startsWith('-')).length;
    return {
      header: `@@ -${oldStart},${oldCount} +${newStart},${newCount} @@${context ? ` ${context}` : ''}`,
      oldStart,
      newStart,
      rows
    };
  }

  function fileDiffStats(file) {
    let additions = 0;
    let deletions = 0;
    (file.hunks || []).forEach((hunk) => {
      (hunk.rows || []).forEach((row) => {
        if (row.startsWith('+')) additions += 1;
        else if (row.startsWith('-')) deletions += 1;
      });
    });
    return { additions, deletions };
  }

  function diffTotals(files) {
    return (files || []).reduce((sum, file) => {
      const stats = fileDiffStats(file);
      sum.additions += stats.additions;
      sum.deletions += stats.deletions;
      return sum;
    }, { additions: 0, deletions: 0 });
  }

  // Demo commits touch disjoint files, so the MR diff can be derived by unioning their hunks.
  function filesFromCommits(commits) {
    const byPath = new Map();
    const warned = new Set();
    (commits || []).forEach((commit) => {
      commit.files.forEach((file) => {
        if (!byPath.has(file.path)) byPath.set(file.path, { path: file.path, hunks: [] });
        else if (!warned.has(file.path)) {
          warned.add(file.path);
          console.warn(`[MR diff] ${file.path} spans multiple commits; hunk line numbers may need rebasing.`);
        }
        byPath.get(file.path).hunks.push(...file.hunks);
      });
    });
    return Array.from(byPath.values()).sort((a, b) => a.path.localeCompare(b.path));
  }

  const MR_DIFFS = {
    '!125': {
      commits: [
        {
          sha: 'a1f3c9e', message: 'feat: fulfillment config and order split', author: 'Coding Agent', time: '10:00',
          files: [
            {
              path: 'server/openapi.yaml',
              hunks: [diffHunk('@@ -120,7 +120,18 @@ paths:', 120, 120, [
                '   /orders/{orderId}/split:',
                '     post:',
                '       summary: 拆单',
                '+      security:',
                '+        - bearerAuth: []',
                '+      requestBody:',
                '+        required: true',
                '       responses:',
                '         "201":',
                '-          description: OK',
                '+          description: 拆单成功',
                '+          content:',
                '+            application/json:',
                '+              schema:',
                '+                $ref: "#/components/schemas/SplitResult"',
                '   /orders/{orderId}/timeline:',
                '-    get:',
                '-      summary: 查询履约时间线',
                '   /orders/{orderId}/events:',
                '+    get:',
                '+      summary: 查询履约事件',
                '       responses:',
                '         "200":'
              ]),
              diffHunk('@@ -320,6 +320,10 @@ components/schemas/CreateOrderRequest:', 320, 320, [
                '     properties:',
                '       items:',
                '         type: array',
                '+      channel:',
                '+        type: string',
                '+        enum: [web, app, openapi]',
                '+      # channel 为新增必填字段（破坏性变更）',
                '-     required: [items]',
                '+     required: [items, channel]'
              ]),
              diffHunk('@@ -360,7 +360,7 @@ components/schemas/FulfillmentNode:', 360, 360, [
                '     properties:',
                '       code:',
                '         type: string',
                '       slaMinutes:',
                '-        type: string',
                '+        type: integer',
                '       businessLine:',
                '         type: string'
              ])]
            },
            {
              path: 'internal/fulfillment/config.go',
              hunks: [diffHunk('@@ -18,6 +18,9 @@ func LoadNodes', 18, 18, [
                ' func LoadNodes(ctx context.Context) ([]Node, error) {',
                '+  businessLine := ctx.Value(BusinessLineKey)',
                '+  if businessLine == nil {',
                '+    return nil, ErrMissingBusinessLine',
                '   return store.ListNodes(ctx)',
                ' }'
              ])]
            }
          ]
        }
      ]
    },
    '!128': {
      commits: [
        {
          sha: 'e5f1b90', message: 'chore: 更新订单服务超时配置', author: '张明', time: '10:17',
          files: [{
            path: 'configs/order-api.yaml',
            hunks: [diffHunk('@@ -12,8 +12,14 @@ fulfillment:', 12, 12, [
              ' fulfillment:',
              '   worker_pool: 4',
              '-  timeout: 60s',
              '-  scan_interval: 5m',
              '+  timeout_thresholds:',
              '+    express: 30m',
              '+    standard: 4h',
              '+  notify:',
              '+    channel: inapp',
              '+    batch: 20',
              '   retry: 3'
            ])]
          }]
        },
        {
          sha: 'c9a4f02', message: 'test: 覆盖超时阈值与预警单测', author: 'Coding Agent', time: '10:11',
          files: [{
            path: 'internal/fulfillment/timeout_test.go',
            hunks: [diffHunk('@@ -18,6 +18,16 @@ func TestCheckTimeout(t *testing.T) {', 18, 18, [
              ' func TestCheckTimeout(t *testing.T) {',
              '   svc := newTestService(t)',
              '+  t.Run("threshold from config", func(t *testing.T) {',
              '+    thresholds := map[string]time.Duration{"express": 30 * time.Minute}',
              '+    svc := newTestService(t, WithThresholds(thresholds))',
              '+    assert.True(t, svc.IsOverdue(expressOrder))',
              '+  })',
              '+  t.Run("notifier receives overdue order", func(t *testing.T) {',
              '+    notifier := &fakeNotifier{}',
              '+    svc := newTestService(t, WithNotifier(notifier))',
              '+    require.NoError(t, svc.CheckTimeout(ctx))',
              '+    assert.Len(t, notifier.warnings, 1)',
              '+  })',
              ' }'
            ])]
          }]
        },
        {
          sha: 'a1f3c9e', message: 'feat: 增加履约超时阈值读取与预警通知', author: 'Coding Agent', time: '10:02',
          files: [
            {
              path: 'internal/fulfillment/timeout.go',
              hunks: [
                diffHunk('@@ -6,8 +6,15 @@ func (s *Service) CheckTimeout(ctx context.Context) error {', 6, 6, [
                  ' func (s *Service) CheckTimeout(ctx context.Context) error {',
                  '   orders, err := s.repo.OverdueCandidates(ctx)',
                  '   if err != nil { return err }',
                  '+  thresholds, err := s.cfg.TimeoutThresholds(ctx)',
                  '+  if err != nil {',
                  '+    return fmt.Errorf("load threshold: %w", err)',
                  '+  }',
                  '   now := s.clock.Now()',
                  '   for _, order := range orders {',
                  '-    if order.IsOverdue() {',
                  '+    if order.IsOverdue(thresholds) {',
                  '+      s.notifier.Warn(ctx, order)',
                  '+      metrics.TimeoutAlert.Inc()',
                  '+    }',
                  '   }',
                  '   return nil'
                ]),
                diffHunk('@@ -31,2 +43,5 @@ func (s *Service) shouldNotify(order Order) bool {', 31, 43, [
                  ' func (s *Service) shouldNotify(order Order) bool {',
                  '+  if order.IsClosed() { return false }',
                  '+  if order.NotifiedAt != nil { return false }',
                  '+  return order.OverdueBy > 0',
                  ' }'
                ])
              ]
            },
            {
              path: 'internal/fulfillment/timeout_notify.go',
              hunks: [diffHunk('@@ -0,0 +1,21 @@', 0, 1, [
                '+package fulfillment',
                '+',
                '+import (',
                '+  "context"',
                '+  "log/slog"',
                '+)',
                '+',
                '+type timeoutNotifier struct {',
                '+  log *slog.Logger',
                '+}',
                '+',
                '+func (n *timeoutNotifier) Warn(ctx context.Context, order Order) {',
                '+  n.log.WarnContext(ctx, "order timeout",',
                '+    slog.String("order_id", order.ID),',
                '+    slog.Duration("overdue_by", order.OverdueBy),',
                '+  )',
                '+}',
                '+',
                '+func (s *Service) notifyTimeout(ctx context.Context, order Order) {',
                '+  s.notifier.Warn(ctx, order)',
                '+}'
              ])]
            }
          ]
        }
      ]
    },
    '!127': {
      commits: [
        {
          sha: 'd2e8a77', message: 'style: 调整移动指标卡间距', author: '李娜', time: '10:16',
          files: [{
            path: 'src/components/MobileDashboard.tsx',
            hunks: [diffHunk('@@ -8,8 +8,13 @@ export function MobileDashboard() {', 8, 8, [
              '   return (',
              '     <div className="mobile-dashboard">',
              '-      <MetricCard title="今日单量" value={data.today} />',
              '-      <MetricCard title="超时率" value={data.overdueRate} />',
              '+      <div className="metric-grid">',
              '+        <MetricCard title="今日单量" value={data.today} />',
              '+        <MetricCard title="超时率" value={data.overdueRate} />',
              '+        <MetricCard title="履约中" value={data.inProgress} />',
              '+      </div>',
              '       <OrderList orders={data.orders} compact />',
              '     </div>',
              '   )'
            ])]
          }]
        },
        {
          sha: 'b7d2e11', message: 'feat: 履约看板增加移动端断点', author: 'Coding Agent', time: '10:08',
          files: [
            {
              path: 'src/pages/Dashboard.tsx',
              hunks: [diffHunk('@@ -12,5 +12,9 @@ export function Dashboard() {', 12, 12, [
                '   const { data } = useDashboard()',
                '   const isCompact = useViewport().width < 1024',
                '   const metrics = useMetrics(data)',
                '   const [tab, setTab] = useState<DashboardTab>("overview")',
                '+  const isMobile = useMediaQuery("(max-width: 640px)")',
                '+  if (isMobile) {',
                '+    return <MobileDashboard data={data} />',
                '+  }',
                '   return ('
              ])]
            },
            {
              path: 'src/hooks/useMediaQuery.ts',
              hunks: [diffHunk('@@ -0,0 +1,12 @@', 0, 1, [
                '+import { useEffect, useState } from "react"',
                '+',
                '+export function useMediaQuery(query: string) {',
                '+  const [matches, setMatches] = useState(() => window.matchMedia(query).matches)',
                '+  useEffect(() => {',
                '+    const media = window.matchMedia(query)',
                '+    const listener = () => setMatches(media.matches)',
                '+    media.addEventListener("change", listener)',
                '+    return () => media.removeEventListener("change", listener)',
                '+  }, [query])',
                '+  return matches',
                '+}'
              ])]
            }
          ]
        }
      ]
    },
    '!126': {
      commits: [
        {
          sha: 'f8a2c11', message: 'test: 增加状态机回归用例', author: 'Coding Agent', time: '09:56',
          files: [{
            path: 'internal/order/state_test.go',
            hunks: [diffHunk('@@ -40,5 +40,13 @@ func TestStateTransition(t *testing.T) {', 40, 40, [
              '   t.Run("paid order can ship", func(t *testing.T) {',
              '     machine := NewMachine()',
              '-    next := machine.Next(StatePaid)',
              '-    assert.Equal(t, StateShipped, next)',
              '+    next := machine.Next(StatePaid, false)',
              '+    assert.Equal(t, StateAwaitingPick, next)',
              '+  })',
              '+  t.Run("paid and picked order can ship", func(t *testing.T) {',
              '+    machine := NewMachine()',
              '+    next := machine.Next(StatePaid, true)',
              '+    assert.Equal(t, StateShipped, next)',
              '   })',
              ' }'
            ])]
          }]
        },
        {
          sha: 'e2b7d10', message: 'fix: 已支付订单需拣货后才可发货', author: '张明', time: '09:48',
          files: [
            {
              path: 'internal/order/state.go',
              hunks: [diffHunk('@@ -18,8 +18,11 @@ func (m *Machine) Next(state State, picked bool) State {', 18, 18, [
                '   switch state {',
                '   case StatePaid:',
                '-    return StateShipped',
                '+    if !picked {',
                '+      return StateAwaitingPick',
                '+    }',
                '+    return StateShipped',
                '   case StatePicked:',
                '     return StateShipped',
                '   default:',
                '     return state'
              ])]
            },
            {
              path: 'internal/order/events.go',
              hunks: [diffHunk('@@ -9,6 +9,9 @@ func (m *Machine) emit(next State) {', 9, 9, [
                '   m.events = append(m.events, Event{',
                '     From: m.state,',
                '     To:   next,',
                '+    At:   m.clock.Now(),',
                '+    By:   m.actor,',
                '   })',
                '+  m.metrics.Transition(next)'
              ])]
            }
          ]
        }
      ]
    },
    '!129': {
      commits: [
        {
          sha: 'b4c1e09', message: 'fix: 延长健康检查超时并补齐探针参数', author: 'Coding Agent', time: '09:18',
          files: [
            {
              path: 'src/server/health.ts',
              hunks: [diffHunk('@@ -3,10 +3,14 @@ export const checkHealth = async () => {', 3, 3, [
                ' export const checkHealth = async () => {',
                '   const controller = new AbortController()',
                '-  const timeout = 5000',
                '+  const timeout = 15000',
                '+  const startedAt = performance.now()',
                '   const timer = setTimeout(() => controller.abort(), timeout)',
                '-  const response = await fetch("/healthz", { signal: controller.signal })',
                '-  clearTimeout(timer)',
                '+  try {',
                '+    const response = await fetch("/healthz", { signal: controller.signal })',
                '+    return { ok: response.ok, latency: performance.now() - startedAt }',
                '+  } finally {',
                '+    clearTimeout(timer)',
                '+  }',
                ' }'
              ])]
            },
            {
              path: 'deploy/probe.yaml',
              hunks: [diffHunk('@@ -6,4 +6,6 @@ spec:', 6, 6, [
                '   httpGet:',
                '     path: /healthz',
                '     port: 8080',
                '+  periodSeconds: 10',
                '+  failureThreshold: 6'
              ])]
            }
          ]
        }
      ]
    }
  };

  Object.values(MR_DIFFS).forEach((entry) => {
    entry.commits.forEach((commit) => {
      const stats = diffTotals(commit.files);
      commit.additions = stats.additions;
      commit.deletions = stats.deletions;
    });
    entry.files = filesFromCommits(entry.commits);
    const totals = diffTotals(entry.files);
    entry.additions = totals.additions;
    entry.deletions = totals.deletions;
  });

  MRS.forEach((mr) => {
    const diff = MR_DIFFS[mr.id];
    mr.diffFiles = diff ? diff.files : [];
    mr.commits = diff ? diff.commits : [];
    mr.additions = diff ? diff.additions : 0;
    mr.deletions = diff ? diff.deletions : 0;
    mr.files = diff ? diff.files.length : 0;
    mr.reviews = Array.isArray(mr.reviews) ? mr.reviews : [];
    mr.headSha = mr.commits[0]?.sha || '';
    mr.conflict = !!mr.conflict;
    mr.mergedAt = mr.mergedAt || null;
  });

  const DOCS = [
    {
      id: 'doc-1', projectId: 'p-order', requirementId: 'RQ-112', title: '订单履约状态机说明', type: '方案设计',
      owner: '张明', status: '已索引', createdAt: '2026-10-10', updated: '10:12', updatedBy: '张明',
      published: false, publishedAt: null, publishedBy: null,
      content: '# 订单履约状态机说明\n\n本文描述订单从创建到签收的状态流转、异常分支与补偿策略。\n\n## 状态\n- CREATED\n- PAID\n- PICKED\n- SHIPPED\n- DELIVERED\n- CANCELLED\n\n**重点**：状态流转必须经过 `PAID`，*斜体*用于强调，~~旧流程已废弃~~。\n\n**粗体与*斜体*混排**：快捷键 <kbd>Ctrl</kbd> 查看 [运行手册](#/knowledge/doc-2)。\n\n## 异常\n履约超时、承运商异常、仓库缺货统一进入 EXCEPTION 状态，由自动分派任务处理。\n\n```text\nCREATED -> PAID -> PICKED -> SHIPPED -> DELIVERED\n```\n\n| 状态 | 触发条件 | 后续动作 |\n| --- | --- | --- |\n| PAID | 支付成功 | 生成拣货任务 |\n| EXCEPTION | 超时或异常 | 自动分派 |'
    },
    {
      id: 'doc-2', projectId: 'p-order', requirementId: 'RQ-101', title: '履约超时预警阈值配置', type: '运行手册',
      owner: '陈晨', status: '已索引', createdAt: '2026-10-12', updated: '09:48', updatedBy: '陈晨',
      published: false, publishedAt: null, publishedBy: null,
      content: '# 履约超时预警阈值配置\n\n1. 在订单中心 > 履约配置中新增阈值。\n2. 支持按仓库、承运商、业务线维度覆盖。\n3. 阈值变更即时生效，保留 30 天历史。\n\n> 默认阈值：履约节点超过 30 分钟未推进即触发预警。'
    },
    {
      id: 'doc-3', projectId: 'p-customer', requirementId: null, title: '客户分层运营 SOP', type: '方案设计',
      owner: '李娜', status: '已索引', createdAt: '2026-09-20', updated: '昨天', updatedBy: '李娜',
      published: false, publishedAt: null, publishedBy: null,
      content: '# 客户分层运营 SOP\n\n按活跃度、客单价、复购率将客户分为 S/A/B/C 四层，每层配置不同的触达策略。\n\n## 分层规则\n- S：近 30 天活跃且客单价 Top 10%\n- A：近 90 天活跃且复购 ≥2 次\n- B：有交易但活跃度一般\n- C：长期未活跃'
    },
    {
      id: 'doc-4', projectId: 'p-support', requirementId: 'RQ-107', title: '客服知识库接入说明', type: '方案设计',
      owner: '王磊', status: '索引中', createdAt: '2026-10-21', updated: '10:22', updatedBy: '王磊',
      published: true, publishedAt: '2026-10-23 16:20', publishedBy: '王磊',
      content: '# 客服知识库接入说明\n\n知识库文档经 Embedding 服务写入 Qdrant，问答 Agent 通过 RAG 检索并返回引用。\n\n## 接入步骤\n1. 文档同步到知识库\n2. 触发增量索引\n3. Agent 检索并返回引用\n\n```json\n{"collection":"support-kb","topK":3}\n```'
    },
    {
      id: 'doc-5', projectId: 'p-order', requirementId: 'RQ-101', title: '订单履约超时预警 PRD', type: '需求规格',
      owner: '张明', status: '已索引', createdAt: '2026-10-09', updated: '10:20', updatedBy: '张明',
      published: true, publishedAt: '2026-10-24 09:00', publishedBy: '张明',
      content: '# 订单履约超时预警 PRD\n\n## 背景\n履约节点超时导致客诉上升，需要实时预警。\n\n## 目标\n- 超时 5 分钟内触发告警\n- 支持按仓库/承运商配置阈值\n- 支持站内通知与邮件\n\n## 验收标准\n1. 告警及时率达到 99%\n2. 阈值变更可追溯\n3. 履约看板可查看预警记录'
    },
    {
      id: 'doc-6', projectId: 'p-customer', requirementId: 'RQ-106', title: '客户分层看板测试方案', type: '测试方案',
      owner: '李娜', status: '已索引', createdAt: '2026-10-02', updated: '09:30', updatedBy: '李娜',
      published: false, publishedAt: null, publishedBy: null,
      content: '# 客户分层看板测试方案\n\n## 测试范围\n- 分层看板数据准确性\n- 筛选与导出\n\n## 用例\n| 场景 | 预期 |\n| --- | --- |\n| 按层筛选 | 仅展示对应客户 |\n| 导出 CSV | 字段完整 |'
    }
  ];

  const METRICS = {
    '1h': { labels: ['09:30', '09:40', '09:50', '10:00', '10:10', '10:20', '10:30'], delivery: [3, 4, 2, 5, 4, 6, 3], agent: [95, 96, 94, 97, 96, 98, 97], tokens: [0.3, 0.4, 0.2, 0.5, 0.4, 0.6, 0.3], release: [1, 0, 1, 0, 1, 1, 0] },
    '24h': { labels: ['00', '04', '08', '12', '16', '20', '24'], delivery: [8, 12, 18, 22, 16, 25, 20], agent: [91, 93, 94, 95, 96, 96, 97], tokens: [1.1, 1.4, 2.0, 2.6, 1.9, 2.3, 2.1], release: [2, 3, 4, 3, 5, 4, 5] },
    '7d': { labels: ['10-18', '10-19', '10-20', '10-21', '10-22', '10-23', '10-24'], delivery: [12, 18, 15, 24, 21, 28, 26], agent: [92, 94, 93, 95, 96, 96, 97], tokens: [1.2, 1.5, 1.1, 1.8, 2.0, 1.7, 2.2], release: [3, 4, 2, 5, 4, 5, 5] }
  };

  const RELEASES = [
    { id: 'REL-101', name: 'v2.4 灰度发布', iterationId: 'it-24', projectId: 'p-order', startAt: '2026-10-24T09:00', endAt: '2026-10-24T12:00', requirementIds: ['RQ-101', 'RQ-102'], createdBy: '张明', createdAt: '2026-10-23 18:20' },
    { id: 'REL-102', name: 'v2.4 正式发布', iterationId: 'it-24', projectId: 'p-order', startAt: '2026-10-24T20:00', endAt: '2026-10-24T23:00', requirementIds: ['RQ-103', 'RQ-111'], createdBy: '张明', createdAt: '2026-10-24 09:10' },
    { id: 'REL-103', name: 'v2.4 预发布验证', iterationId: 'it-24', projectId: 'p-order', startAt: '2026-10-23T20:00', endAt: '2026-10-23T22:00', requirementIds: ['RQ-112', 'RQ-113'], createdBy: '陈晨', createdAt: '2026-10-23 15:30' }
  ];
  const DEMO_NOW = '2026-10-24T10:30';

  const NOTIFICATIONS = [
    { id: 'n-2', title: 'T-203 等待审批', desc: 'Coding Agent 已完成代码修改与单测', time: '22 分钟前', route: '#/agents', tone: 'info' },
    { id: 'n-3', title: 'order-api 延迟超过 SLO', desc: 'p95 528ms，持续 10 分钟', time: '1 小时前', route: '#/observability', tone: 'danger' }
  ];

  const RELEASE_STATUS_RANK = { 进行中: 0, 未开始: 1, 已结束: 2 };

  function releaseStatus(release) {
    const now = new Date(DEMO_NOW).getTime();
    const start = new Date(release.startAt).getTime();
    const end = new Date(release.endAt).getTime();
    if (now < start) return '未开始';
    if (now > end) return '已结束';
    return '进行中';
  }

  function formatDateTime(value) {
    return String(value || '').replace('T', ' ');
  }

  function releaseWindow(release) {
    return `${formatDateTime(release.startAt)} ~ ${formatDateTime(release.endAt)}`;
  }

  function releaseRequirementSummary(release) {
    const ids = release.requirementIds || [];
    const preview = ids.slice(0, 2).map(esc).join('、');
    return `<span class="tag">${ids.length} 个</span><span class="release-req-ids">${preview}${ids.length > 2 ? ` +${ids.length - 2}` : ''}</span>`;
  }

  function sortedReleases(iterationId) {
    return RELEASES
      .filter((item) => item.iterationId === iterationId)
      .slice()
      .sort((a, b) => {
        const rank = (RELEASE_STATUS_RANK[releaseStatus(a)] ?? 9) - (RELEASE_STATUS_RANK[releaseStatus(b)] ?? 9);
        return rank || a.startAt.localeCompare(b.startAt);
      });
  }

  /* ---------------- state ---------------- */
  const DEFAULT_NAV = [
    { id: 'workspace', label: '工作台', route: '#/workspace', visible: true },
    { id: 'projects', label: '项目空间', route: '#/projects', visible: true },
    { id: 'app-center', label: '应用中心', route: '#/app-center', visible: true },
    { id: 'raw-requirements', label: '原始需求', route: '#/raw-requirements', visible: true }
  ];

  const state = {
    route: location.hash || '#/projects',
    projectId: 'p-order',
    iterationId: 'it-24',
    env: 'prod',
    timeRange: '7d',
    reqTab: 'list',
    agentTab: 'board',
    reqPage: 1,
    reqIdFilter: '',
    reqTitleFilter: '',
    reqStatusFilter: 'all',
    reqPriorityFilter: 'all',
    reqOwnerFilter: 'all',
    reqAppFilter: 'all',
    reqReleaseFilter: 'all',
    reqUpdatedFilter: '',
    defectPage: 1,
    defectIdFilter: '',
    defectTitleFilter: '',
    defectSeverityFilter: 'all',
    defectStatusFilter: 'all',
    defectPriorityFilter: 'all',
    defectOwnerFilter: 'all',
    defectReqFilter: 'all',
    defectUpdatedFilter: '',
    defectSeq: 207,
    pipelineTab: 'services',
    servicePipelineTab: 'mr',
    pipelineTypeFilter: 'all',
    pipelineRunFilter: 'all',
    pipelineServicePage: 1,
    pipelineRunPage: 1,
    pipelineTimers: {},
    repoTab: 'code',
    repoFile: 'README.md',
    repoBranch: 'main',
    mrTab: 'overview',
    mrDetailId: null,
    mrLoad: { key: null, status: 'idle', error: null, fetchedAt: null, seq: 0, promise: null },
    mrData: null,
    mrLineComposer: null,
    mrRequestSeq: 0,
    preview: {
      taskId: null,
      status: 'idle',
      reason: '',
      headSha: '',
      openedAt: null,
      lastActiveAt: null,
      idleMs: 30 * 60 * 1000,
      maxMs: 8 * 60 * 60 * 1000,
      buildTimer: null,
      idleTimer: null,
      maxTimer: null,
      mode: 'standalone',
      device: 'desktop',
      buildLog: [],
      error: '',
      nextBuildError: '',
      stale: false
    },
    knowledgeTab: 'project',
    knowledgeSearch: '',
    knowledgeType: 'all',
    knowledgeReq: 'all',
    knowledgeSource: 'all',
    docSeq: 6,
    docBaseline: null,
    docHistory: [],
    docRedo: [],
    docPreviewTimer: null,
    docForceSnapshot: false,
    docSaveTimers: {},
    pendingDocRoute: null,
    pendingProjectSwitch: null,
    docContext: null,
    docLeaveApproved: false,
    membersPage: 1,
    membersTab: 'members',
    capSearch: '',
    capRisk: 'all',
    policyVersion: 12,
    mcpTool: 'CAP-002',
    adminPage: 'users',
    obsProject: 'all',
    obsTab: 'overview',
    obsView: 'delivery',
    traceProject: 'all',
    traceAgent: 'all',
    traceStatus: 'all',
    traceSearch: '',
    traceView: 'full',
    tracePage: 1,
    apiTab: 'list',
    apiSearch: '',
    apiAppFilter: 'all',
    apiServiceFilter: 'all',
    apiMethodFilter: 'all',
    apiEnvFilter: 'all',
    apiChangeSearch: '',
    apiChangeAppFilter: 'all',
    apiChangeServiceFilter: 'all',
    apiChangeTypeFilter: 'all',
    apiChangeIterationFilter: 'all',
    apiChangeBreakingOnly: false,
    apiServicePage: 1,
    apiEndpointPage: 1,
    apiChangePage: 1,
    testTab: 'catalog',
    testSearch: '',
    testIterationFilter: 'current',
    testRequirementFilter: 'all',
    testAppFilter: 'all',
    testServiceFilter: 'all',
    testTypeFilter: 'all',
    testResultFilter: 'all',
    testView: 'requirement',
    testPlanSelections: {},
    testCasePage: 1,
    testIndexPage: 1,
    auditSearch: '',
    navConfig: DEFAULT_NAV.map((item) => ({ ...item })),
    releaseSeq: 103,
    notificationsRead: false,
    pendingReqId: null,
    pendingTaskId: null,
    taskReturn: 'agents',
    taskAutoScroll: true,
    pendingAppId: null,
    overlayReturnFocus: null,
    toastSeq: 0,
    auditSeq: 1100,
    commentSeq: 203,
    historySeq: 308,
    reqSeq: 120,
    taskSeq: 210,
    pipelineSeq: 9950,
    userSeq: 11,
    projectSeq: 4,
    iterationSeq: 26
  };

  let taskTimers = [];
  function clearTaskTimers() {
    taskTimers.forEach((timer) => clearTimeout(timer));
    taskTimers = [];
  }

  /* ---------------- lookup helpers ---------------- */
  const projectById = (id) => PROJECTS.find((item) => item.id === id);
  const iterationById = (id) => ITERATIONS.find((item) => item.id === id);
  const appById = (id) => APPS.find((item) => item.id === id);
  const userById = (id) => USERS.find((item) => item.id === id);
  const taskById = (id) => TASKS.find((item) => item.id === id);
  const requirementById = (id) => REQUIREMENTS.find((item) => item.id === id);
  const defectById = (id) => DEFECTS.find((item) => item.id === id);
  const capabilityById = (id) => CAPABILITIES.find((item) => item.id === id);
  const projectIterations = (projectId) => ITERATIONS.filter((item) => item.projectId === projectId);
  const projectRequirements = (projectId) => REQUIREMENTS.filter((item) => item.projectId === projectId);
  const iterationRequirements = (iterationId) => REQUIREMENTS.filter((item) => item.iterationId === iterationId);
  const iterationDefects = (iterationId) => DEFECTS.filter((item) => item.iterationId === iterationId);
  const projectTasks = (projectId) => TASKS.filter((item) => item.projectId === projectId);
  const repoById = (id) => REPOS.find((item) => item.id === id);
  const releaseById = (id) => RELEASES.find((item) => item.id === id);
  const iterationReleases = (iterationId) => RELEASES.filter((item) => item.iterationId === iterationId);
  const requirementRelease = (reqId) => RELEASES.find((release) => (release.requirementIds || []).includes(reqId)) || null;
  const projectApps = (projectId) => APPS.filter((item) => item.projectId === projectId);
  const projectPipelines = (projectId) => PIPELINES.filter((item) => item.projectId === projectId);
  const serviceById = (id) => appById(id);
  const serviceMeta = (id) => SERVICE_META[id] || null;
  const serviceApplication = (id) => APPLICATIONS.find((application) => application.serviceIds.includes(id)) || null;
  const apiById = (id) => API_ENDPOINTS.find((item) => item.id === id);
  const apiContractFor = (serviceId) => API_SERVICE_CONTRACTS.find((item) => item.serviceId === serviceId);
  const projectApiContracts = (projectId) => API_SERVICE_CONTRACTS.filter((item) => item.projectId === projectId);
  const projectApiEndpoints = (projectId) => API_ENDPOINTS.filter((item) => item.projectId === projectId);
  const projectApiChanges = (projectId) => API_CHANGES.filter((item) => item.projectId === projectId);
  const projectApplications = (projectId) => APPLICATIONS.filter((item) => item.projectId === projectId);
  const testPlanById = (id) => TEST_PLANS.find((item) => item.id === id);
  const testCaseById = (id) => TEST_CASES.find((item) => item.id === id);
  const projectTestPlans = (projectId) => TEST_PLANS.filter((item) => item.projectId === projectId);
  const projectTestCases = (projectId) => TEST_CASES.filter((item) => item.projectId === projectId);
  const requirementTestPlans = (requirementId) => TEST_PLANS
    .filter((item) => item.requirementId === requirementId)
    .slice()
    .sort((a, b) => b.version - a.version || String(b.generatedAt).localeCompare(String(a.generatedAt)));
  const testCasesForPlan = (planId) => TEST_CASES.filter((item) => item.planId === planId);
  function selectedTestPlan(requirementId) {
    const plans = requirementTestPlans(requirementId);
    if (!plans.length) return null;
    const selected = state.testPlanSelections[requirementId];
    return plans.find((plan) => plan.id === selected) || plans.find((plan) => plan.status === 'current') || plans[0];
  }
  const testSourceTask = (item) => (item?.sourceTaskId ? taskById(item.sourceTaskId) : null);
  const pipelineRunById = (id) => PIPELINES.find((item) => item.id === id);
  const serviceRuns = (serviceId, type = null) => PIPELINES.filter((item) => item.serviceId === serviceId && (!type || item.type === type));
  const latestServiceRun = (serviceId, type) => serviceRuns(serviceId, type)[0] || null;
  const projectRepos = (projectId) => REPOS.filter((item) => item.projectId === projectId);
  const projectMrs = (projectId) => MRS.filter((item) => item.projectId === projectId);
  const projectDocs = (projectId) => DOCS.filter((item) => item.projectId === projectId);
  const docById = (id) => DOCS.find((item) => item.id === id);
  const docTypeOptions = ['需求规格', '方案设计', '测试方案', '运行手册', '其他'];
  let docSearchPointerDown = false;
  const currentProject = () => projectById(state.projectId) || PROJECTS[0];
  const currentIteration = () => iterationById(state.iterationId) || projectIterations(state.projectId)[0] || ITERATIONS[0];

  function resetRequirementFilters() {
    state.reqPage = 1;
    state.reqIdFilter = '';
    state.reqTitleFilter = '';
    state.reqStatusFilter = 'all';
    state.reqPriorityFilter = 'all';
    state.reqOwnerFilter = 'all';
    state.reqAppFilter = 'all';
    state.reqReleaseFilter = 'all';
    state.reqUpdatedFilter = '';
  }

  function resetDefectFilters() {
    state.defectPage = 1;
    state.defectIdFilter = '';
    state.defectTitleFilter = '';
    state.defectSeverityFilter = 'all';
    state.defectStatusFilter = 'all';
    state.defectPriorityFilter = 'all';
    state.defectOwnerFilter = 'all';
    state.defectReqFilter = 'all';
    state.defectUpdatedFilter = '';
  }

  function resetKnowledgeFilters() {
    state.knowledgeSearch = '';
    state.knowledgeType = 'all';
    state.knowledgeReq = 'all';
    state.knowledgeSource = 'all';
  }

  function resetApiFilters() {
    state.apiTab = 'list';
    state.apiSearch = '';
    state.apiAppFilter = 'all';
    state.apiServiceFilter = 'all';
    state.apiMethodFilter = 'all';
    state.apiEnvFilter = 'all';
    state.apiChangeSearch = '';
    state.apiChangeAppFilter = 'all';
    state.apiChangeServiceFilter = 'all';
    state.apiChangeTypeFilter = 'all';
    state.apiChangeIterationFilter = 'all';
    state.apiChangeBreakingOnly = false;
    state.apiServicePage = 1;
    state.apiEndpointPage = 1;
    state.apiChangePage = 1;
  }

  function resetTestFilters() {
    state.testSearch = '';
    state.testIterationFilter = 'current';
    state.testRequirementFilter = 'all';
    state.testAppFilter = 'all';
    state.testServiceFilter = 'all';
    state.testTypeFilter = 'all';
    state.testResultFilter = 'all';
    state.testCasePage = 1;
    state.testIndexPage = 1;
  }

  function resetTestState() {
    resetTestFilters();
    state.testView = 'requirement';
    state.testPlanSelections = {};
  }

  function iterationStats(iterationId) {
    const items = iterationRequirements(iterationId);
    return {
      total: items.length,
      ready: items.filter((item) => item.ready || item.status === '发布').length,
      deferred: items.filter((item) => item.deferredTo).length,
      blocked: items.filter((item) => !item.ready && !item.deferredTo && item.status !== '发布').length
    };
  }

  /* ---------------- routes ---------------- */
  const ROUTES = {
    '#/workspace': { module: 'workspace', page: 'placeholder', title: '工作台', placeholder: true },
    '#/projects': { module: 'projects', page: 'projects', sidebar: 'none', title: '项目空间' },
    '#/members': { module: 'projects', page: 'members', sidebar: 'project', title: '团队管理' },
    '#/requirements': { module: 'projects', page: 'requirements', sidebar: 'project', title: '需求管理' },
    '#/agents': { module: 'projects', page: 'agents', sidebar: 'project', title: 'Agent 任务' },
    '#/code': { module: 'projects', page: 'code', sidebar: 'project', title: '代码仓' },
    '#/knowledge': { module: 'projects', page: 'knowledge', sidebar: 'project', title: '知识库' },
    '#/pipelines': { module: 'projects', page: 'pipelines', sidebar: 'project', title: '流水线' },
    '#/apis': { module: 'projects', page: 'apis', sidebar: 'project', title: 'API 目录' },
    '#/apis/': { module: 'projects', page: 'apis', sidebar: 'project', title: 'API 目录' },
    '#/apis/changes': { module: 'projects', page: 'apis', sidebar: 'project', title: 'API 变更记录' },
    '#/apis/changes/': { module: 'projects', page: 'apis', sidebar: 'project', title: 'API 变更记录' },
    '#/tests': { module: 'projects', page: 'tests', sidebar: 'project', title: '测试用例目录' },
    '#/tests/': { module: 'projects', page: 'tests', sidebar: 'project', title: '测试用例目录' },
    '#/tests/coverage': { module: 'projects', page: 'tests', sidebar: 'project', title: '验收覆盖' },
    '#/tests/coverage/': { module: 'projects', page: 'tests', sidebar: 'project', title: '验收覆盖' },
    '#/runtime': { module: 'projects', page: 'runtime', sidebar: 'project', title: '应用运行' },
    '#/observability': { module: 'projects', page: 'observability', sidebar: 'project', title: '可观测' },
    '#/observability/traces': { module: 'projects', page: 'observability', sidebar: 'project', title: 'Agent 执行记录' },
    '#/admin/users': { module: 'admin', page: 'adminUsers', sidebar: 'admin', title: '用户与角色' },
    '#/admin/environments': { module: 'admin', page: 'adminEnvs', sidebar: 'admin', title: '环境与配额' },
    '#/admin/flags': { module: 'admin', page: 'adminFlags', sidebar: 'admin', title: '功能开关' },
    '#/admin/audit': { module: 'admin', page: 'adminAudit', sidebar: 'admin', title: '审计日志' },
    '#/admin/release': { module: 'admin', page: 'adminRelease', sidebar: 'admin', title: '平台发布' },
    '#/app-center': { module: 'app-center', page: 'placeholder', title: '应用中心', placeholder: true },
    '#/raw-requirements': { module: 'raw-requirements', page: 'placeholder', title: '原始需求', placeholder: true }
  };

  function moduleForRoute(route) {
    if (route.startsWith('#/workspace')) return 'workspace';
    if (route.startsWith('#/app-center')) return 'app-center';
    if (route.startsWith('#/raw-requirements')) return 'raw-requirements';
    if (route.startsWith('#/admin')) return 'admin';
    return 'projects';
  }

  const taskIdFromRoute = () => {
    const match = state.route.match(/^#\/tasks\/([^/?#]+)/);
    return match ? decodeURIComponent(match[1]) : null;
  };

  const taskPreviewRouteInfo = () => {
    const match = state.route.match(/^#\/tasks\/([^/?#]+)\/preview\/?$/);
    if (!match) return null;
    try {
      return { taskId: decodeURIComponent(match[1]) };
    } catch (error) {
      return null;
    }
  };

  const taskTraceRouteInfo = () => {
    const match = state.route.match(/^#\/tasks\/([^/?#]+)\/trace\/?$/);
    if (!match) return null;
    try {
      return { taskId: decodeURIComponent(match[1]) };
    } catch (error) {
      return null;
    }
  };

  function syncTaskProject() {
    const taskId = taskIdFromRoute();
    const task = taskId ? taskById(taskId) : null;
    if (!task) return null;
    state.projectId = task.projectId;
    state.iterationId = projectById(task.projectId)?.iterationId || state.iterationId;
    return task;
  }

  const repoRouteInfo = () => {
    const match = state.route.match(/^#\/code\/([^/?#]+)(?:\/mrs\/([^/?#]+))?/);
    if (!match) return null;
    return { repoId: decodeURIComponent(match[1]), mrNumber: match[2] ? decodeURIComponent(match[2]) : null };
  };

  function syncRepoProject() {
    const info = repoRouteInfo();
    const repo = info ? repoById(info.repoId) : null;
    if (!repo) return null;
    state.projectId = repo.projectId;
    state.iterationId = projectById(repo.projectId)?.iterationId || state.iterationId;
    return repo;
  }

  const apiRouteInfo = () => {
    const projectMatch = state.route.match(/^#\/projects\/([^/?#]+)\/apis\/([^/?#]+)\/?$/);
    if (projectMatch) {
      try {
        return { projectId: decodeURIComponent(projectMatch[1]), apiId: decodeURIComponent(projectMatch[2]) };
      } catch (error) {
        return null;
      }
    }
    const match = state.route.match(/^#\/apis\/([^/?#]+)\/?$/);
    if (!match) return null;
    try {
      const apiId = decodeURIComponent(match[1]);
      return apiId === 'changes' ? null : { projectId: null, apiId };
    } catch (error) {
      return null;
    }
  };

  const isApiChangesRoute = () => state.route === '#/apis/changes' || state.route === '#/apis/changes/';

  function syncApiProject() {
    const info = apiRouteInfo();
    const endpoint = info ? apiById(info.apiId) : null;
    if (!endpoint) return null;
    if (info.projectId && endpoint.projectId !== info.projectId) return null;
    state.projectId = info.projectId || endpoint.projectId;
    state.iterationId = projectById(state.projectId)?.iterationId || state.iterationId;
    return endpoint;
  }

  const testCaseRouteInfo = () => {
    const projectMatch = state.route.match(/^#\/projects\/([^/?#]+)\/tests\/cases\/([^/?#]+)\/?$/);
    if (projectMatch) {
      try {
        return { projectId: decodeURIComponent(projectMatch[1]), caseId: decodeURIComponent(projectMatch[2]) };
      } catch (error) {
        return null;
      }
    }
    const match = state.route.match(/^#\/tests\/cases\/([^/?#]+)\/?$/);
    if (!match) return null;
    try {
      return { projectId: null, caseId: decodeURIComponent(match[1]) };
    } catch (error) {
      return null;
    }
  };

  const isTestCoverageRoute = () => state.route === '#/tests/coverage' || state.route === '#/tests/coverage/';
  const isTestsRoute = () => state.route === '#/tests' || state.route === '#/tests/' || state.route.startsWith('#/tests/') || !!testCaseRouteInfo();

  function syncTestProject() {
    const info = testCaseRouteInfo();
    const testCase = info ? testCaseById(info.caseId) : null;
    if (!testCase) return null;
    if (info.projectId && testCase.projectId !== info.projectId) return null;
    state.projectId = info.projectId || testCase.projectId;
    state.iterationId = projectById(state.projectId)?.iterationId || state.iterationId;
    return testCase;
  }

  const docRouteInfo = () => {
    const match = state.route.match(/^#\/knowledge\/(?:(global)\/)?([^/?#]+)(\/edit)?\/?$/);
    if (!match) return null;
    let docId;
    try {
      docId = decodeURIComponent(match[2]);
    } catch (error) {
      return null;
    }
    return { scope: match[1] ? 'global' : 'project', docId, edit: !!match[3] };
  };

  const isKnowledgeRoute = () => state.route === '#/knowledge' || state.route === '#/knowledge/' || state.route.startsWith('#/knowledge/');

  function pipelineRouteInfo() {
    const match = state.route.match(/^#\/pipelines\/(service|runs)\/([^/?#]+)\/?$/);
    if (!match) return null;
    try {
      return { kind: match[1], id: decodeURIComponent(match[2]) };
    } catch (error) {
      return { kind: match[1], id: null };
    }
  }

  function syncPipelineProject() {
    const info = pipelineRouteInfo();
    if (!info) return null;
    const entity = info.kind === 'service' ? serviceById(info.id) : pipelineRunById(info.id);
    const projectId = entity?.projectId;
    if (!projectId || !projectById(projectId)) return null;
    state.projectId = projectId;
    state.iterationId = projectById(projectId)?.iterationId || state.iterationId;
    return entity;
  }

  function syncDocProject() {
    const info = docRouteInfo();
    if (!info || info.scope === 'global' || info.edit) return null;
    const doc = docById(info.docId);
    if (!doc) return null;
    state.projectId = doc.projectId;
    state.iterationId = projectById(doc.projectId)?.iterationId || state.iterationId;
    return doc;
  }

  /* ---------------- shell rendering ---------------- */
  function pageTitleForRoute() {
    if (taskPreviewRouteInfo()) return '任务预览';
    if (taskIdFromRoute()) return 'Agent 任务';
    if (repoRouteInfo()) return '代码仓';
    if (isKnowledgeRoute()) return '知识库';
    if (pipelineRouteInfo()) return '流水线';
    if (testCaseRouteInfo()) return '用例详情';
    if (isTestCoverageRoute()) return '验收覆盖';
    if (isTestsRoute()) return '测试用例目录';
    if (apiRouteInfo()) return '接口详情';
    if (isApiChangesRoute()) return 'API 变更记录';
    return ROUTES[state.route]?.title || '项目空间';
  }

  function renderTopbar() {
    document.title = `${pageTitleForRoute()} · AI DevOps`;
    const active = moduleForRoute(state.route);
    $('#topnav').innerHTML = state.navConfig
      .filter((item) => item.visible)
      .map((item) => `<button class="nav-item ${item.id === active ? 'active' : ''}" type="button" data-action="nav" data-route="${item.route}" ${item.id === active ? 'aria-current="page"' : ''}>${esc(item.label)}</button>`)
      .join('');
    $('#notif-badge').classList.toggle('hidden', state.notificationsRead);
  }

  function renderSidebar() {
    syncTaskProject();
    syncRepoProject();
    syncDocProject();
    syncPipelineProject();
    syncApiProject();
    syncTestProject();
    const isPipelineRoute = state.route === '#/pipelines' || state.route.startsWith('#/pipelines/');
    const meta = taskIdFromRoute()
      ? ROUTES['#/agents']
      : (repoRouteInfo() ? ROUTES['#/code'] : (isKnowledgeRoute() ? ROUTES['#/knowledge'] : (isPipelineRoute ? ROUTES['#/pipelines'] : (isTestsRoute() ? ROUTES['#/tests'] : (apiRouteInfo() ? ROUTES['#/apis'] : (ROUTES[state.route] || ROUTES['#/projects']))))));
    const sidebar = $('#sidebar');
    const shell = $('#shell');
    if (meta.placeholder || meta.sidebar === 'none' || (meta.sidebar === 'project' && !PROJECTS.length)) {
      sidebar.innerHTML = '';
      shell.classList.add('no-sidebar');
      return;
    }
    shell.classList.remove('no-sidebar');
    if (meta.sidebar === 'project') sidebar.innerHTML = projectSidebar(meta.page);
    else if (meta.sidebar === 'admin') sidebar.innerHTML = adminSidebar(meta.page);
    else sidebar.innerHTML = '';
  }

  function projectSidebar(page) {
    const project = currentProject();
    const iteration = currentIteration();
    const requirementCount = iteration ? iterationRequirements(iteration.id).length : 0;
    const items = [
      { page: 'requirements', label: '需求管理', icon: 'layers', route: '#/requirements' },
      { page: 'agents', label: 'Agent 任务', icon: 'bot', route: '#/agents' },
      { page: 'code', label: '代码仓', icon: 'code', route: '#/code' },
      { page: 'apis', label: 'API', icon: 'plug', route: '#/apis' },
      { page: 'tests', label: '测试', icon: 'shield', route: '#/tests' },
      { page: 'knowledge', label: '知识库', icon: 'file', route: '#/knowledge' },
      { page: 'pipelines', label: '流水线', icon: 'pipe', route: '#/pipelines' },
      { page: 'observability', label: '可观测', icon: 'chart', route: '#/observability' },
      { page: 'members', label: '团队管理', icon: 'users', route: '#/members' }
    ];
    return `
      <button class="project-switch" type="button" data-action="project-switch">
        <span class="project-avatar" style="background:${project.color}1a;color:${project.color}">${esc(project.code.slice(0, 2))}</span>
        <span class="project-meta"><b>${esc(project.name)}</b><small>${esc(project.code)} · ${esc(project.owner)}</small></span>
        <span class="chev">▾</span>
      </button>
      <div class="side-label">项目空间</div>
      ${items.map((item) => `
        <button class="side-item ${item.page === page ? 'active' : ''}" type="button" data-action="nav" data-route="${item.route}">
          <span class="side-icon">${icon(item.icon, 15)}</span><span>${esc(item.label)}</span>
          ${item.page === 'requirements' && requirementCount ? `<span class="side-badge">${requirementCount}</span>` : ''}
        </button>`).join('')}
    `;
  }

  function adminSidebar(page) {
    const items = [
      { page: 'adminUsers', label: '用户与角色', icon: 'users', route: '#/admin/users' },
      { page: 'adminEnvs', label: '环境与配额', icon: 'server', route: '#/admin/environments' },
      { page: 'adminFlags', label: '功能开关', icon: 'settings', route: '#/admin/flags' },
      { page: 'adminAudit', label: '审计日志', icon: 'audit', route: '#/admin/audit' },
      { page: 'adminRelease', label: '平台发布', icon: 'rocket', route: '#/admin/release' }
    ];
    return `
      <div class="side-label" style="margin-top:2px;">平台管理</div>
      ${items.map((item) => `
        <button class="side-item ${item.page === page ? 'active' : ''}" type="button" data-action="nav" data-route="${item.route}">
          <span class="side-icon">${icon(item.icon, 15)}</span><span>${esc(item.label)}</span>
        </button>`).join('')}
      <div class="side-foot"><b>平台单环境</b>平台自身不复制 test/prod；升级采用金丝雀 + 快速回滚。</div>
    `;
  }

  function renderMain(metaArg) {
    syncTaskProject();
    syncRepoProject();
    syncDocProject();
    syncPipelineProject();
    syncApiProject();
    syncTestProject();
    const meta = metaArg || ROUTES[state.route] || ROUTES['#/projects'];
    const main = $('#main');
    const scroll = window.scrollY;
    const isTaskPage = !!taskIdFromRoute();
    clearTaskTimers();
    main.innerHTML = renderPage(meta);
    const fillMain = isTaskPage ? false : (meta.page === 'requirements' && ['list', 'defects'].includes(state.reqTab)) || meta.page === 'agents' || meta.page === 'tests' || meta.page === 'pipelines' || meta.page === 'apis' || meta.page === 'members' || meta.page === 'observability' || !!apiRouteInfo() || !!testCaseRouteInfo() || (pipelineRouteInfo()?.kind === 'runs');
    main.classList.toggle('main-fill', fillMain);
    $('#shell')?.classList.toggle('shell-fill', fillMain);
    main.classList.toggle('main-task', isTaskPage);
    main.classList.remove('page-in');
    void main.offsetWidth;
    main.classList.add('page-in');
    if (state.pendingReqId) {
      const id = state.pendingReqId;
      state.pendingReqId = null;
      openRequirementDrawer(id);
    } else if (state.pendingTaskId) {
      const id = state.pendingTaskId;
      state.pendingTaskId = null;
      openTaskDrawer(id);
    } else if (state.pendingAppId) {
      const id = state.pendingAppId;
      state.pendingAppId = null;
      openAppDrawer(id);
    }
    if (isTaskPage) initTaskDetailPage();
    if (scroll > 0) window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }

  function render() {
    renderTopbar();
    renderSidebar();
    renderMain();
    closeDropdowns();
  }

  function renderPage(meta) {
    if (!PROJECTS.length && meta.module === 'projects') return renderProjects();
    const repoInfo = repoRouteInfo();
    if (repoInfo) return repoInfo.mrNumber ? renderMrDetail(repoInfo.repoId, repoInfo.mrNumber) : renderRepoDetail(repoInfo.repoId);
    if (state.route === '#/knowledge/') return renderKnowledge();
    const docInfo = docRouteInfo();
    if (docInfo) return renderDocRoute(docInfo);
    if (state.route.startsWith('#/knowledge/')) return renderDocNotFound({ scope: state.route.startsWith('#/knowledge/global') ? 'global' : 'project' });
    const pipelineInfo = pipelineRouteInfo();
    if (pipelineInfo) {
      if (pipelineInfo.kind === 'service') return renderServicePipelines(pipelineInfo.id);
      const run = pipelineRunById(pipelineInfo.id);
      return run ? renderPipelineRunDetail(run.id) : renderPipelineNotFound();
    }
    if (state.route.startsWith('#/pipelines/')) return renderPipelineNotFound('流水线地址无效');
    const apiInfo = apiRouteInfo();
    if (apiInfo) return renderApiDetail(apiInfo.apiId, apiInfo.projectId);
    const testInfo = testCaseRouteInfo();
    if (testInfo) return renderTestCaseDetail(testInfo.caseId, testInfo.projectId);
    const taskPreviewInfo = taskPreviewRouteInfo();
    if (taskPreviewInfo) return renderTaskPreview(taskPreviewInfo.taskId);
    const taskId = taskIdFromRoute();
    if (taskId) return renderTaskDetail(taskId);
    switch (meta.page) {
      case 'projects': return renderProjects();
      case 'members': return renderMembers();
      case 'requirements': return renderRequirements();
      case 'agents': return renderAgents();
      case 'code': return renderCode();
      case 'knowledge': return renderKnowledge();
      case 'pipelines': return renderPipelines();
      case 'apis': return renderApis();
      case 'tests': return renderTests();
      case 'runtime': return renderRuntime();
      case 'observability': return renderObservability();
      case 'adminUsers': return renderAdminUsers();
      case 'adminEnvs': return renderAdminEnvs();
      case 'adminFlags': return renderAdminFlags();
      case 'adminAudit': return renderAdminAudit();
      case 'adminRelease': return renderAdminRelease();
      case 'placeholder': return renderPlaceholder(meta);
      default: return renderProjects();
    }
  }

  /* ---------------- pages: projects ---------------- */
  function renderProjects() {
    const hasProjects = PROJECTS.length > 0;
    return `
      ${hasProjects ? `<div class="project-grid">
        ${PROJECTS.map((item) => projectCard(item)).join('')}
        <button class="project-new-card" type="button" data-action="new-project">
          <span class="project-new-icon">${icon('plus', 20)}</span>
          <b>新建项目</b>
          <small>初始化项目空间、首个迭代与项目成员</small>
        </button>
      </div>` : `<div class="empty">
        <div class="empty-icon">${icon('grid', 30)}</div>
        <h2>还没有项目</h2>
        <p>创建第一个项目，初始化项目空间、首个迭代与项目成员。</p>
        <button class="btn btn-primary" type="button" data-action="new-project">${icon('plus', 14)} 新建项目</button>
      </div>`}
    `;
  }

  function projectCard(project) {
    const iteration = iterationById(project.iterationId);
    const stats = iteration ? iterationStats(iteration.id) : { total: 0, ready: 0, deferred: 0, blocked: 0 };
    const progressValue = stats.total ? Math.round((stats.ready / stats.total) * 100) : 0;
    return `<article class="card project-card" data-action="open-project" data-id="${project.id}">
      <div class="project-card-head">
        <span class="project-avatar" style="background:${project.color}1a;color:${project.color}">${esc(project.code.slice(0, 2))}</span>
        <div><b>${esc(project.name)}</b><small>${esc(project.code)} · ${esc(project.owner)}</small></div>
        <span style="margin-left:auto;">${pill(project.status)}</span>
      </div>
      <p class="project-card-desc">${esc(project.desc)}</p>
      <div class="project-card-progress">
        <div class="project-card-progress-meta"><span>${esc(iteration ? iteration.name : '暂无迭代')}</span><span class="faint">${stats.ready}/${stats.total}</span></div>
        ${progress(progressValue)}
      </div>
      <div class="project-card-stats">
        <span>健康度 <b>${project.health}%</b></span>
        <span>需求 <b>${stats.total}</b></span>
        <span>阻塞 <b>${stats.blocked}</b></span>
        <span class="dot success project-card-health" aria-hidden="true"></span>
      </div>
      <div class="project-card-meta">
        <span>${icon('clock', 11)} 创建于 ${esc(project.createdAt || '—')}</span>
        <span>${icon('users', 11)} ${project.members.length} 名成员</span>
      </div>
      <div class="project-card-footer">
        <button class="project-card-open" type="button" data-action="open-project" data-id="${project.id}">进入项目 →</button>
        <button class="btn btn-ghost btn-xs project-card-release" type="button" data-action="release-project" data-id="${project.id}">${icon('trash', 12)} 释放项目</button>
      </div>
    </article>`;
  }

  /* ---------------- pages: members ---------------- */
  function renderMembers() {
    const project = currentProject();
    const members = project.members
      .map((member) => ({ ...member, user: userById(member.userId) }))
      .filter((member) => member.user);
    const managerCount = members.filter((member) => ['Owner', 'Maintainer'].includes(member.role)).length;
    const mfaMissing = members.filter((member) => member.user.mfa !== '已启用').length;
    const month = nowDate().slice(0, 7);
    const newThisMonth = members.filter((member) => String(member.joinedAt || '').startsWith(month)).length;
    const sortedMembers = [...members].sort((a, b) => {
      const ownerDelta = Number(b.role === 'Owner') - Number(a.role === 'Owner');
      if (ownerDelta) return ownerDelta;
      return String(b.joinedAt || '').localeCompare(String(a.joinedAt || ''));
    });
    const pageSize = 5;
    const totalPages = Math.max(1, Math.ceil(sortedMembers.length / pageSize));
    const currentPage = Math.min(Math.max(1, state.membersPage || 1), totalPages);
    state.membersPage = currentPage;
    const pageMembers = sortedMembers.slice((currentPage - 1) * pageSize, currentPage * pageSize);
    const changes = AUDIT
      .filter((item) => item.detail?.projectId === project.id && ['添加项目成员', '调整成员角色', '移除项目成员'].includes(item.action))
      .slice(0, 6);
    const activeTab = state.membersTab === 'roles' ? 'roles' : 'members';
    state.membersTab = activeTab;
    return `<div class="members-page">
      <h1 class="sr-only">团队管理</h1>
      <div class="tabs">
        <button class="tab ${activeTab === 'members' ? 'active' : ''}" type="button" role="tab" aria-selected="${activeTab === 'members'}" data-action="members-tab" data-tab="members">成员管理<span class="tab-count">${members.length}</span></button>
        <button class="tab ${activeTab === 'roles' ? 'active' : ''}" type="button" role="tab" aria-selected="${activeTab === 'roles'}" data-action="members-tab" data-tab="roles">角色与变更</button>
      </div>
      ${activeTab === 'members' ? `
      ${summaryStrip([
        { label: '成员总数', value: String(members.length), meta: '项目级 RBAC · 一人一号' },
        { label: '管理角色', value: String(managerCount), meta: 'Owner / Maintainer' },
        { label: '未启用 MFA', value: String(mfaMissing), meta: mfaMissing ? '建议尽快启用' : '全部已启用' },
        { label: '本月加入', value: String(newThisMonth), meta: '按加入时间统计' }
      ])}
      <section class="card">
        <div class="card-head"><div><div class="card-title">项目成员</div><div class="card-sub">成员加入后立即获得项目权限；Owner 不可被移除</div></div><div class="card-actions"><span class="tag">${icon('users', 11)} ${members.length} 名成员</span><button class="btn btn-primary btn-sm" type="button" data-action="add-member">${icon('plus', 13)} 添加成员</button></div></div>
        <div class="card-body" style="padding-top:12px;">
          <div class="table-wrap member-table"><table>
            <thead><tr><th>成员</th><th>项目角色</th><th>平台角色</th><th>MFA</th><th>加入项目</th><th>操作</th></tr></thead>
            <tbody>${pageMembers.map((member) => {
              const user = member.user;
              const isOwner = member.role === 'Owner';
              return `<tr>
                <td><div class="cell-main">${avatar(user.name, user.color, true)}<div><b>${esc(user.name)}</b><small>@${esc(user.username)} · ${esc(user.email)}</small></div></div></td>
                <td>${isOwner
                  ? `<div class="flex" style="gap:6px;">${rolePill('Owner')}<span class="faint" style="font-size:10px;">项目负责人</span></div>`
                  : `<select class="select role-select" data-action="member-role" data-id="${user.id}" aria-label="调整 ${esc(user.name)} 的项目角色">${PROJECT_ROLES.map((role) => `<option value="${role}" ${role === member.role ? 'selected' : ''}>${role}</option>`).join('')}</select>`}</td>
                <td><span class="tag">${esc(user.role)}</span></td>
                <td>${pill(user.mfa === '已启用' ? '已启用' : '未启用')}</td>
                <td class="nowrap">${esc(member.joinedAt || '—')}</td>
                <td>${isOwner ? '<span class="muted">—</span>' : `<button class="btn btn-ghost btn-xs" type="button" data-action="remove-member" data-id="${user.id}">移除</button>`}</td>
              </tr>`;
            }).join('')}</tbody>
          </table></div>
          <div class="pagination">
            <span class="pagination-info">共 ${members.length} 名成员 · 第 ${currentPage} / ${totalPages} 页</span>
            <div class="pagination-controls">
              <button class="page-btn" type="button" data-action="members-page" data-page="${currentPage - 1}" ${currentPage === 1 ? 'disabled' : ''}>上一页</button>
              ${Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => `<button class="page-btn ${page === currentPage ? 'active' : ''}" type="button" data-action="members-page" data-page="${page}">${page}</button>`).join('')}
              <button class="page-btn" type="button" data-action="members-page" data-page="${currentPage + 1}" ${currentPage === totalPages ? 'disabled' : ''}>下一页</button>
            </div>
          </div>
        </div>
      </section>
      ` : `
      <div class="grid grid-main">
        ${card('角色权限说明', '项目级角色；平台管理员拥有跨项目权限', `<div class="table-wrap"><table class="role-matrix">
          <thead><tr><th>权限</th><th>Owner</th><th>Maintainer</th><th>Developer</th><th>Viewer</th><th>Auditor</th></tr></thead>
          <tbody>
            ${[['查看项目', '✓', '✓', '✓', '✓', '✓'], ['需求管理', '✓', '✓', '✓', '—', '—'], ['代码与流水线', '✓', '✓', '✓', '—', '—'], ['成员管理', '✓', '✓', '—', '—', '—'], ['发起发布', '✓', '✓', '—', '—', '—'], ['审批发布', '✓', '—', '—', '—', '—'], ['审计查看', '—', '—', '—', '—', '✓']].map((row) => `<tr>${row.map((cell, index) => index === 0 ? `<td>${esc(cell)}</td>` : `<td><span class="${cell === '✓' ? 'check' : 'dash'}">${cell}</span></td>`).join('')}</tr>`).join('')}
          </tbody>
        </table></div>`, '<button class="btn btn-outline btn-sm" type="button" data-action="toast" data-msg="成员权限以平台虚拟账号为准；所有变更写入审计">权限说明</button>')}
        ${card('最近成员变更', '仅当前项目；完整记录见平台审计', `<div class="activity-list">${changes.length ? changes.map((item) => `<div class="activity-item">
          <span class="activity-icon">${icon('users', 12)}</span>
          <div class="activity-copy"><b>${esc(item.action)} · ${esc(item.detail?.member || '—')}</b><small>${esc(item.detail?.after?.role || item.detail?.before?.role || '—')} · ${esc(item.time)}</small></div>
        </div>`).join('') : '<div class="empty-table">暂无成员变更</div>'}</div>`, '<button class="card-link" type="button" data-action="nav" data-route="#/admin/audit">全部审计</button>')}
      </div>
      `}
      <p class="hint">Owner 唯一且不可移除；添加成员只能选择已有平台虚拟账号。角色变更与移除操作会写入审计，演示数据刷新后恢复。</p>
    </div>`;
  }

  /* ---------------- pages: requirements ---------------- */
  function renderRequirements() {
    const iteration = currentIteration();
    const stats = iterationStats(iteration.id);
    const allReqs = iterationRequirements(iteration.id);
    const idQuery = state.reqIdFilter.trim().toLowerCase();
    const titleQuery = state.reqTitleFilter.trim().toLowerCase();
    const updatedQuery = state.reqUpdatedFilter.trim().toLowerCase();
    const reqs = allReqs.filter((item) => {
      const matchesId = !idQuery || item.id.toLowerCase().includes(idQuery);
      const matchesTitle = !titleQuery || item.title.toLowerCase().includes(titleQuery);
      const matchesStatus = state.reqStatusFilter === 'all' || item.status === state.reqStatusFilter;
      const matchesPriority = state.reqPriorityFilter === 'all' || item.priority === state.reqPriorityFilter;
      const matchesOwner = state.reqOwnerFilter === 'all' || item.owner === state.reqOwnerFilter;
      const matchesApp = state.reqAppFilter === 'all' || (item.apps || []).includes(state.reqAppFilter);
      const linkedRelease = requirementRelease(item.id);
      const matchesRelease = state.reqReleaseFilter === 'all' || (state.reqReleaseFilter === 'none' ? !linkedRelease : linkedRelease?.id === state.reqReleaseFilter);
      const matchesUpdated = !updatedQuery || String(item.updated).toLowerCase().includes(updatedQuery);
      return matchesId && matchesTitle && matchesStatus && matchesPriority && matchesOwner && matchesApp && matchesRelease && matchesUpdated;
    });
    const ownerOptions = [...new Set(allReqs.map((item) => item.owner))];
    const appOptions = [...new Set(allReqs.flatMap((item) => item.apps || []))];
    const releaseOptions = iterationReleases(iteration.id);
    const defectCount = iterationDefects(iteration.id).length;
    const activeTab = ['list', 'defects', 'plan'].includes(state.reqTab) ? state.reqTab : 'list';
    state.reqTab = activeTab;
    const tabs = [
      { id: 'list', label: '需求列表', count: stats.total },
      { id: 'defects', label: '缺陷单', count: defectCount },
      { id: 'plan', label: '发布管理' }
    ];
    return `
      <div class="req-page ${activeTab === 'list' || activeTab === 'defects' ? 'req-page-fill' : ''}">
        <h1 class="sr-only">需求管理</h1>
        <div class="tabs">
          ${tabs.map((tab) => `<button class="tab ${activeTab === tab.id ? 'active' : ''}" type="button" data-action="req-tab" data-tab="${tab.id}">${tab.label}${tab.count == null ? '' : `<span class="tab-count">${tab.count}</span>`}</button>`).join('')}
        </div>
        ${activeTab === 'list' ? requirementListView(reqs, ownerOptions, appOptions, releaseOptions) : activeTab === 'defects' ? defectListView(iteration) : releaseManagementView(iteration)}
      </div>
    `;
  }

  function requirementListView(reqs, owners, apps, releases) {
    const statusOptions = [['all', '全部'], ['分析', '分析'], ['设计', '设计'], ['开发', '开发'], ['测试', '测试'], ['发布', '发布']];
    const priorityOptions = [['all', '全部'], ['P0', 'P0'], ['P1', 'P1'], ['P2', 'P2'], ['P3', 'P3']];
    const pageSize = 10;
    const totalPages = Math.max(1, Math.ceil(reqs.length / pageSize));
    const currentPage = Math.min(Math.max(1, state.reqPage || 1), totalPages);
    state.reqPage = currentPage;
    const pageReqs = reqs.slice((currentPage - 1) * pageSize, currentPage * pageSize);
    return `<section class="card">
      <div class="card-body" style="padding-bottom:14px;">
        <div class="flex" style="flex-wrap:wrap;gap:10px;margin-bottom:10px;">
          <button class="btn btn-primary btn-sm" type="button" data-action="new-requirement">${icon('plus', 14)} 新建需求</button>
          <button class="card-link" style="margin-left:auto;" type="button" data-action="reset-req-filters">重置筛选</button>
        </div>
        <div class="table-wrap req-table-wrap">
          <table class="req-table">
            <colgroup><col style="width:96px"><col><col style="width:112px"><col style="width:106px"><col style="width:112px"><col style="width:140px"><col style="width:200px"><col style="width:96px"><col style="width:58px"></colgroup>
            <thead>
              <tr><th>需求编号</th><th>需求标题</th><th>状态</th><th>优先级</th><th>责任人</th><th>应用</th><th>发布</th><th>更新</th><th></th></tr>
              <tr class="req-filter-row">
                <th><input id="req-id-filter" class="input" type="search" value="${esc(state.reqIdFilter)}" placeholder="编号" autocomplete="off" aria-label="按需求编号筛选"></th>
                <th><input id="req-title-filter" class="input" type="search" value="${esc(state.reqTitleFilter)}" placeholder="输入标题查询" autocomplete="off" aria-label="按需求标题筛选"></th>
                <th><select id="req-status-filter" class="select" data-action="req-status-filter" aria-label="按状态筛选">${statusOptions.map(([value, label]) => `<option value="${value}" ${state.reqStatusFilter === value ? 'selected' : ''}>${label}</option>`).join('')}</select></th>
                <th><select id="req-priority-filter" class="select" data-action="req-priority-filter" aria-label="按优先级筛选">${priorityOptions.map(([value, label]) => `<option value="${value}" ${state.reqPriorityFilter === value ? 'selected' : ''}>${label}</option>`).join('')}</select></th>
                <th><select id="req-owner-filter" class="select" data-action="req-owner-filter" aria-label="按责任人筛选"><option value="all">全部</option>${owners.map((owner) => `<option value="${esc(owner)}" ${state.reqOwnerFilter === owner ? 'selected' : ''}>${esc(owner)}</option>`).join('')}</select></th>
                <th><select id="req-app-filter" class="select" data-action="req-app-filter" aria-label="按应用筛选"><option value="all">全部</option>${apps.map((app) => `<option value="${esc(app)}" ${state.reqAppFilter === app ? 'selected' : ''}>${esc(app)}</option>`).join('')}</select></th>
                <th><select id="req-release-filter" class="select" data-action="req-release-filter" aria-label="按发布筛选"><option value="all" ${state.reqReleaseFilter === 'all' ? 'selected' : ''}>全部</option><option value="none" ${state.reqReleaseFilter === 'none' ? 'selected' : ''}>未关联</option>${releases.map((release) => `<option value="${release.id}" ${state.reqReleaseFilter === release.id ? 'selected' : ''}>${esc(release.name)}</option>`).join('')}</select></th>
                <th><input id="req-updated-filter" class="input" type="search" value="${esc(state.reqUpdatedFilter)}" placeholder="更新时间" autocomplete="off" aria-label="按更新时间筛选"></th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              ${pageReqs.length ? pageReqs.map((item) => {
                const linkedRelease = requirementRelease(item.id);
                const releaseDisplay = linkedRelease ? `${linkedRelease.name} (${releaseWindow(linkedRelease)})` : '未关联';
                return `<tr class="row-click" data-action="open-req" data-id="${item.id}" tabindex="0">
                <td><span class="cell-id">${esc(item.id)}</span></td>
                <td><div class="cell-main"><b>${esc(item.title)}</b>${item.deferredTo ? `<small>延期至 ${esc(item.deferredTo === 'backlog' ? 'Backlog' : iterationById(item.deferredTo)?.version || item.deferredTo)}</small>` : ''}</div></td>
                <td><div class="flex" style="gap:5px;flex-wrap:wrap;">${pill(item.status)}${item.deferredTo ? '<span class="tag">已延期</span>' : ''}</div></td>
                <td>${priorityPill(item.priority)}</td>
                <td><div class="cell-main"><span class="avatar-sm">${esc(item.owner.slice(0, 1))}</span><span>${esc(item.owner)}</span></div></td>
                <td><div class="flex" style="gap:4px;flex-wrap:wrap;">${(item.apps || []).map((app) => `<span class="tag">${esc(app)}</span>`).join('') || '<span class="faint">—</span>'}</div></td>
                <td><div class="release-cell"><div class="release-select-wrap ${linkedRelease ? '' : 'unset'}"><span class="release-select-display" title="${esc(releaseDisplay)}">${esc(releaseDisplay)}</span><span class="release-select-chevron">▾</span><select class="req-release-select" data-action="req-release-select" data-id="${item.id}" aria-label="关联发布"><option value="" ${!linkedRelease ? 'selected' : ''}>未关联</option>${releases.map((release) => `<option value="${release.id}" ${linkedRelease?.id === release.id ? 'selected' : ''}>${esc(release.name)} (${esc(releaseWindow(release))})</option>`).join('')}</select></div></div></td>
                <td class="nowrap">${esc(item.updated)}</td>
                <td><div class="cell-actions">${!item.ready && !item.deferredTo ? `<button class="btn btn-ghost btn-xs" type="button" data-action="defer-req" data-id="${item.id}">延期</button>` : ''}<span class="muted">→</span></div></td>
              </tr>`;
              }).join('') : `<tr><td colspan="9">${emptyTable('当前筛选下没有需求')}</td></tr>`}
            </tbody>
          </table>
        </div>
        <div class="pagination">
          <span class="pagination-info">共 ${reqs.length} 条需求 · 第 ${currentPage} / ${totalPages} 页</span>
          <div class="pagination-controls">
            <button class="page-btn" type="button" data-action="req-page" data-page="${currentPage - 1}" ${currentPage === 1 ? 'disabled' : ''}>上一页</button>
            ${Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => `<button class="page-btn ${page === currentPage ? 'active' : ''}" type="button" data-action="req-page" data-page="${page}">${page}</button>`).join('')}
            <button class="page-btn" type="button" data-action="req-page" data-page="${currentPage + 1}" ${currentPage === totalPages ? 'disabled' : ''}>下一页</button>
          </div>
        </div>
      </div>
    </section>`;
  }

  const defectSeverityPill = (severity) => `<span class="pill ${severity === '致命' || severity === '严重' ? 'danger' : severity === '一般' ? 'warning' : 'neutral'}">${esc(severity)}</span>`;
  const defectStatusPill = (status) => `<span class="pill ${status === '处理中' ? 'info' : status === '待验证' ? 'warning' : status === '已关闭' ? 'success' : 'neutral'}">${esc(status)}</span>`;

  function defectListView(iteration) {
    const allDefects = iterationDefects(iteration.id);
    const idQuery = state.defectIdFilter.trim().toLowerCase();
    const titleQuery = state.defectTitleFilter.trim().toLowerCase();
    const updatedQuery = state.defectUpdatedFilter.trim().toLowerCase();
    const defects = allDefects.filter((item) => {
      const matchesId = !idQuery || item.id.toLowerCase().includes(idQuery);
      const matchesTitle = !titleQuery || `${item.title} ${item.desc}`.toLowerCase().includes(titleQuery);
      const matchesSeverity = state.defectSeverityFilter === 'all' || item.severity === state.defectSeverityFilter;
      const matchesStatus = state.defectStatusFilter === 'all' || item.status === state.defectStatusFilter;
      const matchesPriority = state.defectPriorityFilter === 'all' || item.priority === state.defectPriorityFilter;
      const matchesOwner = state.defectOwnerFilter === 'all' || item.owner === state.defectOwnerFilter;
      const matchesReq = state.defectReqFilter === 'all' || (state.defectReqFilter === 'none' ? !item.requirementId : item.requirementId === state.defectReqFilter);
      const matchesUpdated = !updatedQuery || String(item.updated).toLowerCase().includes(updatedQuery);
      return matchesId && matchesTitle && matchesSeverity && matchesStatus && matchesPriority && matchesOwner && matchesReq && matchesUpdated;
    });
    const severityOptions = [['all', '全部'], ['致命', '致命'], ['严重', '严重'], ['一般', '一般'], ['轻微', '轻微']];
    const statusOptions = [['all', '全部'], ['待处理', '待处理'], ['处理中', '处理中'], ['待验证', '待验证'], ['已关闭', '已关闭']];
    const priorityOptions = [['all', '全部'], ['P0', 'P0'], ['P1', 'P1'], ['P2', 'P2'], ['P3', 'P3']];
    const ownerOptions = [...new Set([
      ...allDefects.map((item) => item.owner),
      ...(currentProject().members || []).map((member) => userById(member.userId)?.name).filter(Boolean)
    ])];
    const requirementOptions = projectRequirements(iteration.projectId);
    const pageSize = 10;
    const totalPages = Math.max(1, Math.ceil(defects.length / pageSize));
    const currentPage = Math.min(Math.max(1, state.defectPage || 1), totalPages);
    state.defectPage = currentPage;
    const pageDefects = defects.slice((currentPage - 1) * pageSize, currentPage * pageSize);
    return `<section class="card">
      <div class="card-body" style="padding-bottom:14px;">
        <div class="flex" style="flex-wrap:wrap;gap:10px;margin-bottom:10px;">
          <button class="btn btn-primary btn-sm" type="button" data-action="new-defect">${icon('plus', 14)} 新建缺陷</button>
          <button class="card-link" style="margin-left:auto;" type="button" data-action="reset-defect-filters">重置筛选</button>
        </div>
        <div class="table-wrap req-table-wrap">
          <table class="req-table defect-table">
            <colgroup><col style="width:96px"><col><col style="width:100px"><col style="width:98px"><col style="width:82px"><col style="width:112px"><col style="width:220px"><col style="width:90px"><col style="width:58px"></colgroup>
            <thead>
              <tr><th>缺陷编号</th><th>缺陷标题</th><th>严重程度</th><th>状态</th><th>优先级</th><th>责任人</th><th>关联需求</th><th>更新</th><th></th></tr>
              <tr class="req-filter-row">
                <th><input id="defect-id-filter" class="input" type="search" value="${esc(state.defectIdFilter)}" placeholder="编号" autocomplete="off" aria-label="按缺陷编号筛选"></th>
                <th><input id="defect-title-filter" class="input" type="search" value="${esc(state.defectTitleFilter)}" placeholder="输入标题或描述查询" autocomplete="off" aria-label="按缺陷标题筛选"></th>
                <th><select id="defect-severity-filter" class="select" data-action="defect-severity-filter" aria-label="按严重程度筛选">${severityOptions.map(([value, label]) => `<option value="${value}" ${state.defectSeverityFilter === value ? 'selected' : ''}>${label}</option>`).join('')}</select></th>
                <th><select id="defect-status-filter" class="select" data-action="defect-status-filter" aria-label="按状态筛选">${statusOptions.map(([value, label]) => `<option value="${value}" ${state.defectStatusFilter === value ? 'selected' : ''}>${label}</option>`).join('')}</select></th>
                <th><select id="defect-priority-filter" class="select" data-action="defect-priority-filter" aria-label="按优先级筛选">${priorityOptions.map(([value, label]) => `<option value="${value}" ${state.defectPriorityFilter === value ? 'selected' : ''}>${label}</option>`).join('')}</select></th>
                <th><select id="defect-owner-filter" class="select" data-action="defect-owner-filter" aria-label="按责任人筛选"><option value="all">全部</option>${ownerOptions.map((owner) => `<option value="${esc(owner)}" ${state.defectOwnerFilter === owner ? 'selected' : ''}>${esc(owner)}</option>`).join('')}</select></th>
                <th><select id="defect-req-filter" class="select" data-action="defect-req-filter" aria-label="按关联需求筛选"><option value="all">全部</option><option value="none" ${state.defectReqFilter === 'none' ? 'selected' : ''}>未关联</option>${requirementOptions.map((req) => `<option value="${req.id}" ${state.defectReqFilter === req.id ? 'selected' : ''}>${esc(req.id)} · ${esc(req.title)}</option>`).join('')}</select></th>
                <th><input id="defect-updated-filter" class="input" type="search" value="${esc(state.defectUpdatedFilter)}" placeholder="更新时间" autocomplete="off" aria-label="按更新时间筛选"></th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              ${pageDefects.length ? pageDefects.map((item) => {
                const req = item.requirementId ? requirementById(item.requirementId) : null;
                return `<tr class="row-click" data-action="open-defect" data-id="${item.id}" tabindex="0">
                  <td><span class="cell-id">${esc(item.id)}</span></td>
                  <td><div class="cell-main defect-title-cell"><b>${esc(item.title)}</b><small>报告人 ${esc(item.reporter)} · 创建于 ${esc(item.createdAt)}</small></div></td>
                  <td>${defectSeverityPill(item.severity)}</td>
                  <td>${defectStatusPill(item.status)}</td>
                  <td>${priorityPill(item.priority)}</td>
                  <td><div class="cell-main"><span class="avatar-sm">${esc(item.owner.slice(0, 1))}</span><span>${esc(item.owner)}</span></div></td>
                  <td>${req ? `<div class="defect-req-cell"><span class="tag">${esc(req.id)}</span><span class="defect-req-title" title="${esc(req.title)}">${esc(req.title)}</span></div>` : '<span class="faint">未关联</span>'}</td>
                  <td class="nowrap">${esc(item.updated)}</td>
                  <td><span class="muted">→</span></td>
                </tr>`;
              }).join('') : `<tr><td colspan="9">${emptyTable('当前筛选下没有缺陷')}</td></tr>`}
            </tbody>
          </table>
        </div>
        <div class="pagination">
          <span class="pagination-info">共 ${defects.length} 条缺陷 · 第 ${currentPage} / ${totalPages} 页</span>
          <div class="pagination-controls">
            <button class="page-btn" type="button" data-action="defect-page" data-page="${currentPage - 1}" ${currentPage === 1 ? 'disabled' : ''}>上一页</button>
            ${Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => `<button class="page-btn ${page === currentPage ? 'active' : ''}" type="button" data-action="defect-page" data-page="${page}">${page}</button>`).join('')}
            <button class="page-btn" type="button" data-action="defect-page" data-page="${currentPage + 1}" ${currentPage === totalPages ? 'disabled' : ''}>下一页</button>
          </div>
        </div>
      </div>
    </section>`;
  }

  function agentTaskBoardView() {
    const tasks = projectTasks(state.projectId);
    const columns = [
      { label: '排队中', statuses: ['排队中'], tone: 'neutral' },
      { label: '运行中', statuses: ['运行中'], tone: 'info' },
      { label: '待确认', statuses: ['待确认', '待审批', '待修改'], tone: 'warning' },
      { label: '已完成', statuses: ['成功'], tone: 'success' },
      { label: '失败', statuses: ['失败', '已取消', '已中止'], tone: 'danger' }
    ];
    return `<div class="task-board">
      <div class="kanban task-kanban">
        ${columns.map((column) => {
          const items = tasks.filter((task) => column.statuses.includes(task.status));
          return `<div class="kanban-col task-col">
            <div class="kanban-head"><span class="dot ${column.tone}"></span><b>${column.label}</b><span class="kanban-count">${items.length}</span></div>
            ${items.length ? items.map((task) => taskBoardCard(task)).join('') : '<div class="kanban-empty">暂无任务</div>'}
          </div>`;
        }).join('')}
      </div>
    </div>`;
  }

  const REQUIREMENT_STATUS_TASKS = {
    分析: { agent: '需求分析', type: '需求分析' },
    设计: { agent: '方案设计', type: '方案设计' },
    开发: { agent: 'Coding', type: '需求开发' },
    测试: { agent: '测试生成', type: '测试生成' },
    发布: { agent: '发布审批', type: '发布审批' }
  };

  function taskOwner(task) {
    const requirement = task.requirementId ? requirementById(task.requirementId) : null;
    if (requirement?.owner) return requirement.owner;
    if (task.owner) return task.owner;
    return projectById(task.projectId)?.owner || '—';
  }

  function createTaskFromRequirement(req, status) {
    const mapping = REQUIREMENT_STATUS_TASKS[status];
    if (!mapping) return null;
    const time = nowTime();
    const task = {
      id: `T-${++state.taskSeq}`,
      title: `${mapping.type} · ${req.title}`,
      agent: mapping.agent,
      type: mapping.type,
      projectId: req.projectId,
      requirementId: req.id,
      owner: req.owner,
      status: '排队中',
      progress: 0,
      started: '—',
      duration: '—',
      tokens: '0',
      steps: 0,
      updated: time,
      summary: `需求 ${req.id} 状态变更为「${status}」，系统自动创建${mapping.type}任务，等待 Agent worker。`,
      tools: [],
      logs: `[${time}] task created by requirement status change\n[${time}] requirement ${req.id} → ${status}\n[${time}] waiting for agent worker`,
      diff: null
    };
    TASKS.unshift(task);
    req.taskId = task.id;
    audit('自动创建 Agent 任务', task.id, '成功', { agent: mapping.agent, projectId: req.projectId, requirementId: req.id, trigger: `需求状态 → ${status}` });
    return task;
  }

  function taskBoardCard(task) {
    return `<article class="kanban-card task-card" data-action="open-task-page" data-id="${task.id}" tabindex="0" role="button">
      <div class="task-card-top"><span class="task-type">${icon('bot', 11)} ${esc(task.type || task.agent)}</span>${pill(task.status)}</div>
      <b>${esc(task.title)}</b>
      <div class="task-card-agent">${icon('bot', 11)} ${esc(task.agent)}${task.requirementId ? ` · ${esc(task.requirementId)}` : ''}</div>
      <div class="task-card-owner">${icon('users', 11)}<span>责任人 ${esc(taskOwner(task))}</span></div>
      <div class="task-card-foot"><span>${esc(task.updated)}</span><span>${task.steps} steps · ${esc(task.tokens)} tokens</span></div>
    </article>`;
  }

  function releaseManagementView(iteration) {
    const releases = sortedReleases(iteration.id);
    const rows = releases.map((release) => {
      const status = releaseStatus(release);
      return `<tr class="row-click" data-action="open-release" data-id="${release.id}" tabindex="0">
        <td><div class="cell-main"><b>${esc(release.name)}</b><small>${esc(release.id)}</small></div></td>
        <td class="nowrap"><span class="release-window">${esc(releaseWindow(release))}</span></td>
        <td>${pill(status)}</td>
        <td><div class="release-req-cell">${releaseRequirementSummary(release)}</div></td>
        <td>${esc(release.createdBy)}</td>
        <td><button class="btn btn-ghost btn-xs" type="button" data-action="open-release" data-id="${release.id}">查看</button></td>
      </tr>`;
    }).join('');
    return `<div class="release-manage">
      <div class="release-manage-head">
        <div><div class="section-title">发布管理</div><div class="section-sub">${esc(iteration.name)} · ${releases.length} 个发布 · 按时间段排期</div></div>
        <button class="btn btn-primary btn-sm" type="button" data-action="new-release">${icon('plus', 14)} 新建发布</button>
      </div>
      <section class="card">
        <div class="card-body" style="padding-top:12px;">
          <div class="table-wrap">
            <table>
              <thead><tr><th>发布名称</th><th>时间段</th><th>状态</th><th>关联需求</th><th>创建人</th><th>操作</th></tr></thead>
              <tbody>${rows || `<tr><td colspan="6">${emptyTable('当前迭代还没有发布，点击右上角新建发布')}</td></tr>`}</tbody>
            </table>
          </div>
        </div>
      </section>
    </div>`;
  }

  /* ---------------- pages: agents ---------------- */
  function renderAgents() {
    const tasks = projectTasks(state.projectId);
    const tabs = [{ id: 'board', label: '任务看板', count: tasks.length }];
    const activeTab = tabs.some((tab) => tab.id === state.agentTab) ? state.agentTab : 'board';
    state.agentTab = activeTab;
    return `<div class="agents-page">
      <h1 class="sr-only">Agent 任务</h1>
      ${tabsWithActions(`<div class="tabs agent-tabs">
        ${tabs.map((tab) => `<button class="tab ${activeTab === tab.id ? 'active' : ''}" type="button" data-action="agent-tab" data-tab="${tab.id}">${tab.label}${tab.count == null ? '' : `<span class="tab-count">${tab.count}</span>`}</button>`).join('')}
      </div>`, `<button class="btn btn-primary" type="button" data-action="new-task">${icon('plus', 14)} 新建任务</button>`)}
      ${activeTab === 'board' ? agentTaskBoardView() : ''}
    </div>`;
  }

  /* ---------------- pages: task detail ---------------- */
  function ensureTaskView(task) {
    if (task._events) return task;
    const view = TASK_VIEWS[task.id] || buildDefaultTaskView(task);
    task._events = (view.events || []).map((event) => ({ ...event }));
    task._files = view.files || [];
    task._chat = [];
    task._visibleEvents = task.status === '运行中' ? Math.min(4, task._events.length) : task._events.length;
    return task;
  }

  function buildDefaultTaskView(task) {
    const events = [{
      type: 'system',
      time: task.started === '—' ? task.updated : task.started,
      content: `任务 ${task.id} 已创建 · ${task.type || task.agent}`
    }];
    if (task.status === '排队中') {
      events.push({ type: 'system', time: task.updated, content: '等待 Agent worker 与沙箱资源。' });
    } else {
      if (task.summary) events.push({ type: 'message', role: 'assistant', time: task.started, content: task.summary });
      (task.tools || []).forEach((tool) => {
        events.push({ type: 'tool', time: task.updated, name: tool.name, args: '', status: tool.status, duration: '—', result: tool.meta });
      });
      if (task.diff) {
        events.push({ type: 'file', time: task.updated, path: '代码变更', additions: task.diff.additions, deletions: task.diff.deletions });
      }
      events.push({ type: 'system', time: task.updated, content: `任务状态：${task.status}` });
    }
    return { files: [], events };
  }

  function taskType(task) {
    return task.type || task.agent;
  }

  const PREVIEW_TASK_TYPES = ['需求开发', '缺陷修复', '流水线修复'];

  function taskPreviewMeta(task) {
    if (!task) return { eligible: false, ready: false, live: false, active: false };
    const runnable = PREVIEW_TASK_TYPES.includes(taskType(task));
    const ready = runnable && ['待审批', '待确认', '成功'].includes(task.status);
    const live = runnable && task.status === '运行中';
    return { eligible: runnable && (ready || live), ready, live, active: previewIsActiveFor(task.id) };
  }

  function previewIsActiveFor(taskId) {
    return state.preview.taskId === taskId && ['building', 'running'].includes(state.preview.status);
  }

  function previewHeadFor(task) {
    return task?.previewHead || 'a1f3c9e';
  }

  function previewTask() {
    return state.preview.taskId ? taskById(state.preview.taskId) : null;
  }

  const isPreviewRoute = (taskId) => taskPreviewRouteInfo()?.taskId === taskId;

  function formatPreviewDuration(ms) {
    const total = Math.max(0, Math.ceil(Number(ms) / 1000));
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    return h ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}` : `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function previewReasonLabel(reason) {
    return ({ manual: '手动关闭', idle: '空闲超时', logout: '退出登录', switched: '切换任务', max: '达到最长寿命', build_failed: '构建失败' })[reason] || '已关闭';
  }

  function previewStatusPill(status) {
    if (status === 'running') return '<span class="pill success">运行中</span>';
    if (status === 'building') return '<span class="pill info">构建中</span>';
    if (status === 'error') return '<span class="pill danger">构建失败</span>';
    if (status === 'closed') return '<span class="pill neutral">已关闭</span>';
    return '<span class="pill neutral">未打开</span>';
  }

  function previewAppFor(task) {
    if (task.id === 'T-203') return { title: task.previewTitle || '订单状态机可视化', app: task.previewApp || 'order-web', html: renderOrderStatePreview() };
    if (task.id === 'T-902') return { title: task.previewTitle || 'Order Worker 运行健康', app: task.previewApp || 'order-worker', html: renderWorkerHealthPreview() };
    return { title: task.previewTitle || task.title, app: task.previewApp || 'demo-app', html: renderGenericPreviewApp(task) };
  }

  function previewUrlFor(mode, app) {
    return mode === 'shell' ? `https://base.example/apps/${app.app}` : 'http://127.0.0.1:5173/';
  }

  function clearPreviewTimers() {
    const preview = state.preview;
    if (preview.buildTimer) clearTimeout(preview.buildTimer);
    if (preview.idleTimer) clearInterval(preview.idleTimer);
    if (preview.maxTimer) clearTimeout(preview.maxTimer);
    preview.buildTimer = null;
    preview.idleTimer = null;
    preview.maxTimer = null;
  }

  function tickPreview() {
    if (state.preview.status !== 'running') return;
    const now = Date.now();
    const idleLeft = state.preview.idleMs - (now - state.preview.lastActiveAt);
    const maxLeft = state.preview.maxMs - (now - state.preview.openedAt);
    if (maxLeft <= 0) { closePreview('max'); return; }
    if (idleLeft <= 0) { closePreview('idle'); return; }
    const countdown = document.querySelector('#preview-countdown');
    if (countdown) countdown.textContent = `空闲 ${formatPreviewDuration(idleLeft)} 后自动关闭 · 最长 ${formatPreviewDuration(maxLeft)}`;
  }

  function startPreviewTimers() {
    clearPreviewTimers();
    state.preview.idleTimer = setInterval(tickPreview, 1000);
    state.preview.maxTimer = setTimeout(() => closePreview('max'), Math.max(0, state.preview.maxMs));
    tickPreview();
  }

  function startPreview(taskId, options = {}) {
    const task = taskById(taskId);
    const meta = taskPreviewMeta(task);
    if (!task || !meta.ready) { toast('该任务暂不可预览。', 'warning'); return false; }
    const current = state.preview;
    if (current.taskId && current.taskId !== taskId && ['building', 'running'].includes(current.status)) {
      closePreview('switched', { silent: true, render: false });
      toast('单用户仅允许 1 个预览沙箱，已关闭上一个预览。', 'info', '预览已切换');
    }
    clearPreviewTimers();
    const failMessage = current.nextBuildError || '';
    const fail = !!failMessage || !!options.failBuild;
    state.preview = {
      ...state.preview,
      taskId,
      status: 'building',
      reason: '',
      headSha: previewHeadFor(task),
      openedAt: Date.now(),
      lastActiveAt: Date.now(),
      mode: options.mode || state.preview.mode || 'standalone',
      device: options.device || state.preview.device || 'desktop',
      buildLog: [
        `[preview] hydrate snapshot ${task.id} @ ${previewHeadFor(task)}`,
        '[preview] pnpm install --frozen-lockfile',
        '[preview] pnpm build',
        '[preview] go build ./...',
        '[preview] starting web:5173 server:8080',
        '[preview] waiting for health checks...'
      ],
      error: '',
      nextBuildError: '',
      stale: false
    };
    if (isPreviewRoute(taskId)) renderMain();
    state.preview.buildTimer = setTimeout(() => {
      if (state.preview.taskId !== taskId || state.preview.status !== 'building') return;
      state.preview.buildTimer = null;
      if (fail) {
        state.preview.status = 'error';
        state.preview.error = failMessage || '构建失败：order-web 类型检查未通过（演示）。';
        state.preview.buildLog.push(`[preview] ERROR ${state.preview.error}`);
        state.preview.buildLog.push('[preview] preview aborted; sandbox stopped');
        state.preview.reason = 'build_failed';
        if (isPreviewRoute(taskId)) renderMain();
        toast('预览构建失败，请查看日志。', 'error', '构建失败');
        return;
      }
      state.preview.status = 'running';
      state.preview.openedAt = Date.now();
      state.preview.lastActiveAt = Date.now();
      state.preview.buildLog.push('[preview] health check /healthz 200');
      state.preview.buildLog.push('[preview] preview ready · token issued · idle 30m / max 8h');
      startPreviewTimers();
      if (isPreviewRoute(taskId) || taskIdFromRoute() === taskId) renderMain();
      toast('预览已就绪。', 'success', '预览运行中');
    }, options.fast ? 350 : 1100);
    return true;
  }

  function closePreview(reason = 'manual', options = {}) {
    const taskId = state.preview.taskId;
    const wasActive = ['building', 'running', 'error'].includes(state.preview.status);
    clearPreviewTimers();
    state.preview.status = 'closed';
    state.preview.reason = reason;
    if (wasActive && taskId) audit('关闭预览沙箱', taskId, '成功', { after: { reason } });
    if (wasActive && !options.silent) {
      toast(`预览沙箱已关闭（${previewReasonLabel(reason)}）。`, reason === 'idle' || reason === 'max' ? 'warning' : 'info', '预览已关闭');
    }
    if (options.render !== false && taskId && (isPreviewRoute(taskId) || taskIdFromRoute() === taskId)) renderMain();
  }

  function resetPreviewIdle() {
    if (state.preview.status !== 'running') return;
    state.preview.lastActiveAt = Date.now();
    tickPreview();
  }

  function setPreviewMode(mode) {
    if (!['standalone', 'shell'].includes(mode)) return;
    state.preview.mode = mode;
    const frame = document.querySelector('.preview-frame');
    if (frame) frame.dataset.mode = mode;
    document.querySelectorAll('[data-action="preview-mode"]').forEach((button) => button.classList.toggle('active', button.dataset.mode === mode));
    const url = document.querySelector('#preview-url');
    const task = previewTask();
    if (url && task) url.textContent = previewUrlFor(mode, previewAppFor(task));
  }

  function setPreviewDevice(device) {
    if (!['desktop', 'mobile'].includes(device)) return;
    state.preview.device = device;
    document.querySelector('.preview-frame')?.classList.toggle('is-mobile', device === 'mobile');
    document.querySelectorAll('[data-action="preview-device"]').forEach((button) => button.classList.toggle('active', button.dataset.device === device));
  }

  function openPreviewInNewTab() {
    const task = previewTask();
    if (!task || state.preview.status !== 'running') return;
    const app = previewAppFor(task);
    const blob = new Blob([app.html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const win = window.open(url, '_blank');
    if (!win) { URL.revokeObjectURL(url); toast('浏览器拦截了新标签，请允许弹窗。', 'warning'); return; }
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    toast('已在新标签打开预览（演示）。', 'info');
  }

  function markPreviewStaleForTask(taskId) {
    if (state.preview.taskId === taskId && ['building', 'running'].includes(state.preview.status)) {
      state.preview.stale = true;
      if (isPreviewRoute(taskId)) renderMain();
    }
  }

  function openTaskPreview(taskId) {
    const task = taskById(taskId);
    const meta = taskPreviewMeta(task);
    if (!task || !meta.ready) { toast('该任务暂不可预览。', 'warning'); return; }
    startPreview(taskId);
    navigate(`#/tasks/${encodeURIComponent(taskId)}/preview`);
  }

  window.__previewSandbox = {
    getState: () => ({
      taskId: state.preview.taskId,
      status: state.preview.status,
      reason: state.preview.reason,
      idleMs: state.preview.idleMs,
      maxMs: state.preview.maxMs,
      headSha: state.preview.headSha,
      mode: state.preview.mode,
      device: state.preview.device,
      stale: state.preview.stale
    }),
    setLimits: ({ idleMs, maxMs } = {}) => {
      if (Number(idleMs) > 0) state.preview.idleMs = Number(idleMs);
      if (Number(maxMs) > 0) state.preview.maxMs = Number(maxMs);
      tickPreview();
    },
    failNextBuild: (message) => { state.preview.nextBuildError = message || '构建失败（模拟）'; },
    markStale: () => {
      state.preview.stale = true;
      if (isPreviewRoute(state.preview.taskId)) renderMain();
    },
    open: (taskId) => openTaskPreview(taskId),
    close: (reason = 'manual') => closePreview(reason)
  };

  function renderTaskDetail(taskId) {
    const task = taskById(taskId);
    if (!task) {
      return `<div class="task-page"><div class="task-page-head"><button class="task-back" type="button" data-action="back-task">← 返回任务看板</button></div><div class="empty"><h2>任务不存在</h2><p>该任务可能已被删除，或链接已失效。</p></div></div>`;
    }
    ensureTaskView(task);
    const traceTab = Boolean(taskTraceRouteInfo());
    const project = projectById(task.projectId);
    const backLabel = '返回 Agent 任务';
    const reviewable = ['待确认', '待审批'].includes(task.status);
    const retryable = ['失败', '已取消', '已中止', '待修改'].includes(task.status);
    const canStop = ['运行中', '排队中'].includes(task.status);
    const previewMeta = taskPreviewMeta(task);
    const previewActive = previewMeta.active;
    const visibleEvents = task._events.slice(0, task._visibleEvents);
    const headActions = [
      previewMeta.eligible ? (previewActive
        ? `<button class="btn btn-outline btn-sm" type="button" data-action="open-task-preview" data-id="${task.id}" title="${state.preview.stale ? '当前预览是旧版本，可重新构建' : '查看当前预览沙箱'}">${icon('play', 14)} 查看预览</button>`
        : previewMeta.ready
          ? `<button class="btn btn-outline btn-sm" type="button" data-action="open-task-preview" data-id="${task.id}" title="${state.preview.taskId && ['building', 'running'].includes(state.preview.status) ? '打开会关闭当前预览（单用户上限 1 个）' : '打开预览沙箱'}">${icon('play', 14)} 打开预览</button>`
          : `<button class="btn btn-outline btn-sm" type="button" disabled title="任务完成后可预览">${icon('clock', 14)} 预览准备中</button>`) : '',
      !traceTab && reviewable ? `<button class="btn btn-outline btn-sm" type="button" data-action="reject-task" data-id="${task.id}">要求修改</button>` : '',
      !traceTab && reviewable ? `<button class="btn btn-primary btn-sm" type="button" data-action="approve-task" data-id="${task.id}">${icon('check', 14)} 通过</button>` : '',
      !traceTab && retryable ? `<button class="btn btn-primary btn-sm" type="button" data-action="rerun-task-page" data-id="${task.id}">${icon('rotate', 14)} 重新执行</button>` : ''
    ].filter(Boolean).join('');
    return `<div class="task-page">
      <header class="task-page-head">
        <div class="task-head-main">
          <button class="task-back" type="button" data-action="back-task">← <span>${backLabel}</span></button>
          <div class="task-page-badges"><span class="task-type">${icon('bot', 12)} ${esc(taskType(task))}</span>${pill(task.status)}<span class="tag">${esc(task.agent)}</span>${task.requirementId ? `<span class="tag">${esc(task.requirementId)}</span>` : ''}${previewActive ? `<span class="tag preview-live"><span class="preview-live-dot"></span> ${state.preview.status === 'building' ? '预览构建中' : '预览运行中'}</span>` : ''}${previewMeta.ready ? '<span class="tag">预览 smoke 通过</span>' : ''}${task.pipelineRunId ? `<button class="tag pipeline-task-link" type="button" data-action="open-pipeline-run" data-id="${esc(task.pipelineRunId)}">${icon('pipe', 10)} ${esc(task.pipelineRunId)} · ${esc(task.stageName || '失败阶段')}</button>` : ''}</div>
          <h1 class="task-page-title">${esc(task.title)}</h1>
          <div class="task-page-meta">
            <span>${icon('grid', 12)} ${esc(project?.name || '—')}</span>
            <span>${icon('clock', 12)} ${esc(task.duration)}</span>
            <span>${task.steps} steps · ${esc(task.tokens)} tokens</span>
          </div>
        </div>
        <div class="task-head-actions">${headActions}</div>
      </header>
      <div class="task-page-body">
        <div class="tabs task-detail-tabs" role="tablist" aria-label="任务视图">
          <button class="tab ${traceTab ? '' : 'active'}" type="button" role="tab" aria-selected="${traceTab ? 'false' : 'true'}" data-action="task-tab" data-tab="stream" data-id="${task.id}">执行流</button>
          <button class="tab ${traceTab ? 'active' : ''}" type="button" role="tab" aria-selected="${traceTab ? 'true' : 'false'}" data-action="task-tab" data-tab="trace" data-id="${task.id}">执行记录</button>
        </div>
        ${traceTab ? renderTaskTrace(task) : `
          ${task.pipelineRunId ? `<div class="pipeline-task-safety">${icon('shield', 14)} 流水线修复任务 · 单次 15 分钟 · 不限 token · 同一失败最多 2 次；Agent 只读失败日志与仓库，可提交修复分支/MR，无 prod 凭据，不能合并、部署或审批。</div>` : ''}
          ${task._files.length ? `<details class="task-files-panel" open>
            <summary><span class="task-files-title">${icon('folder', 14)} 工作区文件</span><span class="tag">${task._files.length} 个</span><span class="muted">${task._files.filter((file) => file.status).length} 个变更</span><span class="task-files-hint">点击文件查看 Diff</span></summary>
            <div class="task-file-tree">${renderTaskFileTree(task._files, task.id)}</div>
          </details>` : ''}
          <div class="task-stream" id="task-stream">
            <div id="task-agent-events">${visibleEvents.map((event) => renderTaskEvent(event, task)).join('')}</div>
            <div id="task-chat-events">${renderTaskChat(task)}</div>
            <div id="task-stream-end" class="task-stream-indicator">${taskStreamIndicator(task)}</div>
          </div>
          <button class="task-jump-latest" id="task-jump-latest" type="button" data-action="task-jump-latest" hidden>回到最新</button>
        `}
      </div>
      ${traceTab ? '' : `<div class="task-composer">
        <div class="task-composer-box">
          <textarea id="task-chat-input" class="textarea" rows="2" maxlength="2000" placeholder="向 Agent 追问，或补充执行要求…"></textarea>
          <div class="task-composer-actions">
            <span class="task-composer-hint">Enter 发送 · Shift + Enter 换行</span>
            ${canStop ? `<button class="btn btn-outline btn-sm task-stop-btn" type="button" data-action="interrupt-task-page" data-id="${task.id}">${icon('x', 13)} 中断任务</button>` : ''}
            <button class="btn btn-primary btn-sm" type="button" data-action="send-task-message">${icon('arrow', 13)} 发送</button>
          </div>
        </div>
      </div>`}
    </div>`;
  }

  /* ---------------- agent trace ---------------- */
  const TRACE_KIND = {
    phase: { label: '阶段', icon: 'layers' },
    agent: { label: 'Agent', icon: 'bot' },
    llm: { label: 'LLM', icon: 'brain' },
    tool: { label: '工具', icon: 'cube' },
    sandbox: { label: '沙箱', icon: 'terminal' },
    file: { label: '文件', icon: 'file' },
    human: { label: '人工', icon: 'users' },
    pipeline: { label: '流水线', icon: 'pipe' },
    deploy: { label: '部署', icon: 'rocket' },
    system: { label: '系统', icon: 'clock' }
  };

  const TRACE_META = {
    'T-201': {
      waitingOn: '张明 · 分析结果确认',
      currentStep: '等待需求确认',
      human: [{ time: '10:05', actor: '系统', action: '请求确认', reason: '需求分析完成，等待发起人确认分析结果' }],
      artifacts: [{ kind: 'doc', label: '分析结果', sub: 'analysis.md · 3 个履约节点、2 个外部依赖', artifact: 'analysis', taskId: 'T-201' }]
    },
    'T-202': {
      waitingOn: '—',
      currentStep: '生成方案草稿 · 68%',
      artifacts: [{ kind: 'doc', label: '方案草稿', sub: 'design.md · 生成中', artifact: 'design', taskId: 'T-202' }]
    },
    'T-203': {
      waitingOn: '张明 · MR !128 审批',
      currentStep: '等待 MR 审批',
      human: [{ time: '09:58', actor: '系统', action: '发送审批请求', reason: 'MR !128 等待 Owner 审批' }],
      artifacts: [
        { kind: 'diff', label: '代码 Diff', sub: '4 个文件 +126 −38', taskId: 'T-203', path: 'src/order/state-machine.ts' },
        { kind: 'mr', label: 'MR !128', sub: 'feat: 订单状态机可视化 · 待评审', repo: 'repo-order-api', id: '!128' },
        { kind: 'report', label: '测试报告', sub: '24 passed · 0 failed', artifact: 'test-report', taskId: 'T-203' },
        { kind: 'preview', label: '预览环境', sub: '订单状态机可视化', taskId: 'T-203' },
        { kind: 'deploy', label: 'test 部署', sub: 'order-web · test namespace', artifact: 'deploy', taskId: 'T-203' }
      ]
    },
    'T-204': {
      waitingOn: '—',
      currentStep: '已完成',
      artifacts: [{ kind: 'report', label: '测试报告', sub: '18 条用例 · 全部通过', artifact: 'test-report', taskId: 'T-204' }]
    },
    'T-205': {
      waitingOn: '平台运维 · 能力授权',
      currentStep: '查询 Prometheus · 403 Forbidden',
      failure: {
        category: '权限/策略拒绝',
        responsibility: '平台权限配置',
        lastSuccess: '读取告警与影响范围',
        retries: 0,
        suggestions: ['为项目授予 observability.query 只读能力', '确认任务令牌 scope 包含该能力', '修复后重新执行诊断任务']
      },
      human: [{ time: '09:52', actor: '系统', action: '发送失败通知', reason: '任务因能力未授权失败，等待平台运维处理' }],
      artifacts: [{ kind: 'alert', label: '关联告警', sub: 'customer-portal · Pod 重启 3 次', alertId: 'A-02' }]
    },
    'T-207': {
      waitingOn: '—',
      currentStep: '运行单测 · 12/18 passed'
    },
    'T-209': {
      waitingOn: '陈晨 · 处理失败',
      currentStep: '测试环境验证 · 仍为全表扫描',
      failure: {
        category: '测试失败',
        responsibility: '用户代码 / 数据库迁移',
        lastSuccess: '生成索引迁移',
        retries: 1,
        suggestions: ['检查迁移在 test 库的执行权限', 'CONCURRENTLY 不能在事务中执行，调整迁移方式', '重新执行并验证 EXPLAIN 计划']
      },
      human: [{ time: '09:38', actor: '系统', action: '发送失败通知', reason: '索引迁移在 test 环境未生效，等待开发者处理' }]
    },
    'T-901': {
      waitingOn: '—',
      currentStep: '沙箱复现 · 模拟迁移锁等待',
      artifacts: [{ kind: 'pipeline', label: '流水线运行', sub: 'RUN-9912 · 验证阶段失败', runId: 'RUN-9912' }]
    },
    'T-902': {
      waitingOn: '陈晨 · 修复 MR 确认',
      currentStep: '等待修复 MR 确认',
      human: [{ time: '09:39', actor: '系统', action: '发送确认请求', reason: '修复 MR !132 已创建，等待确认' }],
      artifacts: [
        { kind: 'mr', label: 'MR !132', sub: 'fix: worker 错误率修复', repo: 'repo-order-api', id: '!132' },
        { kind: 'preview', label: '预览环境', sub: 'Order Worker 运行健康', taskId: 'T-902' },
        { kind: 'pipeline', label: '流水线运行', sub: 'RUN-9932 · 观察窗口失败', runId: 'RUN-9932' }
      ]
    },
    'T-206': { waitingOn: '调度器 · Agent worker', currentStep: '排队等待', artifacts: [] },
    'T-208': { waitingOn: '调度器 · 沙箱配额', currentStep: '排队等待', artifacts: [] }
  };

  function traceTokens(value) {
    const text = String(value == null ? '0' : value).toLowerCase().replace(/,/g, '').trim();
    if (text.endsWith('k')) return Math.round(parseFloat(text) * 1000) || 0;
    if (text.endsWith('m')) return Math.round(parseFloat(text) * 1000000) || 0;
    return Math.round(parseFloat(text)) || 0;
  }

  function traceTokenText(value) {
    const number = Number(value) || 0;
    return number >= 1000 ? `${(number / 1000).toFixed(1)}k` : String(number);
  }

  function traceCost(tokens) {
    return (Number(tokens) || 0) * 0.0015;
  }

  function traceMoney(value) {
    return `¥${(Number(value) || 0).toFixed(2)}`;
  }

  function traceToolStatus(status) {
    if (status === '失败') return '失败';
    if (status === '运行中') return '运行中';
    if (status === '未执行') return '跳过';
    return '成功';
  }

  function buildTaskTrace(task) {
    ensureTaskView(task);
    const meta = TRACE_META[task.id] || {};
    const totalTokens = traceTokens(task.tokens);
    const events = task._events || [];
    const thinkingCount = events.filter((event) => event.type === 'thinking').length;
    const llmTokensPer = thinkingCount
      ? Math.round((totalTokens * 0.72) / thinkingCount)
      : Math.round(totalTokens * 0.72);
    const steps = [];
    let stepSeq = 0;
    const add = (step) => {
      const item = { id: `step-${++stepSeq}`, major: false, status: '成功', duration: '—', ...step };
      steps.push(item);
      return item;
    };

    add({
      kind: 'phase',
      title: '任务创建',
      subtitle: `${taskType(task)} · ${task.id}`,
      time: task.started !== '—' ? task.started : task.updated,
      major: true,
      detail: { input: '任务进入平台队列', output: `${task.agent} 已接收任务` }
    });

    if (task.status === '排队中') {
      add({
        kind: 'phase',
        title: '排队等待',
        subtitle: meta.currentStep || '等待 Agent worker 与沙箱资源',
        status: '运行中',
        time: task.updated,
        major: true,
        detail: { input: '队列等待', output: '尚未分配 worker 与沙箱' }
      });
    } else {
      add({
        kind: 'phase',
        title: '领取执行',
        subtitle: 'worker 租约与沙箱就绪',
        time: task.started,
        major: true,
        detail: { input: '任务租约', output: 'worker 与沙箱已分配' }
      });
    }

    events.forEach((event) => {
      if (event.type === 'system') {
        const content = event.content || '';
        if (content.includes('已创建') || content.includes('等待 Agent worker') || content.includes('等待 Coding worker') || content.includes('任务状态：')) return;
        if (content.includes('任务启动')) {
          add({ kind: 'phase', title: '开始执行', subtitle: content.replace('任务启动 · ', ''), time: event.time, major: true, detail: { input: content, output: '执行上下文已加载' } });
          return;
        }
        if (content.includes('等待审批') || content.includes('待审批') || content.includes('等待人工确认')) {
          add({ kind: 'human', title: content.includes('审批') ? '等待人工审批' : '等待人工确认', subtitle: meta.waitingOn || '等待人工处理', status: '运行中', time: event.time, major: true, detail: { input: '人工决策请求', output: '等待处理' } });
          return;
        }
        if (content.includes('中断')) {
          add({ kind: 'human', title: '用户中断任务', subtitle: content, time: event.time, major: true, detail: { input: '中断请求', output: content } });
          return;
        }
        if (content.includes('失败')) return;
        add({ kind: 'system', title: '状态更新', subtitle: content, time: event.time, detail: { input: '状态变化', output: content } });
        return;
      }
      if (event.type === 'plan') {
        const items = event.items || [];
        add({
          kind: 'agent',
          title: '生成执行计划',
          subtitle: `${items.length} 个步骤 · ${items.filter((item) => item.done).length} 已完成`,
          time: event.time,
          major: true,
          detail: { input: '任务目标与上下文', output: items.map((item) => `${item.done ? '✓' : item.active ? '→' : '·'} ${item.text}`).join('\n') }
        });
        return;
      }
      if (event.type === 'thinking') {
        add({
          kind: 'llm',
          title: '模型推理',
          subtitle: `DeepSeek-V3 · ${event.duration || '—'}`,
          time: event.time,
          duration: event.duration || '—',
          tokens: llmTokensPer,
          cost: traceCost(llmTokensPer),
          detail: { input: '任务上下文 + 工具结果', output: event.content, model: 'DeepSeek-V3', tokens: llmTokensPer, cost: traceCost(llmTokensPer) }
        });
        return;
      }
      if (event.type === 'tool') {
        const status = traceToolStatus(event.status);
        add({
          kind: 'tool',
          title: event.name,
          subtitle: event.args || event.result || '工具调用',
          time: event.time,
          duration: event.duration || '—',
          status,
          detail: {
            input: event.args || '—',
            output: event.result || '—',
            error: status === '失败' ? (event.result || '工具调用失败') : '',
            suggestions: status === '失败' ? ['检查工具参数与权限', '重试或联系平台运维'] : []
          }
        });
        return;
      }
      if (event.type === 'file') {
        add({
          kind: 'file',
          title: `修改 ${event.path}`,
          subtitle: `+${event.additions || 0} −${event.deletions || 0}`,
          time: event.time,
          major: true,
          filePath: event.path,
          detail: { input: event.path, output: `新增 ${event.additions || 0} 行，删除 ${event.deletions || 0} 行` }
        });
        return;
      }
      if (event.type === 'message') {
        if (!steps.some((step) => step.kind === 'llm') && totalTokens > 0) {
          const messageTokens = Math.round(totalTokens * 0.72);
          add({
            kind: 'llm',
            title: '模型推理',
            subtitle: 'DeepSeek-V3 · 生成执行摘要',
            time: event.time,
            tokens: messageTokens,
            cost: traceCost(messageTokens),
            detail: { input: '任务上下文 + 工具结果', output: event.content, model: 'DeepSeek-V3', tokens: messageTokens, cost: traceCost(messageTokens) }
          });
        }
        add({ kind: 'agent', title: 'Agent 消息', subtitle: event.content, time: event.time, detail: { input: '', output: event.content } });
      }
    });

    if (task.pipelineRunId) {
      const pipelineStatus = taskType(task) === '流水线修复' ? '失败' : task.status === '失败' ? '失败' : '成功';
      add({
        kind: 'pipeline',
        title: `流水线 ${task.pipelineRunId}`,
        subtitle: task.stageName ? `${task.stageName} 阶段` : '流水线运行',
        status: pipelineStatus,
        time: task.updated,
        major: true,
        detail: { input: `流水线 ${task.pipelineRunId}`, output: task.failureSignature || '流水线状态已同步' }
      });
    }

    const hasWaitingHuman = steps.some((step) => step.kind === 'human' && step.status === '运行中');
    if (['待审批', '待确认'].includes(task.status) && !hasWaitingHuman) {
      add({
        kind: 'human',
        title: task.status === '待审批' ? '等待人工审批' : '等待人工确认',
        subtitle: meta.waitingOn || '等待人工处理',
        status: '运行中',
        time: task.updated,
        major: true,
        detail: { input: '人工决策请求', output: '等待处理' }
      });
    }
    if (task.status === '成功') {
      add({ kind: 'phase', title: '任务完成', subtitle: '执行成功', time: task.updated, major: true, detail: { input: '所有步骤完成', output: task.summary || '任务执行成功' } });
    } else if (task.status === '失败') {
      const failed = steps.find((step) => step.status === '失败');
      add({ kind: 'phase', title: '任务失败', subtitle: failed ? failed.title : '执行失败', status: '失败', time: task.updated, major: true, detail: { input: '执行中断', output: task.summary || '任务执行失败' } });
    } else if (['已取消', '已中止'].includes(task.status)) {
      add({ kind: 'phase', title: '任务已中止', subtitle: '用户中断', status: '跳过', time: task.updated, major: true, detail: { input: '中断请求', output: '执行已停止' } });
    } else if (task.status === '运行中' && !steps.some((step) => step.major && step.status === '运行中')) {
      add({
        kind: 'phase',
        title: '执行中',
        subtitle: meta.currentStep || 'Agent 正在执行',
        status: '运行中',
        time: task.updated,
        major: true,
        detail: { input: '执行上下文', output: '等待下一步' }
      });
    }

    const failedStep = steps.find((step) => step.status === '失败');
    const failedIndex = failedStep ? steps.indexOf(failedStep) : -1;
    const lastSuccess = failedIndex > 0
      ? [...steps.slice(0, failedIndex)].reverse().find((step) => step.status === '成功' && step.kind !== 'system')
      : null;
    const metaFailure = meta.failure;
    const failure = (task.status === '失败' || failedStep) ? {
      stepId: failedStep?.id,
      stepTitle: failedStep?.title || meta.currentStep || '执行失败',
      category: metaFailure?.category || (failedStep?.kind === 'tool' ? '工具/沙箱错误' : '未知'),
      responsibility: metaFailure?.responsibility || '待判断',
      lastSuccess: metaFailure?.lastSuccess || lastSuccess?.title || '—',
      retries: metaFailure?.retries == null ? Math.max(0, (task.attempt || 1) - 1) : metaFailure.retries,
      suggestions: metaFailure?.suggestions || ['导出支持包并发送给平台运维', '检查相关能力授权与工具配置']
    } : null;
    const activeStep = steps.find((step) => step.status === '运行中');
    const currentStep = meta.currentStep
      || (activeStep ? `${activeStep.title}${activeStep.subtitle ? ` · ${activeStep.subtitle}` : ''}` : '')
      || (failure ? failure.stepTitle : task.status === '成功' ? '已完成' : task.status);
    const waitingOn = meta.waitingOn || (['待审批', '待确认'].includes(task.status) ? '待指定审批人' : '—');
    const majorSteps = steps.filter((step) => (step.major && step.kind !== 'file') || step.status === '失败' || step.kind === 'human');

    return {
      task,
      steps,
      majorSteps,
      tokens: totalTokens,
      cost: traceCost(totalTokens),
      costBreakdown: buildTraceCostBreakdown(task, totalTokens),
      failure,
      artifacts: buildTraceArtifacts(task),
      human: buildTraceHuman(task),
      currentStep,
      waitingOn,
      meta
    };
  }

  function buildTraceCostBreakdown(task, totalTokens) {
    const totalCost = traceCost(totalTokens);
    const codingLike = ['需求开发', '缺陷修复', '流水线修复', '方案设计'].includes(taskType(task));
    const splits = codingLike
      ? [{ model: 'DeepSeek-V3', share: 0.68 }, { model: 'DeepSeek-R1', share: 0.32 }]
      : [{ model: 'DeepSeek-V3', share: 0.82 }, { model: 'DeepSeek-R1', share: 0.18 }];
    return {
      totalTokens,
      totalCost,
      inputTokens: Math.round(totalTokens * 0.62),
      outputTokens: Math.round(totalTokens * 0.38),
      models: splits.map((split) => ({ ...split, tokens: Math.round(totalTokens * split.share), cost: totalCost * split.share }))
    };
  }

  function buildTraceArtifacts(task) {
    const meta = TRACE_META[task.id] || {};
    if (meta.artifacts) return meta.artifacts;
    ensureTaskView(task);
    const artifacts = [];
    const files = task._files || [];
    if (task.diff || files.length) {
      const count = task.diff?.files ?? files.length;
      const additions = task.diff?.additions ?? files.reduce((sum, file) => sum + (file.additions || 0), 0);
      const deletions = task.diff?.deletions ?? files.reduce((sum, file) => sum + (file.deletions || 0), 0);
      artifacts.push({ kind: 'diff', label: '代码 Diff', sub: `${count} 个文件 +${additions} −${deletions}`, taskId: task.id, path: files[0]?.path });
    }
    if (task.type === '测试生成' || task.id === 'T-204') {
      artifacts.push({ kind: 'report', label: '测试报告', sub: '18 条用例 · 全部通过', artifact: 'test-report', taskId: task.id });
    }
    if (task.linkedMrId) {
      artifacts.push({ kind: 'mr', label: `MR ${task.linkedMrId}`, sub: '等待人工审批', repo: 'repo-order-api', id: task.linkedMrId });
    }
    if (task.previewHead && PREVIEW_TASK_TYPES.includes(taskType(task))) {
      artifacts.push({ kind: 'preview', label: '预览环境', sub: task.previewTitle || '应用预览', taskId: task.id });
    }
    if (task.pipelineRunId) {
      artifacts.push({ kind: 'pipeline', label: '流水线运行', sub: `${task.pipelineRunId}${task.stageName ? ` · ${task.stageName}` : ''}`, runId: task.pipelineRunId });
    }
    if (task.type === '需求分析') {
      artifacts.push({ kind: 'doc', label: '分析结果', sub: 'analysis.md · 目标、范围、验收标准、风险', artifact: 'analysis', taskId: task.id });
    }
    if (task.type === '方案设计') {
      artifacts.push({ kind: 'doc', label: '方案草稿', sub: 'design.md · 接口变更与任务拆解', artifact: 'design', taskId: task.id });
    }
    if (task.type === '运维诊断') {
      artifacts.push({ kind: 'doc', label: '诊断报告', sub: task.status === '失败' ? '未生成（任务失败）' : 'diagnosis.md', artifact: 'diagnosis', taskId: task.id });
    }
    if (task.id === 'T-203' || task.id === 'T-902') {
      artifacts.push({ kind: 'deploy', label: 'test 部署', sub: '候选 digest 已登记', artifact: 'deploy', taskId: task.id });
    }
    return artifacts;
  }

  function buildTraceHuman(task) {
    const meta = TRACE_META[task.id] || {};
    if (meta.human) return meta.human;
    if (task.status === '待审批') return [{ time: task.updated, actor: '系统', action: '发送审批请求', reason: '等待人工审批' }];
    if (task.status === '待确认') return [{ time: task.updated, actor: '系统', action: '请求确认', reason: '等待发起人确认执行结果' }];
    if (task.status === '失败') return [{ time: task.updated, actor: '系统', action: '失败通知', reason: '任务失败，等待人工处理' }];
    return [];
  }

  function renderTaskTrace(task) {
    const trace = buildTaskTrace(task);
    const simple = state.traceView === 'simple';
    return `<div class="trace-page">
      <div class="trace-commandbar">
        <div class="trace-commandbar-main">
          <span class="trace-commandbar-kicker">TRACE</span>
          <span class="trace-commandbar-id">${esc(task.id)}</span>
          <span class="trace-commandbar-sep">/</span>
          <span class="trace-commandbar-meta">attempt ${task.attempt || 1} · DSH 0.2.2-rc · fullstack-vue-go</span>
          <span class="tag trace-readonly" title="执行记录只读，操作请前往任务执行流">只读</span>
        </div>
        <div class="trace-commandbar-actions">
          <div class="segmented" role="group" aria-label="执行记录视图">
            <button class="${simple ? 'active' : ''}" type="button" data-action="trace-view" data-view="simple">简化视图</button>
            <button class="${simple ? '' : 'active'}" type="button" data-action="trace-view" data-view="full">完整视图</button>
          </div>
          <button class="btn btn-outline btn-sm" type="button" data-action="trace-copy-link" data-id="${task.id}">${icon('external', 13)} 复制链接</button>
          <button class="btn btn-outline btn-sm" type="button" data-action="trace-export" data-id="${task.id}">${icon('file', 13)} 导出支持包</button>
        </div>
      </div>
      ${simple ? renderTraceSimple(trace) : renderTraceFull(trace)}
    </div>`;
  }

  function renderTraceOverview(trace) {
    const { task } = trace;
    const waiting = trace.waitingOn && trace.waitingOn !== '—';
    const tone = task.status === '失败' ? 'is-failed' : ['待审批', '待确认', '排队中'].includes(task.status) ? 'is-waiting' : task.status === '成功' ? 'is-success' : 'is-running';
    return `<section class="trace-status-band ${tone}">
      <div class="trace-status-main">
        <div class="trace-status-eyebrow">当前状态</div>
        <div class="trace-status-headline">${pill(task.status)}<span>${esc(trace.currentStep)}</span></div>
        <div class="trace-status-sub">${esc(task.title)}</div>
      </div>
      <div class="trace-status-metrics">
        <div><span>已耗时</span><b>${esc(task.duration)}</b></div>
        <div><span>Token</span><b>${traceTokenText(trace.tokens)}</b></div>
        <div><span>成本</span><b>${traceMoney(trace.cost)}</b></div>
        <div><span>步骤</span><b>${trace.steps.length}</b></div>
      </div>
      ${waiting ? `<div class="trace-status-wait">
        <span class="trace-status-wait-copy">${icon('clock', 14)} 等待 ${esc(trace.waitingOn)} · 执行记录只读</span>
        <button class="btn btn-outline btn-sm" type="button" data-action="trace-to-task" data-id="${task.id}">去任务处理 →</button>
      </div>` : ''}
    </section>`;
  }

  function renderTraceFailure(trace) {
    if (!trace.failure) return '';
    const failure = trace.failure;
    return `<section class="trace-incident">
      <div class="trace-incident-head">
        <span class="trace-incident-icon">${icon('alert', 17)}</span>
        <div class="trace-incident-copy">
          <span class="trace-incident-eyebrow">失败诊断</span>
          <b>${esc(failure.category)}</b>
          <small>${esc(failure.stepTitle)} · 责任域 ${esc(failure.responsibility)}</small>
        </div>
        ${pill('失败')}
      </div>
      <div class="trace-incident-body">
        <div class="trace-incident-facts">
          <div><span>失败步骤</span><b>${esc(failure.stepTitle)}</b></div>
          <div><span>最后成功</span><b>${esc(failure.lastSuccess)}</b></div>
          <div><span>重试次数</span><b>${failure.retries}</b></div>
        </div>
        <div class="trace-incident-suggest">
          <b>建议处理</b>
          <ul>${failure.suggestions.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>
        </div>
      </div>
      <div class="trace-incident-actions">
        ${failure.stepId ? `<button class="btn btn-outline btn-sm" type="button" data-action="trace-step" data-task="${trace.task.id}" data-step="${failure.stepId}">${icon('search', 13)} 查看失败步骤</button>` : ''}
        <button class="btn btn-primary btn-sm" type="button" data-action="trace-to-task" data-id="${trace.task.id}">去任务处理 →</button>
        <button class="btn btn-outline btn-sm" type="button" data-action="trace-export" data-id="${trace.task.id}">${icon('file', 13)} 导出支持包</button>
      </div>
    </section>`;
  }

  function traceStepGroup(step) {
    if (step.kind === 'human') return '人工';
    if (step.kind === 'pipeline') return '流水线';
    if (step.kind === 'phase' && /任务完成|任务失败|任务已中止/.test(step.title)) return '结果';
    if (step.kind === 'phase') return '准备';
    return '执行';
  }

  function renderTraceTimeline(trace, simple = false) {
    const steps = simple ? trace.majorSteps : trace.steps;
    let group = '';
    const rows = steps.map((step) => {
      const nextGroup = traceStepGroup(step);
      const header = !simple && nextGroup !== group ? `<div class="trace-group-label"><span>${esc(nextGroup)}</span></div>` : '';
      group = nextGroup;
      return header + renderTraceStep(step, trace);
    }).join('');
    return `<section class="trace-card trace-timeline-card">
      <div class="trace-section-head">
        <div><b>${simple ? '关键阶段' : '执行时间线'}</b><small>${simple ? '隐藏技术细节，只保留阶段与人工节点' : `${trace.steps.length} 个步骤 · 点击任一步骤查看输入/输出与错误`}</small></div>
        ${simple ? `<button class="card-link" type="button" data-action="trace-view" data-view="full">查看完整明细 →</button>` : ''}
      </div>
      <div class="trace-timeline">
        ${rows || '<div class="empty-table">暂无执行步骤</div>'}
      </div>
    </section>`;
  }

  function renderTraceStep(step, trace) {
    const kind = TRACE_KIND[step.kind] || TRACE_KIND.system;
    const statusClass = step.status === '失败' ? 'is-failed' : step.status === '运行中' ? 'is-active' : step.status === '跳过' ? 'is-skipped' : 'is-done';
    return `<button class="trace-step ${statusClass}" type="button" data-action="trace-step" data-task="${trace.task.id}" data-step="${step.id}" aria-label="查看步骤 ${esc(step.title)}">
      <span class="trace-step-time">${esc(step.time || '—')}</span>
      <span class="trace-step-rail" aria-hidden="true"><span class="trace-step-icon">${icon(kind.icon, 14)}</span></span>
      <span class="trace-step-body">
        <span class="trace-step-top"><b>${esc(step.title)}</b><span class="trace-kind">${esc(kind.label)}</span></span>
        ${step.subtitle ? `<span class="trace-step-sub">${esc(step.subtitle)}</span>` : ''}
        <span class="trace-step-meta">
          <span class="trace-step-meta-time">${esc(step.time || '—')}</span>
          ${step.duration && step.duration !== '—' ? `<span>${esc(step.duration)}</span>` : ''}
          ${step.tokens ? `<span>${traceTokenText(step.tokens)} tokens · ${traceMoney(step.cost)}</span>` : ''}
        </span>
      </span>
      <span class="trace-step-side">${pill(step.status)}<span class="trace-step-chevron">${icon('arrow', 13)}</span></span>
    </button>`;
  }

  function renderTraceHuman(trace) {
    if (!trace.human.length) return '';
    return `<section class="trace-card trace-human-card">
      <div class="trace-section-head"><div><b>人工交互</b><small>审批、确认、中断与追问记录</small></div><span class="trace-section-count">${trace.human.length}</span></div>
      <div class="trace-human-list">
        ${trace.human.map((item) => `<div class="trace-human-item"><span class="trace-human-dot"></span><div><b>${esc(item.action)}</b><small>${esc(item.actor)} · ${esc(item.time)} · ${esc(item.reason)}</small></div></div>`).join('')}
      </div>
      <div class="trace-human-actions"><button class="btn btn-outline btn-sm" type="button" data-action="trace-to-task" data-id="${trace.task.id}">去任务处理 →</button></div>
    </section>`;
  }

  function renderTraceCost(trace) {
    const cost = trace.costBreakdown;
    const llmSteps = trace.steps.filter((step) => step.kind === 'llm' && step.tokens);
    const maxStepCost = Math.max(1, ...llmSteps.map((step) => step.cost || 0));
    return `<section class="trace-card trace-cost-card">
      <div class="trace-section-head"><div><b>成本</b><small>LLM token 费用 · 按模型拆分</small></div><span class="trace-cost-total">${traceMoney(cost.totalCost)}</span></div>
      ${cost.totalTokens ? `
        <div class="trace-cost-bar" aria-hidden="true">
          ${cost.models.map((model, index) => `<span class="trace-cost-bar-seg seg-${index}" style="width:${Math.round(model.share * 100)}%"></span>`).join('')}
        </div>
        <div class="trace-cost-summary">
          <div><span>总 Token</span><b>${traceTokenText(cost.totalTokens)}</b></div>
          <div><span>输入 / 输出</span><b>${traceTokenText(cost.inputTokens)} / ${traceTokenText(cost.outputTokens)}</b></div>
        </div>
        <div class="trace-cost-models">
          ${cost.models.map((model, index) => `<div class="trace-cost-row"><i class="trace-cost-dot seg-${index}"></i><span>${esc(model.model)}</span><span>${traceTokenText(model.tokens)}</span><b>${traceMoney(model.cost)}</b></div>`).join('')}
        </div>
        <div class="trace-cost-steps">
          ${llmSteps.slice(0, 3).map((step) => `<div class="trace-cost-step"><span>${esc(step.title)} · ${esc(step.time)}</span><span class="trace-cost-step-bar"><i style="width:${Math.max(6, Math.round((step.cost / maxStepCost) * 100))}%"></i></span><b>${traceMoney(step.cost)}</b></div>`).join('')}
        </div>
      ` : '<div class="empty-table">任务尚未消耗 token</div>'}
    </section>`;
  }

  function renderTraceArtifacts(trace) {
    if (!trace.artifacts.length) return '';
    return `<section class="trace-card trace-artifact-card">
      <div class="trace-section-head"><div><b>产物与里程碑</b><small>从执行步骤直达交付物</small></div><span class="trace-section-count">${trace.artifacts.length}</span></div>
      <div class="trace-artifact-list">
        ${trace.artifacts.map((artifact) => renderTraceArtifactButton(artifact, trace)).join('')}
      </div>
    </section>`;
  }

  function renderTraceArtifactButton(artifact, trace) {
    const taskId = artifact.taskId || trace.task.id;
    const icons = { diff: 'file', report: 'check', mr: 'git', preview: 'play', pipeline: 'pipe', doc: 'file', deploy: 'rocket', alert: 'alert' };
    let action = `data-action="trace-artifact" data-kind="${esc(artifact.kind)}" data-id="${esc(artifact.artifact || artifact.kind)}" data-task="${esc(taskId)}"`;
    if (artifact.kind === 'diff' && artifact.path) action = `data-action="trace-artifact-diff" data-id="${esc(taskId)}" data-path="${esc(artifact.path)}"`;
    if (artifact.kind === 'mr') action = `data-action="trace-artifact-mr" data-repo="${esc(artifact.repo || 'repo-order-api')}" data-id="${esc(artifact.id)}"`;
    if (artifact.kind === 'preview') action = `data-action="open-task-preview" data-id="${esc(taskId)}"`;
    if (artifact.kind === 'pipeline') action = `data-action="open-pipeline-run" data-id="${esc(artifact.runId)}"`;
    if (artifact.kind === 'alert') action = `data-action="open-alert" data-id="${esc(artifact.alertId)}"`;
    return `<button class="trace-artifact" type="button" ${action}>
      <span class="trace-artifact-icon">${icon(icons[artifact.kind] || 'file', 14)}</span>
      <span class="trace-artifact-copy"><b>${esc(artifact.label)}</b><small>${esc(artifact.sub || '')}</small></span>
      ${icon('external', 12)}
    </button>`;
  }

  function renderTraceContext(trace) {
    const task = trace.task;
    return `<section class="trace-card trace-context-card">
      <div class="trace-section-head"><div><b>执行上下文</b><small>复现问题所需的版本与来源</small></div></div>
      <div class="trace-context">
        <div><span>Trace</span><b>tr-${esc(String(task.id).toLowerCase())}</b></div>
        <div><span>任务</span><b>${esc(task.id)} · attempt ${task.attempt || 1}</b></div>
        <div><span>Agent</span><b>${esc(task.agent)} · ${esc(taskType(task))}</b></div>
        <div><span>项目</span><b>${esc(projectById(task.projectId)?.name || '—')}</b></div>
        <div><span>引擎</span><b>DSH 0.2.2-rc</b></div>
        <div><span>Profile</span><b>fullstack-vue-go</b></div>
        <div><span>模型路由</span><b>DeepSeek-V3 / R1</b></div>
        <div><span>需求</span><b>${esc(task.requirementId || '—')}</b></div>
        <div><span>流水线</span><b>${esc(task.pipelineRunId || '—')}</b></div>
        <div><span>数据完整性</span><b class="trace-ok">完整 · 已脱敏</b></div>
      </div>
    </section>`;
  }

  function tracePhaseGroups(trace) {
    return ['准备', '执行', '人工', '结果'].map((name) => {
      const steps = trace.steps.filter((step) => traceStepGroup(step) === name);
      const status = !steps.length ? '跳过' : steps.some((step) => step.status === '失败') ? '失败' : steps.some((step) => step.status === '运行中') ? '运行中' : '成功';
      return { name, steps, status };
    });
  }

  function traceNarrative(trace) {
    const { task, failure, waitingOn } = trace;
    if (failure) return `任务在「${failure.stepTitle}」失败，错误分类为「${failure.category}」。${failure.suggestions[0] || ''}`;
    if (['待审批', '待确认'].includes(task.status)) return `任务已完成，当前等待${waitingOn}。`;
    if (task.status === '运行中') return `${task.agent} 正在执行：${trace.currentStep}。`;
    if (task.status === '成功') return `任务已完成，产出 ${trace.artifacts.length} 项产物。`;
    if (task.status === '排队中') return `任务正在排队，等待 ${waitingOn.replace('调度器 · ', '') || '调度资源'}。`;
    return task.summary || trace.currentStep;
  }

  function renderTracePhasePath(groups) {
    return `<div class="trace-phase-path">
      ${groups.map((group, index) => {
        const tone = group.status === '失败' ? 'is-failed' : group.status === '运行中' ? 'is-active' : group.status === '跳过' ? 'is-skipped' : 'is-done';
        const glyph = group.status === '失败' ? 'alert' : group.status === '运行中' ? 'refresh' : group.status === '跳过' ? 'clock' : 'check';
        return `<div class="trace-phase ${tone}">
          <span class="trace-phase-dot">${icon(glyph, 12)}</span>
          <span class="trace-phase-name">${esc(group.name)}</span>
          <span class="trace-phase-status">${group.steps.length ? `${group.steps.length} 步` : '未进入'}</span>
          ${index < groups.length - 1 ? '<span class="trace-phase-line" aria-hidden="true"></span>' : ''}
        </div>`;
      }).join('')}
    </div>`;
  }

  function renderTraceStory(trace) {
    return `<section class="trace-card trace-story">
      <div class="trace-section-head"><div><b>执行摘要</b><small>${esc(trace.task.agent)} · ${esc(taskType(trace.task))}</small></div><span class="tag">关键阶段</span></div>
      <p class="trace-story-text">${esc(traceNarrative(trace))}</p>
      <div class="trace-story-meta">
        <span>${icon('clock', 13)} ${esc(trace.task.duration)}</span>
        <span>${icon('brain', 13)} ${traceTokenText(trace.tokens)} tokens · ${traceMoney(trace.cost)}</span>
        <span>${icon('file', 13)} ${trace.artifacts.length} 项产物</span>
      </div>
      ${renderTracePhasePath(tracePhaseGroups(trace))}
      <div class="trace-story-actions"><button class="card-link" type="button" data-action="trace-view" data-view="full">查看完整明细 →</button></div>
    </section>`;
  }

  function renderTraceFull(trace) {
    return `${renderTraceOverview(trace)}
      ${renderTraceFailure(trace)}
      <div class="trace-layout">
        <div class="trace-main">
          ${renderTraceTimeline(trace, false)}
          ${renderTraceHuman(trace)}
        </div>
        <aside class="trace-side">
          ${renderTraceCost(trace)}
          ${renderTraceArtifacts(trace)}
          ${renderTraceContext(trace)}
        </aside>
      </div>`;
  }

  function renderTraceSimple(trace) {
    const artifacts = renderTraceArtifacts(trace);
    const human = renderTraceHuman(trace);
    const cost = renderTraceCost(trace);
    const side = `${human}${cost}`;
    return `${renderTraceOverview(trace)}
      ${renderTraceFailure(trace)}
      ${renderTraceStory(trace)}
      ${(artifacts || side) ? `<div class="trace-simple-grid">
        <div class="trace-main">${artifacts}</div>
        <aside class="trace-side">${side}</aside>
      </div>` : ''}`;
  }

  function openTraceStepDrawer(taskId, stepId) {
    const task = taskById(taskId);
    if (!task) return;
    const trace = buildTaskTrace(task);
    const step = trace.steps.find((item) => item.id === stepId);
    if (!step) return;
    const kind = TRACE_KIND[step.kind] || TRACE_KIND.system;
    const detail = step.detail || {};
    const metaRows = [
      ['类型', kind.label],
      ['状态', step.status],
      ['开始时间', step.time || '—'],
      ['耗时', step.duration || '—'],
      step.tokens ? ['Token', traceTokenText(step.tokens)] : null,
      step.cost ? ['成本', traceMoney(step.cost)] : null,
      detail.model ? ['模型', detail.model] : null
    ].filter(Boolean);
    const errorBlock = step.status === '失败' ? `<div class="drawer-section"><div class="drawer-section-title">错误</div><div class="log-block trace-detail-error">${esc(detail.error || step.subtitle || '执行失败')}</div>${(detail.suggestions || []).length ? `<div class="trace-detail-suggest"><b>建议处理</b><ul>${detail.suggestions.map((item) => `<li>${esc(item)}</li>`).join('')}</ul></div>` : ''}</div>` : '';
    openPanel({
      title: step.title,
      sub: `${kind.label} · ${step.time || '—'} · ${step.duration || '—'}`,
      body: `
        <div class="drawer-section"><div class="flex" style="flex-wrap:wrap;gap:6px;">${pill(step.status)}<span class="tag">${esc(kind.label)}</span>${detail.model ? `<span class="tag">${esc(detail.model)}</span>` : ''}</div></div>
        <div class="drawer-section"><div class="drawer-section-title">基本信息</div><div class="meta-grid">${metaRows.map(([label, value]) => `<div><div class="meta-label">${esc(label)}</div><div class="meta-value">${esc(value)}</div></div>`).join('')}</div></div>
        ${detail.input ? `<div class="drawer-section"><div class="drawer-section-title">输入</div><div class="log-block">${esc(detail.input)}</div></div>` : ''}
        ${detail.output ? `<div class="drawer-section"><div class="drawer-section-title">输出</div><div class="log-block">${esc(detail.output)}</div></div>` : ''}
        ${errorBlock}
        ${step.filePath ? `<div class="drawer-section"><button class="btn btn-outline btn-sm" type="button" data-action="trace-artifact-diff" data-id="${task.id}" data-path="${esc(step.filePath)}">${icon('file', 13)} 查看 Diff</button></div>` : ''}
        <div class="drawer-section"><div class="drawer-section-title">Trace 关联</div><div class="trace-detail-links"><span class="tag">${esc(task.id)}</span><span class="tag">${esc(step.id)}</span><span class="tag">${esc(task.projectId)}</span></div></div>
      `,
      footer: `<button class="btn btn-outline" type="button" data-action="close-overlay">关闭</button>${step.status === '失败' ? `<button class="btn btn-primary" type="button" data-action="trace-to-task" data-id="${task.id}">去任务处理 →</button>` : ''}`,
      wide: true
    });
  }

  function openTraceArtifactDrawer(kind, artifact, taskId) {
    const task = taskById(taskId);
    let title = '产物';
    let sub = task ? `${task.id} · ${task.title}` : '';
    let body = '';
    if (artifact === 'test-report') {
      title = '测试报告';
      sub = `${task ? task.id : '—'} · 单测与冒烟`;
      const linkedPlan = task?.requirementId ? requirementTestPlans(task.requirementId).find((plan) => plan.status === 'current') : null;
      const linkedCases = linkedPlan ? testCasesForPlan(linkedPlan.id) : [];
      const linkedCoverage = linkedPlan ? testPlanCoverage(linkedPlan) : null;
      const cases = linkedCases.slice(0, 4).map((item) => [item.title, item.result.status, item.result.duration]);
      const summaryCells = linkedPlan
        ? `<div><div class="meta-label">用例</div><div class="meta-value">${linkedCases.length} 条</div></div><div><div class="meta-label">通过</div><div class="meta-value">${linkedCoverage.counts.通过 || 0}</div></div><div><div class="meta-label">失败</div><div class="meta-value">${linkedCoverage.counts.失败 || 0}</div></div><div><div class="meta-label">验收覆盖</div><div class="meta-value">${linkedCoverage.covered}/${linkedCoverage.total}</div></div>`
        : '<div><div class="meta-label">用例</div><div class="meta-value">—</div></div><div><div class="meta-label">通过</div><div class="meta-value">—</div></div><div><div class="meta-label">失败</div><div class="meta-value">—</div></div><div><div class="meta-label">验收覆盖</div><div class="meta-value">—</div></div>';
      body = `<div class="drawer-section"><div class="meta-grid">${summaryCells}</div></div>
        <div class="drawer-section"><div class="drawer-section-title">用例明细（节选）</div>${cases.length ? `<div class="table-wrap"><table><thead><tr><th>用例</th><th>结果</th><th>耗时</th></tr></thead><tbody>${cases.map(([name, result, duration]) => `<tr><td>${esc(name)}</td><td>${testResultPill(result)}</td><td>${esc(duration)}</td></tr>`).join('')}</tbody></table></div>` : '<div class="empty-table">该任务没有结构化测试用例；完整测试计划请进入测试目录。</div>'}</div>
        <div class="drawer-section"><div class="release-note">完整用例、验收覆盖与失败证据在「测试」目录查看；本抽屉仅保留摘要。</div><button class="btn btn-outline btn-sm" type="button" data-action="open-test-plan-from-artifact" data-req="${esc(task?.requirementId || '')}" data-plan="${esc(linkedPlan?.id || '')}">${icon('shield', 13)} 查看用例目录 →</button></div>`;
    } else if (artifact === 'analysis') {
      title = '分析结果';
      sub = 'analysis.md · 需求分析 Agent';
      body = `<div class="drawer-section"><div class="drawer-section-title">结论摘要</div><div class="log-block">已识别 3 个履约节点、2 个外部依赖，建议拆分为 4 个子任务。分析结果等待发起人确认后进入方案设计。</div></div>
        <div class="drawer-section"><div class="drawer-section-title">待确认问题</div><div class="trace-detail-suggest"><ul><li>超时阈值是否按业务线配置？</li><li>外部依赖不可用时是否降级？</li><li>预警是否需要通知客户？</li></ul></div></div>`;
    } else if (artifact === 'design') {
      title = '方案草稿';
      sub = 'design.md · 方案设计 Agent';
      body = `<div class="drawer-section"><div class="drawer-section-title">方案结构</div><div class="log-block">1. 目标与范围\n2. 接口变更：新增分派规则与兜底策略\n3. 数据模型：异常单增加分派状态\n4. 任务拆解：4 个开发任务 + 2 个测试任务\n5. 风险与回滚</div></div>
        <div class="drawer-section"><div class="meta-grid"><div><div class="meta-label">生成进度</div><div class="meta-value">68%</div></div><div><div class="meta-label">已读取仓库</div><div class="meta-value">2 个</div></div><div><div class="meta-label">能力查询</div><div class="meta-value">3 个</div></div></div></div>`;
    } else if (artifact === 'deploy') {
      title = 'test 部署';
      sub = task ? `${task.id} · 候选 digest` : '候选 digest';
      body = `<div class="drawer-section"><div class="meta-grid"><div><div class="meta-label">环境</div><div class="meta-value">test</div></div><div><div class="meta-label">Namespace</div><div class="meta-value">app-order-test</div></div><div><div class="meta-label">状态</div><div class="meta-value">健康</div></div><div><div class="meta-label">Pod</div><div class="meta-value">2/2</div></div></div></div>
        <div class="drawer-section"><div class="drawer-section-title">候选版本</div><div class="log-block">digest: sha256:7a2e5c9d1f30\nversion: v2.4.0-rc3\nsource: MR !128\nsmoke: 通过</div></div>`;
    } else if (artifact === 'diagnosis') {
      title = '诊断报告';
      sub = 'diagnosis.md · 运维诊断 Agent';
      body = `<div class="drawer-section"><div class="drawer-section-title">证据</div><div class="log-block">customer-portal p95 528ms · Pod 重启 3 次 · 依赖延迟升高\n查询 Prometheus 返回 403：capability observability.query not granted</div></div>
        <div class="drawer-section"><div class="drawer-section-title">结论</div><div class="log-block">诊断任务因能力未授权中断。建议先为项目授予只读观测能力，再重新执行诊断。</div></div>`;
    } else {
      body = `<div class="drawer-section"><div class="empty-table">该产物暂无可预览内容。</div></div>`;
    }
    openPanel({
      title,
      sub,
      body,
      footer: `<button class="btn btn-primary" type="button" data-action="close-overlay">关闭</button>`,
      wide: true
    });
  }

  function copyTraceLink(taskId) {
    const link = `${location.origin}${location.pathname}#/tasks/${encodeURIComponent(taskId)}/trace`;
    const done = () => toast('执行记录链接已复制，受项目权限约束。', 'success', '已复制链接');
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(link).then(done).catch(() => toast(link, 'info', '复制链接'));
    else toast(link, 'info', '复制链接');
  }

  function renderTaskPreview(taskId) {
    const task = taskById(taskId);
    if (!task) return `<div class="preview-page"><button class="task-back" type="button" data-action="back-task-detail" data-id="${esc(taskId)}">← 返回任务</button><div class="empty"><div class="empty-icon">${icon('bot', 30)}</div><h2>任务不存在</h2><p>该任务可能已被删除或链接已失效。</p></div></div>`;
    const meta = taskPreviewMeta(task);
    if (!meta.eligible) return `<div class="preview-page"><button class="task-back" type="button" data-action="back-task-detail" data-id="${esc(task.id)}">← 返回任务</button><div class="empty"><div class="empty-icon">${icon('play', 30)}</div><h2>该任务没有可预览的应用</h2><p>只有需求开发、缺陷修复和流水线修复任务会产生可运行的预览。</p><button class="btn btn-primary" type="button" data-action="back-task-detail" data-id="${esc(task.id)}">返回任务</button></div></div>`;
    const app = previewAppFor(task);
    const active = state.preview.taskId === taskId;
    const status = active ? state.preview.status : 'idle';
    const mode = active ? state.preview.mode : 'standalone';
    const device = active ? state.preview.device : 'desktop';
    const headSha = active ? state.preview.headSha : previewHeadFor(task);
    const preview = state.preview;
    const idleLeft = Math.max(0, preview.idleMs - (Date.now() - (preview.lastActiveAt || Date.now())));
    const maxLeft = Math.max(0, preview.maxMs - (Date.now() - (preview.openedAt || Date.now())));
    const countdownText = status === 'running'
      ? `空闲 ${formatPreviewDuration(idleLeft)} 后自动关闭 · 最长 ${formatPreviewDuration(maxLeft)}`
      : status === 'building' ? '正在构建…'
        : status === 'error' ? '构建失败'
          : status === 'closed' ? `已关闭（${previewReasonLabel(preview.reason)}）`
            : meta.live ? '任务执行中，预览准备中' : '未打开';
    const statusText = status === 'running' ? '预览运行中' : status === 'building' ? '预览构建中' : status === 'error' ? '预览构建失败' : status === 'closed' ? `预览已关闭：${previewReasonLabel(preview.reason)}` : '预览未打开';
    const actionButtons = [];
    if (status === 'running') {
      actionButtons.push(`<div class="preview-seg" role="group" aria-label="预览模式"><button class="preview-seg-btn ${mode === 'standalone' ? 'active' : ''}" type="button" data-action="preview-mode" data-mode="standalone">独立预览</button><button class="preview-seg-btn ${mode === 'shell' ? 'active' : ''}" type="button" data-action="preview-mode" data-mode="shell">基座内预览</button></div>`);
      actionButtons.push(`<div class="preview-seg" role="group" aria-label="预览尺寸"><button class="preview-seg-btn ${device === 'desktop' ? 'active' : ''}" type="button" data-action="preview-device" data-device="desktop">桌面</button><button class="preview-seg-btn ${device === 'mobile' ? 'active' : ''}" type="button" data-action="preview-device" data-device="mobile">移动</button></div>`);
      actionButtons.push(`<button class="btn btn-outline btn-sm" type="button" data-action="preview-keepalive">${icon('clock', 14)} 保持开启</button>`);
      actionButtons.push(`<button class="btn btn-outline btn-sm" type="button" data-action="preview-rebuild" data-id="${task.id}">${icon('rotate', 14)} 重新构建</button>`);
      actionButtons.push(`<button class="btn btn-outline btn-sm" type="button" data-action="preview-open-tab">${icon('external', 14)} 新标签打开</button>`);
      actionButtons.push(`<button class="btn btn-danger btn-sm" type="button" data-action="preview-close">${icon('x', 14)} 关闭预览</button>`);
    } else if (status === 'building') {
      actionButtons.push(`<button class="btn btn-outline btn-sm" type="button" data-action="preview-close">取消构建</button>`);
    } else if (status === 'error') {
      actionButtons.push(`<button class="btn btn-primary btn-sm" type="button" data-action="preview-rebuild" data-id="${task.id}">${icon('rotate', 14)} 重新构建</button><button class="btn btn-outline btn-sm" type="button" data-action="preview-close">关闭</button>`);
    } else if (status === 'closed') {
      actionButtons.push(`<button class="btn btn-primary btn-sm" type="button" data-action="preview-reopen" data-id="${task.id}">${icon('play', 14)} 重新打开</button>`);
    } else if (status === 'idle' && meta.ready) {
      actionButtons.push(`<button class="btn btn-primary btn-sm" type="button" data-action="start-task-preview" data-id="${task.id}">${icon('play', 14)} 打开预览</button>`);
    }
    const staleBanner = active && preview.stale && status === 'running' ? `<div class="preview-stale" role="status">${icon('alert', 14)} 有新提交，当前预览是旧版本（head ${esc(headSha)}）。<button class="card-link" type="button" data-action="preview-rebuild" data-id="${task.id}">重新构建 →</button></div>` : '';
    let body = '';
    if (status === 'running') {
      body = `<div class="preview-frame ${device === 'mobile' ? 'is-mobile' : ''}" data-mode="${mode}">
        <div class="preview-browser">
          <div class="preview-browser-bar"><span class="preview-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="preview-url" id="preview-url">${esc(previewUrlFor(mode, app))}</span><span class="preview-badge">本地预览</span></div>
          <div class="preview-shell-bar"><b>订单中心</b><span>业务基座</span><span class="preview-shell-route">/apps/${esc(app.app)}</span><span class="preview-shell-user">张明</span></div>
          <div class="preview-viewport"><iframe id="preview-app" title="${esc(app.title)} 预览" sandbox="allow-scripts" srcdoc="${esc(app.html)}"></iframe></div>
        </div>
      </div>`;
    } else if (status === 'building') {
      body = `<div class="preview-stage"><div class="preview-stage-head"><span class="preview-spinner" aria-hidden="true"></span><b>正在构建预览沙箱</b><span>${esc(task.id)} · head ${esc(headSha)}</span></div><p class="preview-stage-copy">从 run 快照 hydrate，构建 web + server，启动后做健康检查；完成后自动打开。</p><pre class="preview-log">${esc(preview.buildLog.join('\n'))}</pre></div>`;
    } else if (status === 'error') {
      body = `<div class="preview-stage preview-stage-error" role="alert"><div class="preview-stage-head">${icon('alert', 16)}<b>预览构建失败</b><span>${esc(preview.error)}</span></div><pre class="preview-log">${esc(preview.buildLog.join('\n'))}</pre><div class="preview-stage-actions"><button class="btn btn-primary btn-sm" type="button" data-action="preview-rebuild" data-id="${task.id}">重新构建</button><button class="btn btn-outline btn-sm" type="button" data-action="preview-close">关闭</button></div></div>`;
    } else if (status === 'closed') {
      body = `<div class="preview-stage preview-stage-closed"><div class="preview-stage-head">${icon('x', 16)}<b>预览已关闭</b><span>${esc(previewReasonLabel(preview.reason))}</span></div><p class="preview-stage-copy">沙箱已销毁，URL 已失效。重新打开会从 run 快照重新构建（冷启动 30–120 秒）。</p><button class="btn btn-primary" type="button" data-action="preview-reopen" data-id="${task.id}">${icon('play', 14)} 重新打开</button></div>`;
    } else {
      body = `<div class="preview-stage"><div class="preview-stage-head">${icon('play', 16)}<b>预览未打开</b><span>${esc(task.id)}</span></div><p class="preview-stage-copy">${meta.ready ? '打开后会在独立预览沙箱中构建并启动当前任务的代码；空闲 30 分钟、最长 8 小时、退出登录自动关闭。' : '任务仍在执行，预览会话就绪后可打开。'}</p>${meta.ready ? `<button class="btn btn-primary" type="button" data-action="start-task-preview" data-id="${task.id}">${icon('play', 14)} 打开预览</button>` : '<span class="tag">预览准备中</span>'}</div>`;
    }
    return `<div class="preview-page" data-task-id="${esc(task.id)}">
      <button class="task-back" type="button" data-action="back-task-detail" data-id="${esc(task.id)}">← 返回任务</button>
      <div class="preview-head">
        <div class="preview-title-row"><h1>${esc(app.title)}</h1>${pill(task.status)}${previewStatusPill(status)}<span class="tag">${esc(task.id)}</span><span class="tag">${esc(task.requirementId || '')}</span></div>
        <div class="preview-meta"><span>${icon('git', 12)} ${esc(app.app)} · head ${esc(headSha)}</span><span>${icon('server', 12)} ${meta.live ? 'dev server' : '生产构建'}</span><span>${icon('shield', 12)} seed 数据 · 无 test/prod 写入</span><span class="preview-countdown" id="preview-countdown">${esc(countdownText)}</span></div>
        <div class="preview-actions">${actionButtons.join('')}</div>
      </div>
      <span class="sr-only" role="status" aria-live="polite">${esc(statusText)}</span>
      ${staleBanner}
      ${body}
    </div>`;
  }

  function renderGenericPreviewApp(task) {
    return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(task.title)}</title><style>
      body { margin:0; font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif; background:#f5f7f8; color:#162b2b; }
      header { padding:16px 22px; background:#163b3a; color:#ecfdf5; font-weight:700; }
      main { max-width:900px; margin:0 auto; padding:28px 22px; }
      h1 { margin:0 0 8px; font-size:24px; } p { color:#62777a; line-height:1.7; }
      .card { margin-top:18px; padding:20px; border:1px solid #d9e3e3; border-radius:14px; background:#fff; }
      .tag { display:inline-block; padding:3px 9px; border-radius:999px; background:#e6f4f1; color:#0f766e; font-size:11px; }
    </style></head><body><header>AI DevOps · 预览</header><main><span class="tag">seed 数据</span><h1>${esc(task.title)}</h1><p>${esc(task.summary || '当前任务产出的可运行应用预览。')}</p><div class="card"><b>预览应用</b><p>这是 ${esc(task.id)} 的本地运行效果；数据为 seed，重建即重置。</p></div></main></body></html>`;
  }

  function renderOrderStatePreview() {
    return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>订单状态机 · OrderFlow</title>
<style>
  :root { --ink:#102a2a; --muted:#62777a; --line:#d9e3e3; --bg:#f3f6f6; --card:#ffffff; --accent:#0f766e; --accent-soft:#e6f4f1; --warn:#b45309; }
  * { box-sizing:border-box; }
  body { margin:0; background:var(--bg); color:var(--ink); font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif; }
  button { font-family:inherit; }
  .topbar { display:flex; align-items:center; justify-content:space-between; gap:16px; padding:14px 22px; background:var(--ink); color:#ecfdf5; }
  .brand { display:flex; align-items:center; gap:9px; font-weight:700; letter-spacing:.2px; }
  .brand-dot { width:26px; height:26px; border-radius:8px; background:#14b8a6; display:grid; place-items:center; color:#042f2e; font-size:13px; font-weight:800; }
  .nav { display:flex; gap:4px; }
  .nav button { border:0; background:transparent; color:#b7d6d2; padding:7px 11px; border-radius:7px; font-size:12px; cursor:pointer; }
  .nav button.active, .nav button:hover { background:#134e4a; color:#ecfdf5; }
  .user { display:flex; align-items:center; gap:8px; font-size:12px; color:#b7d6d2; }
  .avatar { width:26px; height:26px; border-radius:50%; background:#14b8a6; color:#042f2e; display:grid; place-items:center; font-weight:700; font-size:11px; }
  .page { max-width:1180px; margin:0 auto; padding:24px 22px 40px; }
  .page-head { display:flex; align-items:flex-end; justify-content:space-between; gap:16px; flex-wrap:wrap; }
  h1 { margin:0; font-size:23px; letter-spacing:-.3px; }
  .sub { margin-top:5px; color:var(--muted); font-size:12px; }
  .primary { border:0; border-radius:8px; background:var(--accent); color:#fff; padding:9px 13px; font-size:12px; font-weight:600; cursor:pointer; }
  .primary:hover { background:#0d625c; }
  .ghost { border:1px solid var(--line); background:#fff; color:var(--ink); border-radius:8px; padding:8px 12px; font-size:12px; cursor:pointer; }
  .stats { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:12px; margin:18px 0; }
  .stat { background:var(--card); border:1px solid var(--line); border-radius:12px; padding:14px 16px; }
  .stat span { color:var(--muted); font-size:11px; }
  .stat b { display:block; margin-top:6px; font-size:24px; letter-spacing:-.5px; }
  .stat small { color:var(--muted); font-size:11px; }
  .layout { display:grid; grid-template-columns:minmax(0,1.5fr) minmax(280px,.8fr); gap:14px; align-items:start; }
  .card { background:var(--card); border:1px solid var(--line); border-radius:14px; }
  .card-head { display:flex; align-items:center; justify-content:space-between; gap:10px; padding:15px 17px; border-bottom:1px solid var(--line); }
  .card-head b { font-size:13px; }
  .card-head span { color:var(--muted); font-size:11px; }
  .flow { display:flex; align-items:center; gap:0; padding:26px 18px; overflow:auto; }
  .state-node { flex:0 0 auto; min-width:74px; border:1px solid var(--line); background:#fff; color:var(--ink); border-radius:10px; padding:12px 9px; font-size:11.5px; cursor:pointer; text-align:center; }
  .state-node b { display:block; font-size:12px; }
  .state-node small { display:block; margin-top:4px; color:var(--muted); font-size:10px; }
  .state-node:hover, .state-node.active { border-color:var(--accent); background:var(--accent-soft); color:var(--accent); }
  .flow-arrow { flex:0 0 auto; width:26px; text-align:center; color:#94aaa8; font-size:14px; }
  .branch { display:flex; flex-direction:column; gap:6px; padding:0 18px 20px; }
  .branch-label { color:var(--muted); font-size:10.5px; }
  .branch-node { align-self:flex-start; border:1px dashed #f0c38a; background:#fff8ed; color:var(--warn); border-radius:8px; padding:7px 10px; font-size:11px; cursor:pointer; }
  .detail { padding:16px; }
  .detail h3 { margin:0 0 4px; font-size:14px; }
  .detail p { margin:0; color:var(--muted); font-size:11.5px; line-height:1.7; }
  .detail-grid { display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-top:14px; }
  .detail-item { border:1px solid var(--line); border-radius:9px; padding:9px 10px; }
  .detail-item span { display:block; color:var(--muted); font-size:10px; }
  .detail-item b { display:block; margin-top:4px; font-size:13px; }
  .order-list { margin-top:14px; }
  .order-row { display:grid; grid-template-columns:1.1fr .9fr .8fr .7fr; gap:8px; padding:10px 17px; border-top:1px solid #edf2f2; font-size:11.5px; align-items:center; }
  .order-row:first-child { border-top:0; }
  .order-row span { color:var(--muted); }
  .order-row b { font-weight:600; }
  .pill { display:inline-flex; width:max-content; border-radius:999px; padding:2px 8px; font-size:10px; }
  .pill.ok { background:#e8f7f2; color:#067647; }
  .pill.warn { background:#fff4e5; color:#b54708; }
  .pill.bad { background:#fee4e2; color:#b42318; }
  .footer-note { margin-top:14px; color:var(--muted); font-size:10.5px; }
  @media (max-width: 760px) {
    .topbar { padding:12px 14px; flex-wrap:wrap; }
    .nav { order:3; width:100%; overflow:auto; }
    .page { padding:18px 14px 30px; }
    .stats { grid-template-columns:1fr; }
    .layout { grid-template-columns:1fr; }
    .flow { padding:18px 12px; }
    .order-row { grid-template-columns:1.1fr .8fr .8fr; }
    .order-row span:last-child { display:none; }
  }
</style>
</head>
<body>
  <header class="topbar">
    <div class="brand"><span class="brand-dot">O</span> OrderFlow</div>
    <nav class="nav"><button class="active">履约看板</button><button>状态机</button><button>异常单</button></nav>
    <div class="user"><span class="avatar">张</span> 张明 · 订单中心</div>
  </header>
  <main class="page">
    <div class="page-head">
      <div><h1>订单状态机可视化</h1><div class="sub">RQ-111 · 订单履约状态机 · 最近 24 小时</div></div>
      <div style="display:flex;gap:8px;"><button class="ghost" id="refresh-btn">刷新数据</button><button class="primary" id="exception-btn">查看异常单</button></div>
    </div>
    <section class="stats">
      <div class="stat"><span>进行中订单</span><b>128</b><small>较昨日 +12.4%</small></div>
      <div class="stat"><span>异常单</span><b style="color:var(--warn);">6</b><small>需要人工处理 2 单</small></div>
      <div class="stat"><span>今日完成</span><b>342</b><small>履约时效 96.8%</small></div>
    </section>
    <section class="layout">
      <div class="card">
        <div class="card-head"><b>状态流转</b><span>点击节点查看详情</span></div>
        <div class="flow">
          <button class="state-node active" data-node="created"><b>创建</b><small>CREATED</small></button><span class="flow-arrow">→</span>
          <button class="state-node" data-node="paid"><b>已支付</b><small>PAID</small></button><span class="flow-arrow">→</span>
          <button class="state-node" data-node="picked"><b>已拣货</b><small>PICKED</small></button><span class="flow-arrow">→</span>
          <button class="state-node" data-node="shipped"><b>已发货</b><small>SHIPPED</small></button><span class="flow-arrow">→</span>
          <button class="state-node" data-node="delivered"><b>已签收</b><small>DELIVERED</small></button>
        </div>
        <div class="branch"><span class="branch-label">异常分支</span><button class="branch-node" data-node="exception">履约超时 / 承运商异常 / 仓库缺货 → EXCEPTION</button></div>
      </div>
      <aside class="card detail">
        <div class="card-head" style="margin:-16px -16px 14px;border-bottom:1px solid var(--line);"><b>节点详情</b><span id="node-code">CREATED</span></div>
        <h3 id="node-title">创建订单</h3>
        <p id="node-desc">订单创建后进入履约队列，等待支付确认。超过 30 分钟未支付会进入异常分支。</p>
        <div class="detail-grid">
          <div class="detail-item"><span>当前订单</span><b id="node-orders">42 单</b></div>
          <div class="detail-item"><span>平均停留</span><b id="node-duration">2m 10s</b></div>
          <div class="detail-item"><span>超时阈值</span><b>30 分钟</b></div>
          <div class="detail-item"><span>最近变更</span><b>今天 09:42</b></div>
        </div>
        <div class="footer-note">数据来自预览 seed · 只读，不影响 test / prod。</div>
      </aside>
    </section>
    <section class="card order-list">
      <div class="card-head"><b>最近订单</b><span>展示 4 条</span></div>
      <div class="order-row"><b>ORD-20261126-0182</b><span>华东仓 · 顺丰</span><span class="pill ok">已发货</span><span>10:21</span></div>
      <div class="order-row"><b>ORD-20261126-0179</b><span>华南仓 · 京东</span><span class="pill warn">已拣货</span><span>10:18</span></div>
      <div class="order-row"><b>ORD-20261126-0176</b><span>华北仓 · 中通</span><span class="pill bad">异常</span><span>10:12</span></div>
      <div class="order-row"><b>ORD-20261126-0171</b><span>华东仓 · 顺丰</span><span class="pill ok">已签收</span><span>10:05</span></div>
    </section>
  </main>
  <script>
    (function () {
      var data = {
        created: { code: 'CREATED', title: '创建订单', desc: '订单创建后进入履约队列，等待支付确认。超过 30 分钟未支付会进入异常分支。', orders: '42 单', duration: '2m 10s' },
        paid: { code: 'PAID', title: '已支付', desc: '支付成功后生成拣货任务，按仓库与承运商路由到履约节点。', orders: '31 单', duration: '4m 08s' },
        picked: { code: 'PICKED', title: '已拣货', desc: '仓库完成拣货并等待承运商揽收；超过 2 小时未揽收触发预警。', orders: '18 单', duration: '6m 42s' },
        shipped: { code: 'SHIPPED', title: '已发货', desc: '承运商已揽收，进入在途状态；异常物流会进入异常分支。', orders: '27 单', duration: '8m 15s' },
        delivered: { code: 'DELIVERED', title: '已签收', desc: '订单完成履约，写入履约时效指标并归档。', orders: '342 单', duration: '1m 02s' },
        exception: { code: 'EXCEPTION', title: '异常单', desc: '超时、承运商异常或仓库缺货统一进入异常状态，由自动分派任务处理。', orders: '6 单', duration: '12m 30s' }
      };
      var nodes = document.querySelectorAll('[data-node]');
      var title = document.getElementById('node-title');
      var desc = document.getElementById('node-desc');
      var code = document.getElementById('node-code');
      var orders = document.getElementById('node-orders');
      var duration = document.getElementById('node-duration');
      nodes.forEach(function (node) {
        node.addEventListener('click', function () {
          var item = data[node.getAttribute('data-node')];
          if (!item) return;
          nodes.forEach(function (other) { other.classList.remove('active'); });
          node.classList.add('active');
          title.textContent = item.title;
          desc.textContent = item.desc;
          code.textContent = item.code;
          orders.textContent = item.orders;
          duration.textContent = item.duration;
          if (window.parent !== window) window.parent.postMessage({ type: 'preview-activity' }, '*');
        });
      });
      document.getElementById('refresh-btn').addEventListener('click', function () {
        this.textContent = '已刷新 10:' + String(new Date().getMinutes()).padStart(2, '0');
      });
      document.getElementById('exception-btn').addEventListener('click', function () {
        this.textContent = '异常单 6 条';
      });
      document.addEventListener('click', function () {
        if (window.parent !== window) window.parent.postMessage({ type: 'preview-activity' }, '*');
      });
      document.addEventListener('keydown', function () {
        if (window.parent !== window) window.parent.postMessage({ type: 'preview-activity' }, '*');
      });
    })();
  </script>
</body>
</html>`;
  }

  function renderWorkerHealthPreview() {
    return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Order Worker · 运行健康</title>
<style>
  :root { --ink:#16233a; --muted:#667085; --line:#dbe2ea; --bg:#f4f6f9; --card:#fff; --accent:#1d4ed8; --warn:#b54708; --ok:#067647; }
  * { box-sizing:border-box; }
  body { margin:0; background:var(--bg); color:var(--ink); font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif; }
  button { font-family:inherit; }
  .topbar { display:flex; align-items:center; justify-content:space-between; gap:14px; padding:14px 22px; background:#101828; color:#f8fafc; }
  .brand { display:flex; align-items:center; gap:9px; font-weight:700; }
  .brand-dot { width:26px; height:26px; border-radius:8px; background:#60a5fa; color:#0b1220; display:grid; place-items:center; font-weight:800; font-size:12px; }
  .top-meta { display:flex; align-items:center; gap:10px; color:#cbd5e1; font-size:11.5px; }
  .badge { border:1px solid #334155; border-radius:999px; padding:3px 9px; color:#93c5fd; }
  .page { max-width:1160px; margin:0 auto; padding:24px 22px 40px; }
  .page-head { display:flex; align-items:flex-end; justify-content:space-between; gap:14px; flex-wrap:wrap; }
  h1 { margin:0; font-size:23px; letter-spacing:-.3px; }
  .sub { margin-top:5px; color:var(--muted); font-size:12px; }
  .primary { border:0; border-radius:8px; background:var(--accent); color:#fff; padding:9px 13px; font-size:12px; font-weight:600; cursor:pointer; }
  .ghost { border:1px solid var(--line); background:#fff; color:var(--ink); border-radius:8px; padding:8px 12px; font-size:12px; cursor:pointer; }
  .stats { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:12px; margin:18px 0; }
  .stat { background:var(--card); border:1px solid var(--line); border-radius:12px; padding:14px 16px; }
  .stat span { color:var(--muted); font-size:11px; }
  .stat b { display:block; margin-top:6px; font-size:23px; letter-spacing:-.5px; }
  .stat small { color:var(--muted); font-size:10.5px; }
  .grid { display:grid; grid-template-columns:minmax(0,1.4fr) minmax(300px,.8fr); gap:14px; align-items:start; }
  .card { background:var(--card); border:1px solid var(--line); border-radius:14px; }
  .card-head { display:flex; align-items:center; justify-content:space-between; padding:15px 17px; border-bottom:1px solid var(--line); }
  .card-head b { font-size:13px; }
  .card-head span { color:var(--muted); font-size:11px; }
  .chart { display:flex; align-items:flex-end; gap:8px; height:190px; padding:22px 18px 10px; }
  .bar { flex:1; min-width:12px; border-radius:6px 6px 0 0; background:#dbeafe; position:relative; }
  .bar.hot { background:#f59e0b; }
  .bar.hot2 { background:#ef4444; }
  .bar span { position:absolute; left:50%; bottom:-20px; transform:translateX(-50%); color:var(--muted); font-size:9px; white-space:nowrap; }
  .chart-foot { padding:4px 18px 16px; color:var(--muted); font-size:10.5px; }
  .job { display:grid; grid-template-columns:1.1fr .9fr .8fr; gap:8px; padding:10px 17px; border-top:1px solid #edf1f5; font-size:11.5px; align-items:center; }
  .job:first-child { border-top:0; }
  .job b { font-weight:600; }
  .job span { color:var(--muted); }
  .pill { display:inline-flex; width:max-content; border-radius:999px; padding:2px 8px; font-size:10px; }
  .pill.ok { background:#e8f7f2; color:var(--ok); }
  .pill.warn { background:#fff4e5; color:var(--warn); }
  .pill.bad { background:#fee4e2; color:#b42318; }
  .fix { padding:16px; }
  .fix h3 { margin:0 0 5px; font-size:14px; }
  .fix p { margin:0; color:var(--muted); font-size:11.5px; line-height:1.7; }
  .fix-list { margin:12px 0 0; padding:0; list-style:none; }
  .fix-list li { display:flex; justify-content:space-between; gap:10px; padding:8px 0; border-top:1px solid #edf1f5; font-size:11.5px; }
  .fix-list li:first-child { border-top:0; }
  .footer-note { margin-top:14px; color:var(--muted); font-size:10.5px; }
  @media (max-width: 760px) {
    .topbar { padding:12px 14px; flex-wrap:wrap; }
    .page { padding:18px 14px 30px; }
    .stats { grid-template-columns:1fr 1fr; }
    .grid { grid-template-columns:1fr; }
    .chart { height:150px; }
    .job { grid-template-columns:1.1fr .8fr; }
    .job span:last-child { display:none; }
  }
</style>
</head>
<body>
  <header class="topbar">
    <div class="brand"><span class="brand-dot">W</span> Worker Ops</div>
    <div class="top-meta"><span class="badge">修复验证 · MR !132</span><span>prod 已回滚 · 当前预览为修复分支</span></div>
  </header>
  <main class="page">
    <div class="page-head">
      <div><h1>Order Worker 运行健康</h1><div class="sub">order-worker · 最近 24 小时 · 修复验证</div></div>
      <div style="display:flex;gap:8px;"><button class="ghost" id="refresh-btn">重新检查</button><button class="primary" id="verify-btn">查看验证报告</button></div>
    </div>
    <section class="stats">
      <div class="stat"><span>错误率</span><b style="color:var(--warn);">0.8%</b><small>prod 回滚前 6.8%</small></div>
      <div class="stat"><span>队列积压</span><b>1.2k</b><small>较峰值 -38%</small></div>
      <div class="stat"><span>重试次数</span><b>24</b><small>全部成功</small></div>
      <div class="stat"><span>p95 延迟</span><b>180ms</b><small>SLO 300ms</small></div>
    </section>
    <section class="grid">
      <div class="card">
        <div class="card-head"><b>错误率趋势</b><span>修复分支 · 每 2 小时</span></div>
        <div class="chart">
          <div class="bar" style="height:28%"><span>00</span></div>
          <div class="bar" style="height:36%"><span>02</span></div>
          <div class="bar hot" style="height:64%"><span>04</span></div>
          <div class="bar hot2" style="height:92%"><span>06</span></div>
          <div class="bar hot" style="height:58%"><span>08</span></div>
          <div class="bar" style="height:30%"><span>10</span></div>
          <div class="bar" style="height:18%"><span>12</span></div>
          <div class="bar" style="height:14%"><span>14</span></div>
        </div>
        <div class="chart-foot">06:00 错误率达到 6.8%，触发 prod 回滚；修复分支重试后回落到 0.8%。</div>
      </div>
      <aside class="card fix">
        <div class="card-head" style="margin:-16px -16px 14px;border-bottom:1px solid var(--line);"><b>修复内容</b><span>MR !132</span></div>
        <h3>启动顺序与迁移锁</h3>
        <p>补充数据库迁移锁重试与就绪探针，避免 worker 启动时因锁等待被判定失败。</p>
        <ul class="fix-list">
          <li><span>迁移锁重试</span><b>3 次 · 退避</b></li>
          <li><span>就绪探针</span><b>failureThreshold 6</b></li>
          <li><span>单测</span><b style="color:var(--ok);">24/24 通过</b></li>
          <li><span>预览 smoke</span><b style="color:var(--ok);">通过</b></li>
        </ul>
        <div class="footer-note">数据来自预览 seed · 只读，不影响 test / prod。</div>
      </aside>
    </section>
    <section class="card">
      <div class="card-head"><b>最近任务</b><span>展示 4 条</span></div>
      <div class="job"><b>order-worker-7d9f</b><span>迁移锁等待</span><span class="pill warn">重试成功</span></div>
      <div class="job"><b>order-worker-2k4m</b><span>正常处理</span><span class="pill ok">成功</span></div>
      <div class="job"><b>order-worker-9x1p</b><span>错误率异常</span><span class="pill bad">已回滚</span></div>
      <div class="job"><b>order-worker-5b2c</b><span>正常处理</span><span class="pill ok">成功</span></div>
    </section>
  </main>
  <script>
    (function () {
      document.getElementById('refresh-btn').addEventListener('click', function () {
        this.textContent = '已检查 10:' + String(new Date().getMinutes()).padStart(2, '0');
        if (window.parent !== window) window.parent.postMessage({ type: 'preview-activity' }, '*');
      });
      document.getElementById('verify-btn').addEventListener('click', function () {
        this.textContent = '验证报告已打开';
        if (window.parent !== window) window.parent.postMessage({ type: 'preview-activity' }, '*');
      });
      document.addEventListener('click', function () {
        if (window.parent !== window) window.parent.postMessage({ type: 'preview-activity' }, '*');
      });
      document.addEventListener('keydown', function () {
        if (window.parent !== window) window.parent.postMessage({ type: 'preview-activity' }, '*');
      });
    })();
  </script>
</body>
</html>`;
  }

  function renderTaskFileTree(files, taskId) {
    const groups = {};
    files.forEach((file) => {
      const parts = String(file.path).split('/');
      const dir = parts.slice(0, -1).join('/') || '/';
      if (!groups[dir]) groups[dir] = [];
      groups[dir].push(file);
    });
    return Object.entries(groups).map(([dir, items]) => `<div class="task-file-group">
      <div class="task-file-dir">${icon('folder', 12)} ${esc(dir)}</div>
      ${items.map((file) => `<button class="task-file-row" type="button" data-action="task-file-diff" data-id="${taskId}" data-path="${esc(file.path)}">
        <span class="task-file-status status-${String(file.status).toLowerCase()}">${esc(file.status)}</span>
        <span class="task-file-name">${esc(file.path.split('/').pop())}</span>
        <span class="task-diff-stat"><i>+${file.additions || 0}</i><em>−${file.deletions || 0}</em></span>
      </button>`).join('')}
    </div>`).join('');
  }

  function renderTaskEvent(event, task) {
    if (event.type === 'system') {
      return `<div class="task-event task-event-system"><span class="task-event-time">${esc(event.time || '')}</span><span>${esc(event.content)}</span></div>`;
    }
    if (event.type === 'plan') {
      return `<div class="task-event task-plan"><div class="task-event-title">${icon('layers', 14)} ${esc(event.title || '执行计划')}</div><div class="task-plan-list">${(event.items || []).map((item) => `<div class="task-plan-item ${item.done ? 'done' : item.active ? 'active' : ''}"><span class="task-plan-dot">${item.done ? '✓' : item.active ? '•' : ''}</span><span>${esc(item.text)}</span></div>`).join('')}</div></div>`;
    }
    if (event.type === 'thinking') {
      return `<details class="task-event task-thinking" open><summary><span class="task-event-icon">${icon('brain', 14)}</span><b>思考过程</b><span class="task-event-meta">${esc(event.duration || '')}</span><span class="chev">▾</span></summary><div class="task-thinking-content">${esc(event.content)}</div></details>`;
    }
    if (event.type === 'tool') {
      return `<div class="task-event task-tool"><div class="task-event-head"><span class="task-event-icon">${icon('terminal', 14)}</span><b>${esc(event.name)}</b><span class="task-tool-status ${event.status === '失败' ? 'bad' : event.status === '运行中' ? 'run' : event.status === '未执行' ? 'idle' : 'ok'}">${esc(event.status)}</span><span class="task-event-meta">${esc(event.duration || '')}</span></div>${event.args ? `<div class="task-tool-args">${esc(event.args)}</div>` : ''}${event.result ? `<div class="task-tool-result">${esc(event.result)}</div>` : ''}</div>`;
    }
    if (event.type === 'file') {
      return `<div class="task-event task-file-event"><div class="task-event-head"><span class="task-event-icon">${icon('file', 14)}</span><b>文件变更</b><span class="task-file-path">${esc(event.path)}</span><span class="task-diff-stat"><i>+${event.additions || 0}</i><em>−${event.deletions || 0}</em></span><button class="card-link" type="button" data-action="task-file-diff" data-id="${task.id}" data-path="${esc(event.path)}">查看 Diff</button></div></div>`;
    }
    if (event.type === 'message') return renderTaskMessage(event, task);
    return '';
  }

  function renderTaskMessage(event, task) {
    const isUser = event.role === 'user';
    return `<div class="task-message ${isUser ? 'user' : ''}">
      ${isUser ? avatar('张明', '#175cd3', true) : `<span class="task-agent-avatar">${icon('bot', 14)}</span>`}
      <div class="task-message-body"><div class="task-message-name">${isUser ? '张明' : esc(task.agent)} <span>${esc(event.time || '')}</span></div><div class="task-message-bubble">${esc(event.content)}</div></div>
    </div>`;
  }

  function renderTaskChat(task, typing = false) {
    if (!task._chat.length && !typing) return '';
    return `${task._chat.length ? `<div class="task-chat-divider">对话</div>${task._chat.map((message) => renderTaskMessage(message, task)).join('')}` : ''}${typing ? '<div class="task-chat-typing"><span class="task-live-dot"></span> Agent 正在输入…</div>' : ''}`;
  }

  function taskStreamIndicator(task) {
    if (task.status === '运行中') return `<span class="task-live-dot"></span><span>Agent 正在执行${task._visibleEvents < task._events.length ? ` · 第 ${task._visibleEvents}/${task._events.length} 步` : ''}…</span>`;
    if (task.status === '排队中') return `<span class="task-live-dot queued"></span><span>等待 Agent worker…</span>`;
    if (task.status === '已中止') return `<span class="task-live-dot stopped"></span><span>任务已中止</span>`;
    if (task.status === '待确认' || task.status === '待审批') return `<span class="task-live-dot waiting"></span><span>等待人工确认</span>`;
    if (task.status === '成功') return `<span class="task-live-dot done"></span><span>任务已完成</span>`;
    if (task.status === '失败') return `<span class="task-live-dot failed"></span><span>任务执行失败</span>`;
    return '';
  }

  function updateTaskStreamIndicator(task) {
    const element = $('#task-stream-end');
    if (element) element.innerHTML = taskStreamIndicator(task);
  }

  function scrollTaskToLatest() {
    const stream = $('#task-stream');
    if (!stream) return;
    stream.scrollTop = stream.scrollHeight;
  }

  function appendTaskEventToDom(task, event) {
    const box = $('#task-agent-events');
    if (!box) return;
    box.insertAdjacentHTML('beforeend', renderTaskEvent(event, task));
    updateTaskStreamIndicator(task);
    if (state.taskAutoScroll) scrollTaskToLatest();
  }

  function startTaskStream(task) {
    if (task.status !== '运行中' || task._visibleEvents >= task._events.length) {
      updateTaskStreamIndicator(task);
      return;
    }
    const step = () => {
      if (taskIdFromRoute() !== task.id || task.status !== '运行中') return;
      if (task._visibleEvents < task._events.length) {
        const event = task._events[task._visibleEvents++];
        appendTaskEventToDom(task, event);
        const timer = setTimeout(step, 1100);
        taskTimers.push(timer);
      } else {
        updateTaskStreamIndicator(task);
      }
    };
    const timer = setTimeout(step, 900);
    taskTimers.push(timer);
  }

  function initTaskDetailPage() {
    const taskId = taskIdFromRoute();
    const task = taskId ? taskById(taskId) : null;
    if (!task) return;
    ensureTaskView(task);
    state.taskAutoScroll = true;
    const stream = $('#task-stream');
    if (stream) {
      stream.addEventListener('scroll', () => {
        const nearBottom = stream.scrollHeight - stream.scrollTop - stream.clientHeight < 90;
        state.taskAutoScroll = nearBottom;
        const jump = $('#task-jump-latest');
        if (jump) jump.hidden = nearBottom;
      });
      stream.scrollTop = stream.scrollHeight;
    }
    const input = $('#task-chat-input');
    if (input) {
      input.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' && !event.shiftKey) {
          event.preventDefault();
          sendTaskMessage();
        }
      });
    }
    startTaskStream(task);
  }

  function sendTaskMessage() {
    const taskId = taskIdFromRoute();
    const task = taskId ? taskById(taskId) : null;
    if (!task) return;
    ensureTaskView(task);
    const input = $('#task-chat-input');
    const content = input ? input.value.trim() : '';
    if (!content) {
      toast('请输入要发送的内容。', 'warning');
      if (input) input.focus();
      return;
    }
    task._chat.push({ type: 'message', role: 'user', time: nowTime(), content });
    if (input) {
      input.value = '';
      input.focus();
    }
    const chatBox = $('#task-chat-events');
    if (chatBox) chatBox.innerHTML = renderTaskChat(task, true);
    if (state.taskAutoScroll) scrollTaskToLatest();
    const timer = setTimeout(() => {
      if (taskIdFromRoute() !== task.id) return;
      task._chat.push({ type: 'message', role: 'assistant', time: nowTime(), content: taskReplyFor(task, content) });
      const box = $('#task-chat-events');
      if (box) box.innerHTML = renderTaskChat(task);
      if (state.taskAutoScroll) scrollTaskToLatest();
    }, 1000);
    taskTimers.push(timer);
  }

  function taskReplyFor(task, content) {
    if (/测试|验证/.test(content)) return `我会补充运行 ${task.requirementId || '当前任务'} 相关模块的单测与冒烟验证，并在结果出来后同步。`;
    if (/风险|问题/.test(content)) return '当前主要风险是变更影响面与测试覆盖。建议先在 test 环境观察指标，再决定是否进入发布。';
    if (/中断|停止/.test(content)) return '如需停止执行，请点击输入框旁的「中断任务」按钮；我会保留当前执行记录和会话上下文。';
    return `收到。我已把这条补充纳入「${task.title}」的执行上下文，会在下一步处理中体现。`;
  }

  function openTaskPage(id) {
    const task = taskById(id);
    if (!task) return;
    state.taskReturn = 'agents';
    navigate(`#/tasks/${encodeURIComponent(task.id)}`);
  }

  function backFromTask() {
    clearTaskTimers();
    navigate('#/agents');
  }

  function openRepoPage(repoId) {
    const repo = repoById(repoId);
    if (!repo) return;
    state.repoTab = 'code';
    state.repoFile = 'README.md';
    state.repoBranch = repo.defaultBranch;
    navigate(`#/code/${encodeURIComponent(repo.id)}`);
  }

  function openMrPage(repoId, mrId) {
    state.repoTab = 'mrs';
    state.mrTab = 'overview';
    state.mrDetailId = null;
    state.mrLoad = { key: null, status: 'idle', error: null, fetchedAt: null, seq: 0, promise: null };
    state.mrData = null;
    state.mrLineComposer = null;
    navigate(`#/code/${encodeURIComponent(repoId)}/mrs/${encodeURIComponent(mrId.replace(/^!/, ''))}`);
  }

  function openTaskFileDiff(taskId, path) {
    const task = taskById(taskId);
    if (!task) return;
    ensureTaskView(task);
    const file = (task._files || []).find((item) => item.path === path);
    if (!file) return;
    const diff = file.diff || [];
    openPanel({
      title: path,
      sub: `${file.status} · +${file.additions || 0} −${file.deletions || 0}`,
      body: diff.length ? `<div class="diff">${diff.map((line) => `<div class="diff-line ${line.type}"><span class="ln">${line.type === 'add' ? '+' : line.type === 'del' ? '−' : ' '}</span><span>${esc(line.text)}</span></div>`).join('')}</div>` : '<div class="empty-table">该文件暂无 Diff 详情。</div>',
      footer: `<button class="btn btn-primary" type="button" data-action="close-overlay">关闭</button>`,
      wide: true
    });
  }

  function interruptTaskPage(taskId) {
    const task = taskById(taskId);
    if (!task) return;
    ensureTaskView(task);
    clearTaskTimers();
    task.status = '已中止';
    task.updated = nowTime();
    task.progress = Math.min(task.progress || 0, 90);
    task._events.push({ type: 'system', time: nowTime(), content: '用户中断任务，后续执行已停止。' });
    task._visibleEvents = task._events.length;
    audit('中断 Agent 任务', task.id, '成功', { after: { status: '已中止' } });
    renderMain();
    toast('任务已中断，执行记录已保留。', 'warning', '任务已中止');
  }

  function rerunTaskPage(taskId) {
    const task = taskById(taskId);
    if (!task) return;
    ensureTaskView(task);
    clearTaskTimers();
    task.status = '运行中';
    task.progress = 10;
    task.updated = nowTime();
    task._events.push({ type: 'system', time: nowTime(), content: '用户重新执行任务，恢复 Agent worker。' });
    task._visibleEvents = task._events.length;
    markPreviewStaleForTask(task.id);
    audit('重新执行 Agent 任务', task.id, '成功', { after: { status: '运行中' } });
    renderMain();
    toast('任务已重新开始执行。', 'info', '重新执行中');
    setTimeout(() => {
      if (task.status !== '运行中') return;
      task._events.push({ type: 'thinking', time: nowTime(), duration: '4s', content: '继续沿上次中断的步骤执行，检查测试结果并收敛变更。' });
      task._events.push({ type: 'message', role: 'assistant', time: nowTime(), content: '重新执行完成，已恢复上下文并继续处理。' });
      task._visibleEvents = task._events.length;
      task.status = '待确认';
      task.progress = 100;
      task.updated = nowTime();
      if (taskIdFromRoute() === task.id) {
        renderMain();
        toast('重新执行完成，等待人工确认。', 'success', '重新执行完成');
      }
    }, 2000);
  }

  /* ---------------- pages: code ---------------- */
  function renderCode() {
    const project = currentProject();
    const repos = projectRepos(project.id);
    return `
      ${listToolbar(`${repos.length} 个仓库 · ${esc(project.name)}`, `<button class="btn btn-outline" type="button" data-action="toast" data-msg="演示环境：将打开 Gitea">${icon('external', 14)} 打开 Gitea</button>`)}
      <div class="grid grid-2">${repos.map((repo) => `<section class="card repo-card" data-action="open-repo" data-id="${repo.id}" tabindex="0" role="button">
        <div class="card-body" style="padding:16px;">
          <div class="flex" style="align-items:flex-start;gap:10px;">
            <div class="icon-tile">${icon('git', 18)}</div>
            <div style="min-width:0;"><div class="card-title">${esc(repo.name)} <span class="tag">${esc(repo.visibility)}</span></div><div class="card-sub">${esc(repo.path)} · ${esc(repo.lang)}</div></div>
            <span class="muted" style="margin-left:auto;">→</span>
          </div>
          <p class="repo-card-desc">${esc(repo.description)}</p>
          <div class="divider"></div>
          <div class="meta-grid" style="grid-template-columns:1fr 1fr;">
            <div class="meta-item"><div class="meta-label">默认分支</div><div class="meta-value">${esc(repo.defaultBranch)}</div></div>
            <div class="meta-item"><div class="meta-label">最近提交</div><div class="meta-value" style="font-family:var(--mono);font-size:10.5px;">${esc(repo.lastCommit)}</div></div>
            <div class="meta-item" style="grid-column:1/-1;"><div class="meta-label">提交说明</div><div class="meta-value">${esc(repo.lastMsg)}</div></div>
          </div>
          <div class="flex" style="margin-top:12px;color:var(--faint);font-size:10.5px;">
            <span>${icon('file', 12)} ${repo.docs} 篇文档</span><span>${icon('layers', 12)} ${repo.mrs} 个 MR</span><span style="margin-left:auto;">更新 ${esc(repo.updated)}</span>
          </div>
          <div class="btn-row" style="margin-top:12px;">
            <button class="btn btn-outline btn-sm" type="button" data-action="toast" data-msg="已复制仓库地址">复制地址</button>
            <span class="card-link" style="margin-left:auto;">查看仓库 →</span>
          </div>
        </div>
      </section>`).join('') || `<div class="card"><div class="card-body">${emptyTable('当前项目还没有代码仓')}</div></div>`}</div>
    `;
  }

  function repoBranches(repo) {
    return REPO_BRANCHES[repo.id] || [repo.defaultBranch];
  }

  function repoFiles(repo) {
    return (REPO_FILES[repo.id] || []).slice().sort((a, b) => a.path.localeCompare(b.path));
  }

  function renderRepoFileTree(files, selected) {
    const groups = {};
    files.forEach((file) => {
      const dir = file.path.includes('/') ? file.path.split('/').slice(0, -1).join('/') : '/';
      if (!groups[dir]) groups[dir] = [];
      groups[dir].push(file);
    });
    return Object.entries(groups).map(([dir, items]) => `<div class="repo-tree-group">
      <div class="repo-tree-dir">${icon('folder', 12)} ${esc(dir)}</div>
      ${items.map((file) => `<button class="repo-tree-file ${file.path === selected ? 'active' : ''}" type="button" data-action="repo-file" data-path="${esc(file.path)}">${icon('file', 12)} ${esc(file.path.split('/').pop())}</button>`).join('')}
    </div>`).join('');
  }

  function renderRepoFileView(repo, file) {
    if (!file) return '<div class="empty-table">该仓库暂无演示文件</div>';
    const lines = String(file.content || '').split('\n');
    return `<div class="repo-file-head"><span>${icon('file', 13)} ${esc(file.path)}</span><span class="tag">${lines.length} 行</span><span class="tag">${esc(repo.lang)}</span></div>
      <div class="repo-code">${lines.map((line, index) => `<div class="repo-code-line"><span class="repo-ln">${index + 1}</span><span class="repo-code-text">${esc(line) || ' '}</span></div>`).join('')}</div>`;
  }

  function renderRepoCodeTab(repo) {
    const branches = repoBranches(repo);
    const branch = branches.includes(state.repoBranch) ? state.repoBranch : repo.defaultBranch;
    state.repoBranch = branch;
    const files = repoFiles(repo);
    const file = files.find((item) => item.path === state.repoFile) || files.find((item) => item.path === 'README.md') || files[0];
    if (file) state.repoFile = file.path;
    return `<div class="repo-code-toolbar">
      <select class="select repo-branch-select" data-action="repo-branch" aria-label="切换分支">${branches.map((item) => `<option value="${esc(item)}" ${item === branch ? 'selected' : ''}>${esc(item)}</option>`).join('')}</select>
      <div class="repo-commit"><span class="repo-commit-hash">${esc(repo.lastCommit)}</span><span>${esc(repo.lastMsg)}</span><span class="faint">${esc(repo.updated)} · Coding Agent</span></div>
    </div>
    <div class="repo-code-layout">
      <aside class="repo-file-tree"><div class="repo-tree-title">文件 · ${files.length}</div>${renderRepoFileTree(files, state.repoFile)}</aside>
      <section class="repo-file-view">${renderRepoFileView(repo, file)}</section>
    </div>`;
  }

  function renderRepoDetail(repoId) {
    const repo = repoById(repoId);
    if (!repo) return `<div class="empty"><div class="empty-icon">${icon('git', 30)}</div><h2>仓库不存在</h2><p>该仓库可能已被删除或链接已失效。</p><button class="btn btn-primary" type="button" data-action="back-repo-list">返回代码仓</button></div>`;
    const project = projectById(repo.projectId);
    const mrs = MRS.filter((mr) => mr.repoId === repo.id);
    const tab = ['code', 'mrs'].includes(state.repoTab) ? state.repoTab : 'code';
    state.repoTab = tab;
    return `<div class="repo-detail">
      <button class="task-back" type="button" data-action="back-repo-list">← 返回代码仓</button>
      <div class="repo-header">
        <div class="repo-title-row"><span class="repo-owner">${esc(project?.name || '')} /</span><h1>${esc(repo.name)}</h1><span class="tag">${esc(repo.visibility)}</span></div>
        <p class="repo-desc">${esc(repo.description)}</p>
        <div class="repo-meta"><span>${icon('git', 12)} ${esc(repo.path)}</span><span>${icon('layers', 12)} 默认分支 ${esc(repo.defaultBranch)}</span><span>${icon('clock', 12)} 更新 ${esc(repo.updated)}</span><button class="btn btn-outline btn-sm" type="button" data-action="toast" data-msg="已复制克隆地址">复制克隆地址</button><button class="btn btn-outline btn-sm" type="button" data-action="toast" data-msg="演示环境：仓库设置、分支保护与 Wiki/Release 请在 Gitea 中管理">${icon('external', 13)} 在 Gitea 中管理</button></div>
      </div>
      <div class="tabs repo-tabs">
        ${[{ id: 'code', label: '代码' }, { id: 'mrs', label: `合并请求 ${mrs.length}` }].map((item) => `<button class="tab ${tab === item.id ? 'active' : ''}" type="button" data-action="repo-tab" data-tab="${item.id}">${item.label}</button>`).join('')}
      </div>
      ${tab === 'code' ? renderRepoCodeTab(repo) : renderRepoMrsTab(repo, mrs)}
    </div>`;
  }

  function renderRepoMrsTab(repo, mrs) {
    return `<section class="card"><div class="card-body" style="padding-top:12px;">
      <div class="table-wrap"><table>
        <thead><tr><th>合并请求</th><th>作者</th><th>分支</th><th>检查</th><th>状态</th><th>更新</th></tr></thead>
        <tbody>${mrs.length ? mrs.map((mr) => `<tr class="row-click" data-action="open-mr-page" data-id="${mr.id}" data-repo="${repo.id}" tabindex="0">
          <td><div class="cell-main"><b>${esc(mr.title)}</b><small>${esc(mr.id)}</small></div></td>
          <td><span class="tag">${icon('bot', 11)} ${esc(mr.author)}</span></td>
          <td class="nowrap" style="font-size:10.5px;">${esc(mr.source)} → ${esc(mr.target)}</td>
          <td><div class="flex" style="gap:4px;">${mr.checks.map((check) => `<span class="pill ${toneFor(check.status)} no-dot">${esc(check.name)}</span>`).join('')}</div></td>
          <td>${pill(mr.status)}</td>
          <td class="nowrap">${esc(mr.updated)}</td>
        </tr>`).join('') : `<tr><td colspan="6">${emptyTable('当前仓库没有合并请求')}</td></tr>`}</tbody>
      </table></div>
    </div></section>`;
  }

  /* ---------------- mock SCM BFF: async reads/writes with latency and error injection ---------------- */

  function formatClock(ts) {
    if (!ts) return '—';
    const d = new Date(ts);
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}:${String(d.getSeconds()).padStart(2, '0')}`;
  }

  const mrRouteKey = (repoId, mrNumber) => `${repoId}::${String(mrNumber)}`;

  function reviewList(mr) {
    return (mr.reviews || []).filter((review) => !review.dismissed);
  }
  function approvalsOf(mr) {
    return reviewList(mr).filter((review) => review.event === 'APPROVED');
  }
  function unresolvedChangesOf(mr) {
    return reviewList(mr).find((review) => review.event === 'REQUEST_CHANGES') || null;
  }
  function currentUserReviewOf(mr) {
    return reviewList(mr).filter((review) => review.author === CURRENT_USER).slice(-1)[0] || null;
  }

  function computeMrReadiness(mr) {
    const blockers = [];
    if (mr.status === '已合并') blockers.push({ code: 'merged', label: '已合并', detail: '该 MR 已经合并' });
    if (mr.conflict) blockers.push({ code: 'conflict', label: '存在合并冲突', detail: '请先更新分支并解决冲突' });
    const approvals = approvalsOf(mr).length;
    if (approvals < 1) blockers.push({ code: 'approvals', label: '至少需要 1 个人类批准', detail: `当前 ${approvals}/1` });
    const changes = unresolvedChangesOf(mr);
    if (changes) blockers.push({ code: 'changes_requested', label: '有未解决的修改请求', detail: `${changes.author}：${changes.body || '请求修改'}` });
    const failing = (mr.checks || []).filter((check) => check.name !== 'review' && check.status !== '成功');
    if (failing.length) blockers.push({ code: 'checks', label: '流水线检查未全部通过', detail: failing.map((check) => `${check.name} ${check.status}`).join('、') });
    return { ready: blockers.length === 0, blockers, approvals, requiredApprovals: 1 };
  }

  const mockBff = (() => {
    const failures = new Map();
    let seq = 9000;
    const later = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    const fail = (code, message, details) => {
      const error = new Error(message);
      error.code = code;
      error.details = details;
      return error;
    };
    const findMr = (repoId, id) => {
      const mr = MRS.find((item) => item.repoId === repoId && item.id === id);
      if (!mr) throw fail('MR_NOT_FOUND', '合并请求不存在或无权访问');
      return mr;
    };
    const maybeFail = (op) => {
      const next = failures.get(op);
      if (!next) return;
      failures.delete(op);
      throw fail(next.code, next.message);
    };
    const addReview = (mr, event, body) => {
      const review = { id: `RV-${++seq}`, author: CURRENT_USER, event, body, time: nowTime(), commit: mr.headSha || '', dismissed: false };
      mr.reviews = mr.reviews || [];
      mr.reviews.push(review);
      mr.comments.push({
        id: `MC-${++seq}`,
        author: CURRENT_USER,
        time: nowTime(),
        kind: 'review-summary',
        event,
        content: event === 'APPROVED' ? '批准了本次变更。' : event === 'DISMISSED' ? '撤回了修改请求。' : body
      });
      return review;
    };
    return {
      readiness: computeMrReadiness,
      approvals: approvalsOf,
      unresolvedChanges: unresolvedChangesOf,
      currentUserReview: currentUserReviewOf,
      failNext(op, code = 'MOCK_ERROR', message = '模拟的 Gitea 错误') { failures.set(op, { code, message }); },
      reset() { failures.clear(); },
      getMr(repoId, id) {
        return later(320 + Math.round(Math.random() * 260)).then(() => {
          maybeFail('getMr');
          const mr = findMr(repoId, id);
          return { mr, fetchedAt: Date.now(), headSha: mr.headSha || '', readiness: computeMrReadiness(mr) };
        });
      },
      postComment(repoId, id, content) {
        return later(240).then(() => {
          maybeFail('postComment');
          const mr = findMr(repoId, id);
          const comment = { id: `MC-${++seq}`, author: CURRENT_USER, time: nowTime(), kind: 'comment', content };
          mr.comments.push(comment);
          mr.updated = nowTime();
          return comment;
        });
      },
      addLineComment(repoId, id, payload) {
        return later(260).then(() => {
          maybeFail('addLineComment');
          const mr = findMr(repoId, id);
          const comment = {
            id: `MC-${++seq}`,
            author: CURRENT_USER,
            time: nowTime(),
            kind: 'review',
            file: payload.path,
            side: payload.side,
            line: Number(payload.line),
            commit: payload.sha || mr.headSha,
            code: payload.code || '',
            content: payload.body
          };
          mr.comments.push(comment);
          mr.updated = nowTime();
          return comment;
        });
      },
      submitReview(repoId, id, payload) {
        return later(300).then(() => {
          maybeFail('submitReview');
          const mr = findMr(repoId, id);
          if (payload.event === 'APPROVED' && approvalsOf(mr).some((review) => review.author === CURRENT_USER)) {
            throw fail('ALREADY_APPROVED', '你已经批准过该合并请求');
          }
          if (payload.event === 'REQUEST_CHANGES' && unresolvedChangesOf(mr)) {
            throw fail('ALREADY_CHANGES', '已有未解决的修改请求');
          }
          if (payload.event === 'REQUEST_CHANGES' && !String(payload.body || '').trim()) {
            throw fail('BODY_REQUIRED', '请求修改必须填写说明');
          }
          const review = addReview(mr, payload.event, String(payload.body || '').trim());
          if (payload.event === 'APPROVED') {
            mr.status = '已批准';
            const check = mr.checks.find((item) => item.name === 'review');
            if (check) check.status = '成功';
          } else if (payload.event === 'REQUEST_CHANGES') {
            mr.status = '待修改';
            const check = mr.checks.find((item) => item.name === 'review');
            if (check) check.status = '待处理';
          }
          mr.updated = nowTime();
          return review;
        });
      },
      dismissChanges(repoId, id) {
        return later(260).then(() => {
          maybeFail('dismissChanges');
          const mr = findMr(repoId, id);
          const review = unresolvedChangesOf(mr);
          if (!review) throw fail('NO_CHANGES', '没有可撤回的修改请求');
          if (review.author !== CURRENT_USER) throw fail('FORBIDDEN', '只有提出修改请求的人可以撤回（生产环境由 Gitea repo admin 操作）');
          review.dismissed = true;
          mr.status = '待评审';
          const check = mr.checks.find((item) => item.name === 'review');
          if (check) check.status = '待处理';
          mr.comments.push({ id: `MC-${++seq}`, author: CURRENT_USER, time: nowTime(), kind: 'review-summary', event: 'DISMISSED', content: '撤回了修改请求。' });
          mr.updated = nowTime();
          return review;
        });
      },
      mergeMr(repoId, id, payload) {
        return later(360).then(() => {
          maybeFail('mergeMr');
          const mr = findMr(repoId, id);
          const readiness = computeMrReadiness(mr);
          if (!readiness.ready) throw fail('MERGE_BLOCKED', '合并被阻断', readiness.blockers);
          mr.status = '已合并';
          mr.mergedAt = nowTime();
          mr.mergeMethod = payload.method || 'squash';
          mr.deleteBranch = payload.deleteBranch !== false;
          mr.mergeMessage = String(payload.message || '');
          mr.updated = nowTime();
          const check = mr.checks.find((item) => item.name === 'review');
          if (check) check.status = '成功';
          return mr;
        });
      }
    };
  })();
  window.__mockBff = mockBff;

  function ensureMrLoaded(repoId, mrNumber, options = {}) {
    const key = mrRouteKey(repoId, mrNumber);
    const current = state.mrLoad || {};
    if (!options.refresh && current.key === key && current.status === 'ready' && state.mrData) return Promise.resolve(state.mrData);
    if (!options.refresh && current.key === key && current.status === 'loading' && current.promise) return current.promise;
    const seq = ++state.mrRequestSeq;
    state.mrData = null;
    state.mrLoad = { key, status: 'loading', error: null, fetchedAt: current.key === key ? current.fetchedAt : null, seq, promise: null };
    const promise = mockBff.getMr(repoId, `!${mrNumber}`).then((data) => {
      if (seq !== state.mrRequestSeq) return null;
      state.mrData = data;
      state.mrLoad = { key, status: 'ready', error: null, fetchedAt: data.fetchedAt, seq, promise: null };
      const info = repoRouteInfo();
      if (info?.repoId === repoId && info?.mrNumber === String(mrNumber)) renderMain();
      return data;
    }).catch((error) => {
      if (seq !== state.mrRequestSeq) return null;
      state.mrLoad = { key, status: 'error', error, fetchedAt: current.key === key ? current.fetchedAt : null, seq, promise: null };
      const info = repoRouteInfo();
      if (info?.repoId === repoId && info?.mrNumber === String(mrNumber)) renderMain();
      return null;
    });
    state.mrLoad.promise = promise;
    return promise;
  }

  function refreshCurrentMr(options = {}) {
    const info = repoRouteInfo();
    if (!info?.mrNumber) return Promise.resolve(null);
    const promise = ensureMrLoaded(info.repoId, info.mrNumber, { ...options, refresh: true });
    renderMain();
    return promise;
  }

  function currentMrId() {
    const info = repoRouteInfo();
    return info?.mrNumber ? `!${info.mrNumber}` : null;
  }

  function getCurrentMr(id) {
    if (state.mrData?.mr?.id === id) return state.mrData.mr;
    return MRS.find((item) => item.id === id) || null;
  }

  function showMockBffError(error, fallback = '操作失败') {
    toast(error?.message || fallback, 'error', error?.code || 'Gitea 错误');
  }

  function renderMrComment(comment, mr) {
    const user = USERS.find((item) => item.name === comment.author);
    const isLineReview = comment.kind === 'review';
    const isReviewSummary = comment.kind === 'review-summary';
    const outdated = isLineReview && mr?.headSha && comment.commit && comment.commit !== mr.headSha;
    const summaryLabel = comment.event === 'APPROVED' ? '批准' : comment.event === 'DISMISSED' ? '已撤回' : '请求修改';
    return `<div class="mr-comment">
      ${avatar(comment.author, user?.color || '#175cd3', true)}
      <div class="mr-comment-body">
        <div class="mr-comment-head"><b>${esc(comment.author)}</b><span>${esc(comment.time)}</span>${isLineReview ? '<span class="tag">代码评审</span>' : ''}${isReviewSummary ? `<span class="tag">${summaryLabel}</span>` : ''}${outdated ? '<span class="tag">已过期</span>' : ''}</div>
        ${isLineReview ? `<button class="mr-review-meta" type="button" data-action="open-mr-diff-line" data-path="${esc(comment.file)}" data-line="${Number(comment.line) || 0}" data-side="${esc(comment.side || '')}" data-commit="${esc(comment.commit || '')}" aria-label="在代码变更中查看 ${esc(comment.file)} 第 ${esc(comment.line)} 行">${icon('file', 12)} ${esc(comment.file)}:${esc(comment.line)}${outdated ? ' · 已过期' : ''}</button><pre class="mr-review-code">${esc(comment.code || '')}</pre>` : ''}
        <p class="mr-comment-content">${esc(comment.content)}</p>
      </div>
    </div>`;
  }

  /* ---------------- pages: code repo - MR review ---------------- */

  function mrDiffBody(file, options = {}) {
    const headSha = options.headSha || '';
    const commentCount = options.commentCount || (() => 0);
    return `<div class="mr-diff">${(file.hunks || []).map((hunk) => {
      let oldNo = hunk.oldStart;
      let newNo = hunk.newStart;
      const rows = hunk.rows.map((row) => {
        const sign = row[0] || ' ';
        const text = row.slice(1);
        const type = sign === '+' ? 'add' : sign === '-' ? 'del' : 'context';
        const oldValue = sign === '+' ? '' : oldNo++;
        const newValue = sign === '-' ? '' : newNo++;
        const lineNo = type === 'del' ? oldValue : newValue;
        const side = type === 'del' ? 'old' : 'new';
        const count = options.commentable ? commentCount(file.path, side, lineNo) : 0;
        const addButton = options.commentable
          ? `<button class="mr-line-add ${count ? 'has-comments' : ''}" type="button" data-action="mr-line-comment" data-path="${esc(file.path)}" data-side="${side}" data-line="${lineNo}" data-sha="${esc(headSha)}" data-text="${esc(text)}" aria-label="在第 ${lineNo} 行添加评论${count ? `，已有 ${count} 条` : ''}">${count || '+'}</button>`
          : '<span class="mr-line-add-spacer" aria-hidden="true"></span>';
        const composer = options.commentable && state.mrLineComposer && state.mrLineComposer.path === file.path && state.mrLineComposer.side === side && Number(state.mrLineComposer.line) === Number(lineNo)
          ? `<div class="mr-line-composer" data-path="${esc(file.path)}" data-side="${side}" data-line="${lineNo}"><textarea id="mr-line-input" class="textarea" rows="2" maxlength="500" aria-label="行评论内容" placeholder="对此行添加评论（提交后写入 Gitea review）…"></textarea><div class="mr-line-composer-actions"><span class="form-hint">${esc(file.path)}:${lineNo}</span><button class="btn btn-outline btn-sm" type="button" data-action="mr-line-cancel">取消</button><button class="btn btn-primary btn-sm" type="button" data-action="mr-line-submit">添加行评论</button></div></div>`
          : '';
        return `<div class="mr-diff-line ${type}" data-line="${lineNo}" data-old-line="${oldValue}" data-new-line="${newValue}" data-side="${side}"><span class="sr-only">${type === 'context' ? '' : type === 'add' ? '新增行' : '删除行'}</span>${addButton}<span class="mr-diff-no">${oldValue}</span><span class="mr-diff-no">${newValue}</span><span class="mr-diff-sign" aria-hidden="true">${sign === ' ' ? ' ' : sign}</span><span class="mr-diff-text">${esc(text)}</span></div>${composer}`;
      }).join('');
      return `<div class="mr-diff-hunk">${esc(hunk.header)}</div>${rows}`;
    }).join('')}</div>`;
  }

  function mrDiffFileBlock(file, options = {}) {
    const stats = fileDiffStats(file);
    const head = `<span class="mr-diff-path" title="${esc(file.path)}">${icon('file', 12)} ${esc(file.path)}</span><span class="mr-diff-stats" aria-label="新增 ${stats.additions} 行，删除 ${stats.deletions} 行"><i>+${stats.additions}</i><em>−${stats.deletions}</em></span>`;
    if (options.collapsible === false) {
      return `<section class="mr-diff-file is-static" data-file-path="${esc(file.path)}"><div class="mr-diff-file-head">${head}</div>${mrDiffBody(file, options)}</section>`;
    }
    return `<details class="mr-diff-file" data-file-path="${esc(file.path)}" ${options.open === false ? '' : 'open'}><summary class="mr-diff-file-head"><span class="chev" aria-hidden="true">${icon('arrowDown', 12)}</span>${head}</summary>${mrDiffBody(file, options)}</details>`;
  }

  function renderMrSummary(mr) {
    const latest = mr.commits[0];
    return `<section class="card">
      <div class="card-head"><div><div class="card-title">变更摘要</div><div class="card-sub">${mr.files} 个文件 · ${mr.commits.length} 个提交 · +${mr.additions} −${mr.deletions}</div></div><div class="card-actions"><button class="card-link" type="button" data-action="mr-tab" data-tab="files">查看代码变更 →</button></div></div>
      <div class="card-body">
        <div class="mr-summary-files">${mr.diffFiles.map((file) => {
          const stats = fileDiffStats(file);
          return `<button class="mr-summary-file" type="button" data-action="mr-open-file" data-path="${esc(file.path)}" title="${esc(file.path)}"><span class="mr-summary-path">${icon('file', 12)} ${esc(file.path)}</span><span class="mr-summary-stat"><i>+${stats.additions}</i><em>−${stats.deletions}</em></span><span class="mr-summary-arrow" aria-hidden="true">→</span></button>`;
        }).join('')}</div>
        ${latest ? `<div class="mr-summary-latest"><span>最新提交</span><code>${esc(latest.sha)}</code><span class="truncate">${esc(latest.message)}</span><button class="card-link" type="button" data-action="mr-tab" data-tab="commits">全部 ${mr.commits.length} 个提交 →</button></div>` : ''}
      </div>
    </section>`;
  }

  function renderMrOverview(mr, requirement) {
    return `
      <section class="card"><div class="card-head"><div><div class="card-title">变更说明</div><div class="card-sub">${esc(mr.id)} · ${esc(mr.source)} → ${esc(mr.target)}</div></div></div><div class="card-body"><p class="mr-description">${esc(mr.description)}</p></div></section>
      ${renderMrSummary(mr)}
      <section class="card"><div class="card-head"><div><div class="card-title">关联需求</div><div class="card-sub">需求单与变更的交付关系</div></div></div><div class="card-body">
        ${requirement ? `<button class="relation-item" type="button" data-action="open-req" data-id="${requirement.id}"><span class="relation-icon">${icon('layers', 15)}</span><span class="relation-copy"><b>${esc(requirement.id)} · ${esc(requirement.title)}</b><small>${esc(requirement.status)} · ${esc(requirement.owner)}</small></span><span class="tag" style="margin-left:auto;">查看需求</span></button>` : '<div class="empty-table">未关联需求</div>'}
      </div></section>
      <section class="card"><div class="card-head"><div><div class="card-title">流水线结果</div><div class="card-sub">构建、测试、扫描与评审检查</div></div></div><div class="card-body"><div class="gate-list">${mr.checks.map((check) => `<div class="gate-item ${check.status === '成功' ? 'ok' : check.status === '运行中' ? 'warn' : 'bad'}"><span class="gate-icon">${icon(check.status === '成功' ? 'check' : check.status === '运行中' ? 'refresh' : 'clock', 12)}</span><div><b>${esc(check.name)}</b><small>${esc(check.status)}</small></div></div>`).join('')}</div></div></section>`;
  }

  function renderMrFilesPane(mr) {
    const commentCount = (path, side, line) => (mr.comments || []).filter((comment) => comment.kind === 'review' && comment.file === path && Number(comment.line) === Number(line) && (!comment.side || comment.side === side)).length;
    return `<section class="card">
      <div class="card-head"><div><div class="card-title">代码变更</div><div class="card-sub">${mr.files} 个文件 · 统一 diff · 悬停行首 + 添加行评论</div></div><div class="card-actions"><button class="card-link" type="button" data-action="mr-files-expand">全部展开</button><button class="card-link" type="button" data-action="mr-files-collapse">全部收起</button></div></div>
      <div class="card-body"><div class="mr-diff-files">${mr.diffFiles.length ? mr.diffFiles.map((file) => mrDiffFileBlock(file, { open: true, commentable: true, headSha: mr.headSha, commentCount })).join('') : '<div class="empty-table">该 MR 没有代码变更</div>'}</div></div>
    </section>`;
  }

  function renderMrCommit(commit) {
    return `<details class="mr-commit" data-sha="${esc(commit.sha)}">
      <summary class="mr-commit-head">
        <span class="chev" aria-hidden="true">${icon('arrowDown', 12)}</span>
        <span class="mr-commit-main"><b title="${esc(commit.message)}">${esc(commit.message)}</b><small><code class="mr-commit-sha">${esc(commit.sha)}</code><span>${esc(commit.author)}</span><span>${esc(commit.time)}</span><span>${commit.files.length} 个文件</span></small></span>
        <span class="mr-commit-stat"><i>+${commit.additions}</i><em>−${commit.deletions}</em></span>
      </summary>
      <div class="mr-commit-body">${commit.files.map((file) => mrDiffFileBlock(file, { collapsible: false })).join('')}</div>
    </details>`;
  }

  function renderMrCommitsPane(mr) {
    return `<section class="card">
      <div class="card-head"><div><div class="card-title">提交列表</div><div class="card-sub">${mr.commits.length} 个提交 · 点击提交查看该次变更</div></div><div class="card-actions"><button class="card-link" type="button" data-action="mr-commits-expand">全部展开</button><button class="card-link" type="button" data-action="mr-commits-collapse">全部收起</button></div></div>
      <div class="card-body"><div class="mr-commit-list">${mr.commits.length ? mr.commits.map((commit) => renderMrCommit(commit)).join('') : '<div class="empty-table">该 MR 没有提交记录</div>'}</div></div>
    </section>`;
  }

  function renderMrDiscussion(mr) {
    return `<section class="card" id="mr-conversation"><div class="card-head"><div><div class="card-title">讨论区</div><div class="card-sub">${mr.comments.length} 条评论 · 包含代码评审</div></div></div><div class="card-body">
      <div class="mr-comment-list">${mr.comments.map((comment) => renderMrComment(comment, mr)).join('') || '<div class="empty-table">暂无评论</div>'}</div>
      <div class="mr-comment-compose"><textarea id="mr-comment-input" class="textarea" rows="3" maxlength="1000" aria-label="评论内容" placeholder="补充说明或评审意见…"></textarea><div class="flex" style="justify-content:flex-end;margin-top:8px;"><button class="btn btn-primary btn-sm" type="button" data-action="add-mr-comment" data-id="${mr.id}">发表评论</button></div></div>
    </div></section>`;
  }

  function renderMrTabs(mr, tab) {
    const tabs = [
      { id: 'overview', label: '概览' },
      { id: 'files', label: '变更文件', count: mr.files },
      { id: 'commits', label: '提交', count: mr.commits.length },
      { id: 'discussion', label: '讨论', count: mr.comments.length }
    ];
    return `<div class="tabs mr-tabs" role="tablist" aria-label="合并请求视图">${tabs.map((item) => `<button class="tab mr-tab ${tab === item.id ? 'active' : ''}" id="mr-tab-${item.id}" type="button" role="tab" aria-selected="${tab === item.id}" aria-controls="mr-pane-${item.id}" tabindex="${tab === item.id ? '0' : '-1'}" data-action="mr-tab" data-tab="${item.id}">${item.label}${item.count == null ? '' : `<span class="tab-count">${item.count}</span>`}</button>`).join('')}</div>`;
  }

  function switchMrTab(tab) {
    if (!['overview', 'files', 'commits', 'discussion'].includes(tab)) return;
    state.mrTab = tab;
    if (tab !== 'files') state.mrLineComposer = null;
    $$('.mr-detail .mr-tabs .mr-tab').forEach((button) => {
      const active = button.dataset.tab === tab;
      button.classList.toggle('active', active);
      button.setAttribute('aria-selected', String(active));
      button.tabIndex = active ? 0 : -1;
    });
    $$('.mr-detail .mr-pane').forEach((pane) => { pane.hidden = pane.id !== `mr-pane-${tab}`; });
  }

  function focusMrTab(tab) {
    document.querySelector(`.mr-detail .mr-tabs [data-tab="${tab}"]`)?.focus();
  }

  function revealMrDiff(path, line, side) {
    const file = Array.from(document.querySelectorAll('.mr-diff-file')).find((el) => el.dataset.filePath === path);
    const status = document.querySelector('#mr-diff-status');
    if (!file) {
      if (status) status.textContent = `未在本次变更中找到 ${path}`;
      toast('该文件不在本次变更中。', 'info');
      return;
    }
    file.open = true;
    $$('.mr-diff-line.is-target, .mr-diff-file.is-target').forEach((el) => el.classList.remove('is-target'));
    const candidates = Array.from(file.querySelectorAll('.mr-diff-line'));
    let lineEl = null;
    if (line) {
      if (side === 'old') lineEl = candidates.find((el) => el.dataset.side === 'old' && Number(el.dataset.oldLine) === Number(line));
      else if (side === 'new') lineEl = candidates.find((el) => el.dataset.side === 'new' && Number(el.dataset.newLine) === Number(line));
      if (!lineEl) lineEl = candidates.find((el) => Number(el.dataset.newLine) === Number(line)) || candidates.find((el) => Number(el.dataset.oldLine) === Number(line));
    }
    const target = lineEl || file;
    target.classList.add('is-target');
    if (status) status.textContent = lineEl ? `已定位 ${path} 第 ${line} 行` : `已定位 ${path}`;
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    target.scrollIntoView({ behavior, block: 'center' });
  }

  function renderMrLoading(repoId, mrNumber) {
    const repo = repoById(repoId);
    const known = MRS.find((item) => item.id === `!${mrNumber}` && item.repoId === repoId);
    return `<div class="mr-detail mr-loading" data-id="${esc(known?.id || `!${mrNumber}`)}" data-loading="true">
      <button class="task-back" type="button" data-action="back-repo-mrs">← 返回合并请求</button>
      <div class="mr-head">
        <div class="mr-title-row"><h1>${esc(known?.title || '加载合并请求…')}</h1><span class="tag">${esc(known?.id || `!${mrNumber}`)}</span></div>
        <div class="mr-meta"><span>${icon('clock', 12)} 正在从 Gitea 读取…</span>${repo ? `<span>${icon('git', 12)} ${esc(repo.name)}</span>` : ''}</div>
      </div>
      <div class="mr-loading-card" aria-busy="true" aria-live="polite">
        <div class="skeleton skeleton-title"></div>
        <div class="skeleton skeleton-line w80"></div>
        <div class="skeleton skeleton-line w60"></div>
        <div class="skeleton skeleton-block"></div>
        <span class="sr-only">正在加载合并请求</span>
      </div>
    </div>`;
  }

  function renderMrError(repoId, mrNumber, error) {
    const known = MRS.find((item) => item.id === `!${mrNumber}` && item.repoId === repoId);
    return `<div class="mr-detail mr-error" data-id="${esc(known?.id || `!${mrNumber}`)}">
      <button class="task-back" type="button" data-action="back-repo-mrs">← 返回合并请求</button>
      <div class="mr-error-card" role="alert">
        <div class="mr-error-icon">${icon('alert', 26)}</div>
        <h2>合并请求加载失败</h2>
        <p>${esc(error?.message || 'Gitea 暂时不可用，请稍后重试。')}</p>
        <div class="mr-error-code">${esc(error?.code || 'GITEA_ERROR')} · ${error?.retryable === false ? '不可重试' : '可重试'}</div>
        <div class="btn-row" style="justify-content:center;"><button class="btn btn-primary" type="button" data-action="mr-retry">${icon('refresh', 14)} 重试</button><button class="btn btn-outline" type="button" data-action="back-repo-mrs">返回列表</button></div>
      </div>
    </div>`;
  }

  function renderMrDetail(repoId, mrNumber) {
    const repo = repoById(repoId);
    const known = MRS.find((item) => item.id === `!${mrNumber}` && item.repoId === repoId);
    if (!repo || !known) return `<div class="empty"><div class="empty-icon">${icon('layers', 30)}</div><h2>合并请求不存在</h2><p>该 MR 可能已被删除或不属于当前仓库。</p><button class="btn btn-primary" type="button" data-action="back-repo-list">返回代码仓</button></div>`;
    const key = mrRouteKey(repoId, mrNumber);
    if (state.mrDetailId !== known.id) {
      state.mrDetailId = known.id;
      state.mrTab = 'overview';
      state.mrLineComposer = null;
    }
    if (state.mrLoad.key !== key || state.mrLoad.status === 'idle') {
      ensureMrLoaded(repoId, mrNumber);
    } else if (state.mrLoad.status === 'ready' && !state.mrData) {
      ensureMrLoaded(repoId, mrNumber, { refresh: true });
    }
    if (state.mrLoad.key === key && state.mrLoad.status === 'loading') return renderMrLoading(repoId, mrNumber);
    if (state.mrLoad.key === key && state.mrLoad.status === 'error') return renderMrError(repoId, mrNumber, state.mrLoad.error);
    const mr = state.mrData?.mr?.id === known.id ? state.mrData.mr : known;
    const tab = ['overview', 'files', 'commits', 'discussion'].includes(state.mrTab) ? state.mrTab : 'overview';
    state.mrTab = tab;
    const requirement = mr.requirementId ? requirementById(mr.requirementId) : null;
    const headSha = mr.headSha || mr.commits?.[0]?.sha || '';
    const unresolved = mockBff.unresolvedChanges(mr);
    const myChanges = unresolved?.author === CURRENT_USER;
    const approvedByMe = (mr.reviews || []).some((review) => review.author === CURRENT_USER && review.event === 'APPROVED' && !review.dismissed);
    const reviewable = ['待评审', '待审批', '待修改'].includes(mr.status) && mr.status !== '已合并';
    const canApprove = reviewable && !approvedByMe && !unresolved;
    const canRequestChanges = reviewable && !myChanges && !approvedByMe;
    const canMerge = mr.status !== '已合并';
    const readiness = mockBff.readiness(mr);
    const mergeTitle = readiness.ready ? '审批与检查已通过' : readiness.blockers.map((item) => item.label).join('；');
    return `<div class="mr-detail" data-id="${esc(mr.id)}" data-loaded="true">
      <button class="task-back" type="button" data-action="back-repo-mrs">← 返回合并请求</button>
      <div class="mr-head">
        <div class="mr-title-row"><h1>${esc(mr.title)}</h1>${pill(mr.status)}<span class="tag">${esc(mr.id)}</span></div>
        <div class="mr-meta"><span>${icon('git', 12)} ${esc(repo.name)}</span><span>${icon('users', 12)} ${esc(mr.author)}</span><span>${icon('clock', 12)} 更新 ${esc(mr.updated)}</span><span class="mr-freshness" data-fetched-at="${state.mrLoad.fetchedAt || ''}">${icon('refresh', 12)} 读取于 ${formatClock(state.mrLoad.fetchedAt)}</span>${headSha ? `<span class="mr-head-sha" title="当前 head">head ${esc(headSha)}</span>` : ''}<span>${esc(mr.source)} → ${esc(mr.target)}</span><span>${mr.files} 个文件 <i style="color:var(--success-ink);font-style:normal;">+${mr.additions}</i> <i style="color:var(--danger-ink);font-style:normal;">−${mr.deletions}</i></span></div>
        <div class="mr-actions">
          <button class="btn btn-outline btn-sm" type="button" data-action="mr-refresh" aria-label="刷新合并请求">${icon('refresh', 14)} 刷新</button>
          ${canApprove ? `<button class="btn btn-primary" type="button" data-action="approve-mr" data-id="${mr.id}">${icon('check', 14)} 批准 MR</button>` : ''}
          ${canRequestChanges ? `<button class="btn btn-outline" type="button" data-action="request-changes" data-id="${mr.id}">${icon('alert', 14)} 请求修改</button>` : ''}
          ${myChanges ? `<button class="btn btn-outline" type="button" data-action="dismiss-changes" data-id="${mr.id}">撤回修改请求</button>` : ''}
          ${canMerge ? `<button class="btn btn-outline" type="button" data-action="mr-merge" data-id="${mr.id}" title="${esc(mergeTitle)}">${icon('git', 14)} 合并</button>` : ''}
        </div>
      </div>
      ${mr.status === '已合并' ? `<div class="mr-merged-banner">${icon('check', 14)} 已合并${mr.mergedAt ? ` · ${esc(mr.mergedAt)}` : ''}${mr.mergeMethod ? ` · ${esc(mr.mergeMethod)}` : ''}${mr.deleteBranch ? ' · 已删除源分支' : ''}</div>` : ''}
      ${renderMrTabs(mr, tab)}
      <div id="mr-diff-status" class="sr-only" role="status" aria-live="polite"></div>
      <div class="mr-panes">
        <section class="mr-pane" id="mr-pane-overview" role="tabpanel" aria-labelledby="mr-tab-overview" ${tab !== 'overview' ? 'hidden' : ''}>${renderMrOverview(mr, requirement)}</section>
        <section class="mr-pane" id="mr-pane-files" role="tabpanel" aria-labelledby="mr-tab-files" ${tab !== 'files' ? 'hidden' : ''}>${renderMrFilesPane(mr)}</section>
        <section class="mr-pane" id="mr-pane-commits" role="tabpanel" aria-labelledby="mr-tab-commits" ${tab !== 'commits' ? 'hidden' : ''}>${renderMrCommitsPane(mr)}</section>
        <section class="mr-pane" id="mr-pane-discussion" role="tabpanel" aria-labelledby="mr-tab-discussion" ${tab !== 'discussion' ? 'hidden' : ''}>${renderMrDiscussion(mr)}</section>
      </div>
    </div>`;
  }

  function renderDocRoute(info) {
    const doc = docById(info.docId);
    if (!doc) return renderDocNotFound(info);
    if (info.scope === 'global' && !doc.published) return renderDocNotFound(info);
    if (info.edit && (info.scope === 'global' || doc.projectId !== state.projectId)) return renderDocNotFound(info);
    if (info.scope === 'project' && doc.projectId !== state.projectId) return renderDocNotFound(info);
    return info.edit ? renderDocEditor(doc, info) : renderDocPreview(doc, info);
  }

  function renderDocNotFound(info) {
    return `<div class="empty">
      <div class="empty-icon">${icon('file', 30)}</div>
      <h2>文档不存在或无权访问</h2>
      <p>该文档可能已取消发布，或不属于当前项目。</p>
      <button class="btn btn-primary" type="button" data-action="back-to-knowledge" data-tab="${info?.scope === 'global' ? 'global' : 'project'}">返回知识库</button>
    </div>`;
  }

  function renderDocPreview(doc, info) {
    const project = projectById(doc.projectId);
    const req = doc.requirementId ? requirementById(doc.requirementId) : null;
    const own = doc.projectId === state.projectId;
    const isGlobal = info.scope === 'global';
    return `<div class="doc-page">
      <button class="doc-back" type="button" data-action="back-to-knowledge" data-tab="${isGlobal ? 'global' : 'project'}">← 返回知识库</button>
      <div class="doc-header">
        <div class="doc-title-row"><span class="tag">${esc(doc.type)}</span>${pill(doc.status)}<span class="tag">${doc.published ? '平台总库' : '仅本项目'}</span>${own ? '' : '<span class="tag">只读</span>'}</div>
        <h1 class="doc-title">${esc(doc.title)}</h1>
        <div class="doc-meta"><span>${esc(doc.id)}</span><span>${esc(doc.owner)}</span><span>更新 ${esc(doc.updated)}</span>${isGlobal ? `<span>来源：${esc(project?.name || '—')}</span>` : ''}</div>
      </div>
      ${own ? `<div class="doc-actions">
        <button class="btn btn-primary" type="button" data-action="edit-doc" data-id="${doc.id}">${icon('file', 14)} 编辑</button>
        <button class="btn btn-outline" type="button" data-action="toggle-doc-publish" data-id="${doc.id}">${doc.published ? '取消发布' : '同步到平台总库'}</button>
      </div>` : ''}
      <div class="doc-layout">
        <section class="card doc-main"><article class="doc-content">${renderMarkdown(doc.content) || '<p class="muted">暂无正文</p>'}</article></section>
        <aside class="card doc-meta-card">
          <div class="drawer-section-title">文档信息</div>
          <div class="meta-grid">
            <div class="meta-item"><div class="meta-label">文档类型</div><div class="meta-value">${esc(doc.type)}</div></div>
            <div class="meta-item"><div class="meta-label">负责人</div><div class="meta-value">${esc(doc.owner)}</div></div>
            <div class="meta-item"><div class="meta-label">创建时间</div><div class="meta-value">${esc(doc.createdAt || '—')}</div></div>
            <div class="meta-item"><div class="meta-label">更新时间</div><div class="meta-value">${esc(doc.updated)}</div></div>
            <div class="meta-item"><div class="meta-label">RAG 状态</div><div class="meta-value">${pill(doc.status)}</div></div>
            <div class="meta-item"><div class="meta-label">检索范围</div><div class="meta-value">${doc.published ? '平台总库' : '仅本项目'}</div></div>
          </div>
          <div class="divider"></div>
          <div class="meta-item"><div class="meta-label">关联需求</div><div class="meta-value">${req ? (own ? `<button class="card-link" type="button" data-action="open-req" data-id="${req.id}">${esc(req.id)} · ${esc(req.title)}</button>` : `${esc(req.id)} · ${esc(req.title)}`) : '未关联'}</div></div>
          ${doc.published ? `<div class="form-hint" style="margin-top:10px;">已同步至平台总库：${esc(doc.publishedBy || '—')} · ${esc(doc.publishedAt || '—')}</div>` : ''}
        </aside>
      </div>
    </div>`;
  }

  function renderDocEditor(doc, info) {
    const reqs = projectRequirements(doc.projectId);
    if (state.docPreviewTimer) {
      clearTimeout(state.docPreviewTimer);
      state.docPreviewTimer = null;
    }
    state.docContext = { projectId: doc.projectId, iterationId: projectById(doc.projectId)?.iterationId || state.iterationId, reqTab: state.reqTab, taskReturn: state.taskReturn };
    state.docBaseline = { title: doc.title, type: doc.type, requirementId: doc.requirementId || '', content: doc.content };
    state.docHistory = [{ value: doc.content, start: 0, end: 0, at: Date.now() }];
    state.docRedo = [];
    state.docForceSnapshot = false;
    state.pendingDocRoute = null;
    const toolbar = [
      ['h1', 'H1'], ['h2', 'H2'], ['bold', 'B'], ['italic', 'I'], ['strike', 'S'],
      ['ul', '• 列表'], ['ol', '1. 列表'], ['quote', '引用'], ['inline-code', '`代码`'],
      ['code', '代码块'], ['link', '链接'], ['table', '表格'], ['hr', '分割线'], ['undo', '撤销'], ['redo', '重做']
    ];
    return `<div class="doc-page">
      <button class="doc-back" type="button" data-action="back-doc-preview" data-id="${doc.id}">← 返回预览</button>
      ${detailHead('编辑文档', `${doc.id} · ${esc(projectById(doc.projectId)?.name || '')}`, `<button class="btn btn-outline" type="button" data-action="cancel-doc-edit" data-id="${doc.id}">取消</button><button class="btn btn-primary" type="submit" form="doc-edit-form">保存</button>`)}
      <form id="doc-edit-form" data-form="save-doc" data-id="${doc.id}">
        <div class="card doc-edit-meta">
          <div class="field-row">
            <div class="field"><label for="doc-title">文档标题</label><input id="doc-title" name="title" class="input" required maxlength="80" value="${esc(doc.title)}"></div>
            <div class="field"><label for="doc-type">文档类型</label><select id="doc-type" name="type" class="select">${docTypeOptions.map((type) => `<option ${doc.type === type ? 'selected' : ''}>${type}</option>`).join('')}</select></div>
          </div>
          <div class="field"><label for="doc-requirement">关联需求（可选）</label><select id="doc-requirement" name="requirementId" class="select"><option value="">不关联</option>${reqs.map((req) => `<option value="${req.id}" ${doc.requirementId === req.id ? 'selected' : ''}>${esc(req.id)} · ${esc(req.title)}</option>`).join('')}</select></div>
        </div>
        <div class="card doc-toolbar doc-format-toolbar">${toolbar.map(([format, label]) => `<button class="doc-tool-btn" type="button" data-action="doc-format" data-format="${format}" title="${label}">${label}</button>`).join('')}</div>
        <div class="doc-split">
          <div class="card doc-pane"><div class="doc-pane-head">Markdown</div><textarea id="doc-content-input" name="content" class="doc-source" spellcheck="false">${esc(doc.content)}</textarea></div>
          <div class="card doc-pane"><div class="doc-pane-head">实时预览</div><div id="doc-preview" class="doc-content doc-preview">${renderMarkdown(doc.content)}</div></div>
        </div>
        <div class="doc-edit-foot"><span id="doc-word-count">字数 ${doc.content.replace(/\s/g, '').length}</span><span class="muted">保存后会重新索引；已发布文档会同步更新平台总库。</span></div>
      </form>
    </div>`;
  }

  function renderKnowledge() {
    const project = currentProject();
    const projectCount = projectDocs(project.id).length;
    const globalCount = DOCS.filter((doc) => doc.published).length;
    return `<div class="knowledge-page">
      <h1 class="sr-only">知识库</h1>
      ${tabsWithActions(`<div class="tabs">
        <button class="tab ${state.knowledgeTab === 'project' ? 'active' : ''}" type="button" data-action="knowledge-tab" data-tab="project">本项目文档 <span class="tab-count">${projectCount}</span></button>
        <button class="tab ${state.knowledgeTab === 'global' ? 'active' : ''}" type="button" data-action="knowledge-tab" data-tab="global">平台总库 <span class="tab-count">${globalCount}</span></button>
      </div>`, `<button class="btn btn-primary" type="button" data-action="new-doc">${icon('plus', 14)} 新建文档</button>`)}
      ${state.knowledgeTab === 'global' ? renderGlobalDocs() : renderProjectDocs()}
    </div>`;
  }

  function docReqCell(doc) {
    const req = doc.requirementId ? requirementById(doc.requirementId) : null;
    return req ? `<div class="cell-main"><b>${esc(req.id)}</b><small>${esc(req.title)}</small></div>` : '<span class="muted">未关联</span>';
  }

  function docSearchMatches(doc) {
    const query = state.knowledgeSearch.trim().toLowerCase();
    return !query || `${doc.title}\n${doc.content}`.toLowerCase().includes(query);
  }

  function renderProjectDocs() {
    const requirements = projectRequirements(state.projectId);
    const requirementIds = new Set(requirements.map((req) => req.id));
    const reqFilter = state.knowledgeReq === 'all' || state.knowledgeReq === 'none' || requirementIds.has(state.knowledgeReq)
      ? state.knowledgeReq
      : 'all';
    const totalDocs = projectDocs(state.projectId).length;
    const docs = projectDocs(state.projectId).filter((doc) =>
      (state.knowledgeType === 'all' || doc.type === state.knowledgeType) &&
      (reqFilter === 'all' || (reqFilter === 'none' ? !doc.requirementId : doc.requirementId === reqFilter)) &&
      docSearchMatches(doc));
    return `<section class="card"><div class="card-body" style="padding-top:14px;">
      <div class="doc-toolbar">
        <input id="doc-search" class="input doc-search" type="search" placeholder="搜索标题或正文" value="${esc(state.knowledgeSearch)}" aria-label="搜索文档">
        <select id="doc-type-filter" class="select" data-action="doc-type-filter" aria-label="按类型筛选">
          <option value="all" ${state.knowledgeType === 'all' ? 'selected' : ''}>全部类型</option>
          ${docTypeOptions.map((type) => `<option value="${type}" ${state.knowledgeType === type ? 'selected' : ''}>${type}</option>`).join('')}
        </select>
        <select id="doc-req-filter" class="select" data-action="doc-req-filter" aria-label="按需求筛选">
          <option value="all" ${reqFilter === 'all' ? 'selected' : ''}>全部需求</option>
          <option value="none" ${reqFilter === 'none' ? 'selected' : ''}>未关联</option>
          ${requirements.map((req) => `<option value="${req.id}" ${reqFilter === req.id ? 'selected' : ''}>${esc(req.id)} · ${esc(req.title)}</option>`).join('')}
        </select>
        <button class="btn btn-outline btn-sm" type="button" data-action="rebuild-index">${icon('refresh', 13)} 重建索引</button>
      </div>
      <div class="table-wrap"><table>
        <thead><tr><th>文档</th><th>类型</th><th>关联需求</th><th>Owner</th><th>检索范围</th><th>RAG 状态</th><th>更新</th><th></th></tr></thead>
        <tbody>
          ${docs.length ? docs.map((doc) => `<tr class="row-click" data-action="open-doc-page" data-id="${doc.id}" data-scope="project" tabindex="0">
            <td><div class="cell-main"><b>${esc(doc.title)}</b><small>${esc(doc.id)}</small></div></td>
            <td>${esc(doc.type)}</td>
            <td>${docReqCell(doc)}</td>
            <td>${esc(doc.owner)}</td>
            <td>${doc.published ? '<span class="tag">平台总库</span>' : '<span class="tag">仅本项目</span>'}</td>
            <td>${pill(doc.status)}</td>
            <td class="nowrap">${esc(doc.updated)}</td>
            <td><span class="muted">→</span></td>
          </tr>`).join('') : `<tr><td colspan="8">${emptyTable(totalDocs ? '当前筛选下没有文档' : '当前项目还没有文档')}</td></tr>`}
        </tbody>
      </table></div>
    </div></section>`;
  }

  function renderGlobalDocs() {
    const publishedDocs = DOCS.filter((doc) => doc.published);
    const sources = PROJECTS.filter((project) => publishedDocs.some((doc) => doc.projectId === project.id));
    const sourceIds = new Set(sources.map((project) => project.id));
    const sourceFilter = state.knowledgeSource === 'all' || sourceIds.has(state.knowledgeSource)
      ? state.knowledgeSource
      : 'all';
    const docs = publishedDocs
      .filter((doc) => state.knowledgeType === 'all' || doc.type === state.knowledgeType)
      .filter((doc) => sourceFilter === 'all' || doc.projectId === sourceFilter)
      .filter(docSearchMatches);
    return `<section class="card"><div class="card-body" style="padding-top:14px;">
      <div class="doc-toolbar">
        <input id="doc-search" class="input doc-search" type="search" placeholder="搜索平台总库" value="${esc(state.knowledgeSearch)}" aria-label="搜索平台总库">
        <select id="doc-type-filter" class="select" data-action="doc-type-filter" aria-label="按类型筛选">
          <option value="all" ${state.knowledgeType === 'all' ? 'selected' : ''}>全部类型</option>
          ${docTypeOptions.map((type) => `<option value="${type}" ${state.knowledgeType === type ? 'selected' : ''}>${type}</option>`).join('')}
        </select>
        <select id="doc-source-filter" class="select" data-action="doc-source-filter" aria-label="按来源项目筛选">
          <option value="all" ${sourceFilter === 'all' ? 'selected' : ''}>全部项目</option>
          ${sources.map((project) => `<option value="${project.id}" ${sourceFilter === project.id ? 'selected' : ''}>${esc(project.name)}</option>`).join('')}
        </select>
      </div>
      <div class="table-wrap"><table>
        <thead><tr><th>文档</th><th>类型</th><th>来源项目</th><th>Owner</th><th>更新</th><th></th></tr></thead>
        <tbody>
          ${docs.length ? docs.map((doc) => `<tr class="row-click" data-action="open-doc-page" data-id="${doc.id}" data-scope="global" tabindex="0">
            <td><div class="cell-main"><b>${esc(doc.title)}</b><small>${esc(doc.id)}</small></div></td>
            <td>${esc(doc.type)}</td>
            <td>${esc(projectById(doc.projectId)?.name || '—')}</td>
            <td>${esc(doc.owner)}</td>
            <td class="nowrap">${esc(doc.updated)}</td>
            <td><span class="muted">→</span></td>
          </tr>`).join('') : `<tr><td colspan="6">${emptyTable(publishedDocs.length ? '当前筛选下没有公开文档' : '平台总库还没有公开文档')}</td></tr>`}
        </tbody>
      </table></div>
    </div></section>`;
  }

  /* ---------------- pages: pipelines ---------------- */
  function pipelineStatusPill(status) {
    return pill(status);
  }

  function renderPipelines() {
    const runs = projectPipelines(state.projectId);
    const tab = ['services', 'runs'].includes(state.pipelineTab) ? state.pipelineTab : 'services';
    state.pipelineTab = tab;
    const body = tab === 'services'
      ? `<div class="pipeline-overview-body">${pipelineServiceOverview()}</div>`
      : `<div class="pipeline-runs-body">${pipelineRunHistory(runs)}</div>`;
    return `<div class="pipeline-page">
      <h1 class="sr-only">流水线</h1>
      ${tabsWithActions(`<div class="tabs pipeline-overview-tabs">
        <button class="tab ${tab === 'services' ? 'active' : ''}" type="button" data-action="pipeline-tab" data-tab="services">服务流水线<span class="tab-count">${projectApplications(state.projectId).reduce((sum, app) => sum + app.serviceIds.length, 0)}</span></button>
        <button class="tab ${tab === 'runs' ? 'active' : ''}" type="button" data-action="pipeline-tab" data-tab="runs">运行记录<span class="tab-count">${runs.length}</span></button>
      </div>`, `<span class="agent-watch-badge">${icon('bot', 13)} Agent 监视中</span><button class="btn btn-primary" type="button" data-action="run-pipeline">${icon('play', 14)} 触发 MR 流水线</button>`)}
      ${body}
    </div>`;
  }

  function pipelineServiceOverview() {
    const applications = projectApplications(state.projectId);
    if (!applications.length) return '<div class="empty"><h2>当前项目还没有服务</h2><p>创建服务并绑定代码仓后即可使用流水线。</p></div>';
    const totalPages = Math.max(1, applications.length);
    const currentPage = Math.min(Math.max(1, state.pipelineServicePage || 1), totalPages);
    state.pipelineServicePage = currentPage;
    const application = applications[currentPage - 1];
    return `<section class="pipeline-app-group" data-id="${application.id}">
      <div class="pipeline-app-head"><div><div class="pipeline-app-title">${icon('grid', 15)} ${esc(application.name)}<span class="tag">逻辑应用</span></div><p>${esc(application.description)} · ${application.serviceIds.length} 个独立服务</p></div><span class="pipeline-app-note">应用不持有统一版本</span></div>
      <div class="pipeline-service-grid">${application.serviceIds.map((serviceId) => pipelineServiceCard(serviceId)).join('')}</div>
    </section>${testPager(currentPage, totalPages, 'pipeline-service-page')}`;
  }

  function pipelineServiceCard(serviceId) {
    const service = serviceById(serviceId);
    const meta = serviceMeta(serviceId);
    if (!service || !meta) return '';
    return `<article class="pipeline-service-card" data-id="${serviceId}">
      <div class="pipeline-service-head"><div class="pipeline-service-icon">${icon('cube', 17)}</div><div><h3>${esc(service.name)}</h3><p>${esc(meta.stack)} · Owner ${esc(meta.owner)}</p></div>${meta.changedSinceProd ? '<span class="tag tag-info">有变更</span>' : '<span class="tag">版本稳定</span>'}</div>
      <div class="pipeline-service-repo">${icon('git', 11)} ${esc(meta.repository)}</div>
      <div class="pipeline-service-envs"><span>test <b>${esc(service.envs.test?.version || '未部署')}</b></span><span>prod <b>${esc(service.envs.prod?.version || '未部署')}</b></span></div>
      <div class="pipeline-mini-grid">${['mr', 'test', 'prod'].map((type) => {
        const run = latestServiceRun(serviceId, type);
        return `<button class="pipeline-mini" type="button" data-action="open-service-pipeline" data-id="${serviceId}" data-type="${type}"><span class="pipeline-mini-label">${PIPELINE_TYPE_LABEL[type]}<small>${run ? esc(run.id) : '尚未触发'}</small></span>${run ? pipelineStatusPill(run.status) : '<span class="pill neutral no-dot">暂无运行</span>'}</button>`;
      }).join('')}</div>
      <div class="pipeline-service-foot"><span>${meta.changedSinceProd ? (meta.testVerifiedDigest ? 'test 已验证 · 可进入发布评估' : '有代码变更 · 等待 test 验证') : '无需发布 · 无代码变更'}</span><button class="card-link" type="button" data-action="open-service-pipeline" data-id="${serviceId}" data-type="mr">查看流水线 →</button></div>
    </article>`;
  }

  function pipelineRunHistory(runs) {
    const filtered = runs.filter((run) => (state.pipelineTypeFilter === 'all' || run.type === state.pipelineTypeFilter) && (state.pipelineRunFilter === 'all' || run.status === state.pipelineRunFilter));
    const statuses = [...new Set(runs.map((run) => run.status))];
    const pageSize = 8;
    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
    const currentPage = Math.min(Math.max(1, state.pipelineRunPage || 1), totalPages);
    state.pipelineRunPage = currentPage;
    const pageRuns = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);
    return `<section class="card"><div class="card-body">
      <div class="pipeline-run-filters"><select class="select" data-action="pipeline-type-filter" aria-label="流水线类型"><option value="all">全部类型</option>${Object.entries(PIPELINE_TYPE_LABEL).map(([value, label]) => `<option value="${value}" ${state.pipelineTypeFilter === value ? 'selected' : ''}>${label}</option>`).join('')}</select><div class="chips">${['all', ...statuses].map((status) => `<button class="chip ${state.pipelineRunFilter === status ? 'active' : ''}" type="button" data-action="pipeline-run-filter" data-filter="${status}">${status === 'all' ? '全部状态' : esc(status)}</button>`).join('')}</div></div>
      <div class="table-wrap"><table class="pipeline-run-table"><thead><tr><th>运行</th><th>服务</th><th>类型</th><th>分支 / Commit</th><th>状态</th><th>触发</th><th>时间</th><th></th></tr></thead><tbody>
        ${pageRuns.length ? pageRuns.map((run) => `<tr class="row-click" data-action="open-pipeline-run" data-id="${run.id}" tabindex="0"><td><b class="cell-id">${esc(run.id)}</b></td><td><span class="tag">${esc(run.serviceId)}</span></td><td>${esc(PIPELINE_TYPE_LABEL[run.type])}</td><td><div class="cell-main"><b>${esc(run.branch)}</b><small>${esc(run.commit)}</small></div></td><td>${pipelineStatusPill(run.status)}</td><td>${esc(run.triggerType)} · ${esc(run.triggeredBy)}</td><td>${esc(run.time)}</td><td>→</td></tr>`).join('') : `<tr><td colspan="8">${emptyTable('当前筛选下没有流水线运行')}</td></tr>`}
      </tbody></table></div>
      ${testPager(currentPage, totalPages, 'pipeline-run-page')}
    </div></section>`;
  }

  function renderServicePipelines(serviceId) {
    const service = serviceById(serviceId);
    const meta = serviceMeta(serviceId);
    const application = serviceApplication(serviceId);
    if (!service || !meta || !application) return renderPipelineNotFound('服务不存在或已释放');
    const type = ['mr', 'test', 'prod'].includes(state.servicePipelineTab) ? state.servicePipelineTab : 'mr';
    state.servicePipelineTab = type;
    const runs = serviceRuns(serviceId, type);
    return `<div class="service-pipeline-page">
      <button class="task-back" type="button" data-action="back-pipeline-list">← 返回服务流水线</button>
      ${detailHead(service.name, `${esc(application.name)} · ${esc(meta.repository)} · ${esc(meta.stack)}`, `<button class="btn btn-outline" type="button" data-action="new-mr-run" data-id="${serviceId}">${icon('play', 14)} 触发 MR</button><button class="btn btn-primary" type="button" data-action="new-prod-run" data-id="${serviceId}">${icon('rocket', 14)} 发起 Prod 流水线</button>`)}
      <div class="service-version-strip"><div><span>test 环境</span><b>${esc(service.envs.test?.version || '未部署')}</b><small>${esc(service.envs.test?.digest || '—')}</small></div><div><span>prod 环境</span><b>${esc(service.envs.prod?.version || '未部署')}</b><small>${esc(service.envs.prod?.digest || '—')}</small></div><div><span>发布评估</span><b>${meta.changedSinceProd ? (meta.candidateVersion || '待构建') : '无需发布'}</b><small>${meta.changedSinceProd ? (meta.testVerifiedDigest ? `已验证 ${meta.testVerifiedDigest}` : '尚无有效 test 验证') : '自上次 prod 后无代码变更'}</small></div></div>
      <div class="tabs service-pipeline-tabs">${Object.entries(PIPELINE_TYPE_LABEL).map(([value, label]) => `<button class="tab ${type === value ? 'active' : ''}" type="button" data-action="service-pipeline-tab" data-tab="${value}">${label}<span class="tab-count">${serviceRuns(serviceId, value).length}</span></button>`).join('')}</div>
      ${pipelineTemplateCard(serviceId, type)}
      <section class="card pipeline-service-runs"><div class="card-head"><div><div class="card-title">运行记录</div><div class="card-sub">保留每次运行的阶段、制品与 Agent 修复记录</div></div></div><div class="card-body"><div class="table-wrap"><table class="pipeline-run-table"><thead><tr><th>运行</th><th>Commit</th><th>状态</th><th>触发</th><th>时间</th><th>关联</th><th></th></tr></thead><tbody>
        ${runs.length ? runs.map((run) => `<tr class="row-click" data-action="open-pipeline-run" data-id="${run.id}" tabindex="0"><td><b class="cell-id">${esc(run.id)}</b></td><td><span class="release-digest">${esc(run.commit)}</span></td><td>${pipelineStatusPill(run.status)}</td><td>${esc(run.triggerType)} · ${esc(run.triggeredBy)}</td><td>${esc(run.time)}</td><td>${esc(run.mrId || run.releaseId || run.agentTaskId || '—')}</td><td>→</td></tr>`).join('') : `<tr><td colspan="7">${emptyTable('该服务还没有此类流水线运行')}</td></tr>`}
      </tbody></table></div></div></section>
    </div>`;
  }

  function pipelineTemplateCard(serviceId, type) {
    const rules = {
      mr: 'MR 创建 / 更新自动触发 · 代码检查与测试 · 人工合入集成分支',
      test: '合入集成分支后自动构建镜像 · Maintainer / Owner 手动部署 test · 验证失败自动回滚',
      prod: '发布窗口 + 有效 test 验证 + 生产审批人 · 滚动更新 · 失败自动回滚'
    };
    return `<section class="pipeline-template-card" data-type="${type}"><div class="pipeline-template-head"><div><b>${PIPELINE_TYPE_LABEL[type]}模板</b><p>${rules[type]}</p></div><span class="tag">${type === 'mr' ? '不构建镜像' : type === 'test' ? '部署需手动确认' : '服务独立审批'}</span></div><div class="pipeline-template-stages">${PIPELINE_STAGE_NAMES[type].map((name, index) => `<span class="pipeline-stage-chip"><i>${index + 1}</i>${esc(name)}</span>`).join('<span class="pipeline-stage-arrow">→</span>')}</div></section>`;
  }

  function renderPipelineNotFound(message = '流水线运行不存在') {
    return `<div class="empty"><div class="empty-icon">${icon('pipe', 28)}</div><h2>${esc(message)}</h2><p>请返回服务流水线查看可用记录。</p><button class="btn btn-primary" type="button" data-action="back-pipeline-list">返回流水线</button></div>`;
  }

  function pipelineStageLog(run, stage, index) {
    const head = `[${run.time}] ${run.id} · ${stage.name}`;
    if (stage.status === '等待中') return `${head}\n阶段尚未执行，等待前置阶段与门禁通过。`;
    if (stage.status === '已跳过') return `${head}\n阶段已跳过：${run.failureSummary || '前置条件未满足。'}`;
    if (stage.status === '已取消') return `${head}\n阶段已取消。`;
    const common = [`${head} · ${stage.status}`, `[${run.time}] checkout ${run.commit} · ${run.branch}`];
    const lines = {
      mr: {
        '准备': ['[变更检测] 目标分支 main（集成分支）', '[变更检测] 服务路径与构建画像校验通过'],
        '代码检查': ['[lint] 0 error, 0 warning', '[typecheck] 通过'],
        '构建与测试': ['[build] 编译通过', '[unit] 126 passed', '[integration] 24 passed', '[coverage] 76% · 阈值 70%'],
        '安全扫描': ['[SAST] Critical 0 / High 0', '[deps] Critical 0', '[secret] 未发现密钥'],
        '报告': ['[report] MR 检查结果已回写，等待人工审核合入集成分支']
      },
      test: {
        '准备': ['[candidate] 生成候选版本与变更范围', '[artifact] 复用 MR 检查结果'],
        '构建镜像': ['[build] 镜像构建完成', '[tag] 使用 commit 与候选版本标记'],
        '镜像扫描': ['[scan] 镜像漏洞扫描通过', '[policy] 无 Critical 漏洞'],
        '推送 Harbor': [`[push] harbor/${run.serviceId}:${run.commit}`, `[digest] ${run.artifactDigest || '待生成'}`],
        '等待部署': ['[gate] 等待 Maintainer 或 Owner 手动确认部署 test'],
        '迁移': ['[migrate] 执行 database/schema 迁移', '[lock] advisory lock 获取成功'],
        '部署 test': ['[helm] 滚动更新 test namespace', '[readiness] 新 Pod 就绪'],
        '验证': ['[smoke] 通过', '[e2e] 通过', '[health] /healthz 正常'],
        '登记': ['[verification] test 验证结果已登记，绑定当前 digest']
      },
      prod: {
        '预检': ['[window] 发布排期窗口有效', '[test] test 验证有效', '[harbor] 目标 digest 可拉取', '[candidate] 服务在发布候选清单'],
        '等待审批': [`[role] 需要生产审批人角色`, `[initiator] ${run.approval?.initiator || run.triggeredBy}`],
        '迁移': ['[migrate] pre-sync 迁移 Job 执行', '[lock] advisory lock 获取成功'],
        '部署 prod': ['[helm] 滚动更新 prod namespace', '[strategy] maxSurge 25% / maxUnavailable 0'],
        '验证': ['[readiness] 通过', '[smoke] 通过', '[health] /healthz 正常'],
        '观察窗口': ['[observe] 观察错误率、延迟与重启次数', '[window] 10 分钟'],
        '完成': ['[release] prod 版本与 digest 已更新']
      }
    };
    common.push(...(lines[run.type]?.[stage.name] || [`[${stage.name}] 执行完成`]));
    if (stage.status === '失败') common.push(`[error] ${run.failureSummary || '阶段执行失败'}`);
    else common.push(`[${stage.name}] ${stage.status} · ${stage.duration}`);
    return common.join('\n');
  }

  function pipelineStepState(stage) {
    if (stage.status === '成功') return 'success';
    if (stage.status === '失败') return 'failed';
    if (stage.status === '运行中') return 'running';
    if (stage.status === '已跳过' || stage.status === '已取消') return 'muted';
    return 'pending';
  }

  function pipelineStepStatus(stage) {
    if (stage.status === '等待中') return '待运行';
    return stage.status;
  }

  function formatStageDuration(stage) {
    if (stage.status === '等待中') return '—';
    if (stage.status === '已跳过' || stage.status === '已取消') return '未执行';
    if (!stage.duration || stage.duration === '—') return stage.status === '运行中' ? '0分00秒' : '—';
    const match = String(stage.duration).match(/(?:(\d+)m)?\s*(\d+)s/);
    if (match) {
      const minutes = Number(match[1] || 0);
      const seconds = Number(match[2] || 0);
      return `${minutes}分${String(seconds).padStart(2, '0')}秒`;
    }
    return stage.duration;
  }

  function pipelineStepper(run) {
    return `<div class="pipeline-stepper" role="list" aria-label="流水线阶段">${run.stages.map((stage, index) => {
      const state = pipelineStepState(stage);
      const status = pipelineStepStatus(stage);
      const duration = formatStageDuration(stage);
      const nodeIcon = stage.status === '成功' ? icon('check', 13) : stage.status === '失败' ? icon('alert', 13) : stage.status === '运行中' ? icon('refresh', 13) : String(index + 1);
      return `<div class="pipeline-step ${state}" role="listitem">
        <button class="pipeline-step-button" type="button" data-action="open-stage-log" data-run="${run.id}" data-index="${index}" aria-label="${esc(stage.name)}，${esc(status)}，${esc(duration)}，查看运行日志">
          <span class="pipeline-step-node">${nodeIcon}</span>
          <span class="pipeline-step-name">${esc(stage.name)}</span>
          <span class="pipeline-step-status">${esc(status)}</span>
          <span class="pipeline-step-duration">${esc(duration)}</span>
        </button>
      </div>`;
    }).join('')}</div>`;
  }

  function openStageLogPanel(runId, index) {
    const run = pipelineRunById(runId);
    const stage = run?.stages[index];
    if (!run || !stage) return;
    openPanel({
      title: `${esc(stage.name)} · ${pipelineStepStatus(stage)}`,
      sub: `${run.id} · ${run.serviceId} · ${formatStageDuration(stage)}`,
      body: `<div class="pipeline-stage-log-meta">${pipelineStatusPill(run.status)}<span class="tag">${esc(PIPELINE_TYPE_LABEL[run.type])}</span><span class="tag">第 ${index + 1} 个节点</span><span class="tag">${esc(formatStageDuration(stage))}</span></div><pre class="log-block pipeline-stage-log-modal">${esc(pipelineStageLog(run, stage, index))}</pre>`,
      footer: `<button class="btn btn-primary" type="button" data-action="close-overlay">关闭</button>`,
      variant: 'modal',
      wide: true
    });
  }

  function renderPipelineRunDetail(runId) {
    const run = pipelineRunById(runId);
    if (!run) return renderPipelineNotFound();
    const service = serviceById(run.serviceId);
    const meta = serviceMeta(run.serviceId);
    const application = serviceApplication(run.serviceId);
    if (!service || !meta || !application) return renderPipelineNotFound();
    const task = run.agentTaskId ? taskById(run.agentTaskId) : null;
    const release = run.releaseId ? releaseById(run.releaseId) : null;
    const linkedMr = run.mrId ? MRS.find((mr) => mr.id === run.mrId) : null;
    const actions = [];
    if (run.type === 'mr' && (run.status === '运行中' || (run.status === '失败' && run.agentTaskId))) actions.push(`<button class="btn btn-outline" type="button" data-action="simulate-pipeline-failure" data-id="${run.id}">${icon('alert', 13)} ${run.status === '失败' ? '再次触发相同失败（演示）' : '模拟阶段失败（演示）'}</button>`);
    if (run.type === 'test' && run.status === '等待部署') actions.push(`<button class="btn btn-primary" type="button" data-action="deploy-test-run" data-id="${run.id}">${icon('rocket', 14)} 部署测试环境</button>`);
    if (run.type === 'test' && run.status === '成功') actions.push(`<button class="btn btn-primary" type="button" data-action="new-prod-run" data-id="${run.serviceId}">发起 Prod 流水线</button>`);
    if (run.type === 'prod' && run.status === '等待审批') actions.push(`<button class="btn btn-primary" type="button" data-action="approve-prod-run" data-id="${run.id}">${icon('check', 14)} 生产审批</button>`);
    if (run.type === 'prod' && run.status === '已批准') actions.push(`<button class="btn btn-primary" type="button" data-action="deploy-prod-run" data-id="${run.id}">${icon('rocket', 14)} 开始滚动发布</button>`);
    if (run.type === 'prod' && run.status === '成功') actions.push(`<button class="btn btn-danger" type="button" data-action="rollback-pipeline" data-id="${run.id}">${icon('rotate', 14)} 回滚上一 digest</button>`);
    if (['失败', '已回滚', '已取消'].includes(run.status)) actions.push(`<button class="btn btn-outline" type="button" data-action="rerun-pipeline" data-id="${run.id}">${icon('rotate', 14)} 重跑</button>`);
    const digestLabel = run.type === 'mr' ? 'MR 检查' : '镜像 digest';
    const digestValue = run.type === 'mr' ? (run.status === '成功' ? '检查通过' : run.status === '失败' ? '检查未通过' : '检查中') : (run.artifactDigest || '尚未产出');

    const main = `${run.failureSummary ? `<div class="pipeline-failure-banner detail-alert">${icon('alert', 17)}<div><b>失败摘要</b><p>${esc(run.failureSummary)}</p></div></div>` : ''}
      <section class="card detail-card"><div class="card-head"><div><div class="card-title">阶段时间线</div><div class="card-sub">每个节点独立记录状态与耗时，点击节点查看运行日志</div></div><span class="agent-watch-badge">${icon('bot', 12)} Agent 观察中</span></div><div class="card-body">${pipelineStepper(run)}</div></section>
      <section class="card detail-card"><div class="card-head"><div><div class="card-title">事件与审计轨迹</div><div class="card-sub">运行、部署、审批和 Agent 触发按时间记录</div></div></div><div class="card-body"><div class="pipeline-event-list">${run.events.map((event) => `<div class="pipeline-event-row"><time>${esc(event.time)}</time><span class="tag">${esc(event.type)}</span><p>${esc(event.text)}</p></div>`).join('')}</div></div></section>`;

    const rail = `<section class="card detail-card"><div class="card-head"><div class="card-title">制品与追溯</div></div><div class="card-body"><div class="pipeline-meta-list">
        <div><span>服务 / 应用</span><b>${esc(service.name)} / ${esc(application.name)}</b></div>
        <div><span>代码仓</span><b>${esc(meta.repository)}</b></div>
        <div><span>Commit</span><b class="mono">${esc(run.commit)}</b></div>
        <div><span>${run.type === 'mr' ? '构建策略' : '镜像 digest'}</span><b class="${run.type === 'mr' ? '' : 'mono'}">${run.type === 'mr' ? 'MR 不构建镜像' : esc(run.artifactDigest || '—')}</b></div>
        <div><span>目标环境</span><b>${run.type === 'mr' ? '无（仅检查）' : run.type === 'test' ? 'test' : 'prod'}</b></div>
        ${linkedMr ? `<div><span>关联 MR</span><button class="card-link" type="button" data-action="open-pipeline-mr" data-repo="${linkedMr.repoId}" data-id="${linkedMr.id}">${esc(linkedMr.id)} · ${esc(linkedMr.title)} →</button></div>` : ''}
        ${release ? `<div><span>发布排期</span><button class="card-link" type="button" data-action="open-release" data-id="${release.id}">${esc(release.id)} · ${esc(release.name)} →</button></div><div><span>关联需求</span><b>${esc((release.requirementIds || []).join(' · ') || '—')}</b></div>` : ''}
      </div></div></section>
      ${pipelineTypeDetailCard(run)}
      ${run.approval ? `<section class="card detail-card pipeline-approval-card"><div class="card-head"><div><div class="card-title">生产审批</div><div class="card-sub">审批绑定服务、digest 与发布排期</div></div>${pipelineStatusPill(run.approval.status)}</div><div class="card-body"><div class="pipeline-meta-list"><div><span>所需角色</span><b>${esc(run.approval.requiredRole)}</b></div><div><span>发起人</span><b>${esc(run.approval.initiator)}</b></div><div><span>审批人</span><b>${esc(run.approval.approver || '待审批')}</b></div><div><span>有效期至</span><b>${esc(run.approval.expiresAt)}</b></div></div><p class="pipeline-side-note">项目创建人默认拥有生产审批人角色；发起人具备该角色时可自审。digest 或发布范围变化后需重新审批。</p></div></section>` : ''}
      <section class="card detail-card pipeline-agent-card"><div class="card-head"><div><div class="card-title">Agent 流水线监视</div><div class="card-sub">失败阶段自动触发排查与修复</div></div>${icon('bot', 17)}</div><div class="card-body">${task ? `<div class="pipeline-agent-task"><div class="flex">${pill(task.status)}<span class="tag">${esc(task.type)}</span></div><b>${esc(task.title)}</b><p><strong>根因 / 进展：</strong>${esc(task.summary)}</p><small>${esc(run.id)} · ${esc(run.stages.find((stage) => stage.status === '失败')?.name || task.stageName || '失败阶段')} · 第 ${task.attempt || 1} 次尝试 · 单次 15 分钟 · 不限 token</small><button class="btn btn-outline btn-sm" type="button" data-action="open-task-page" data-id="${task.id}">查看 Agent 修复任务 →</button></div>` : `<div class="pipeline-agent-idle"><b>${run.failureSummary ? '未创建修复任务' : '正在监听全部阶段'}</b><p>${run.failureSummary ? esc(run.failureSummary) : '发生失败或超时后自动创建「流水线修复」任务；同一失败特征不会重复创建。'}</p><small>单次 15 分钟 · 不限 token · 同一失败最多 2 次 · Agent 无 prod 凭据。</small></div>`}</div></section>`;

    return `<div class="pipeline-run-detail detail-page" data-id="${run.id}" data-type="${run.type}">
      <button class="task-back" type="button" data-action="back-service-pipeline" data-id="${run.serviceId}" data-type="${run.type}">← 返回 ${esc(run.serviceId)} · ${PIPELINE_TYPE_LABEL[run.type]}</button>
      ${detailHead(`${PIPELINE_TYPE_LABEL[run.type]} · ${run.id}`, `${esc(application.name)} / ${esc(service.name)} · ${esc(run.branch)} · ${esc(run.commit)}`, actions.join(''))}
      ${detailSummary([
        { label: '运行状态', value: pipelineStatusPill(run.status), meta: `${esc(run.duration)} · ${esc(run.time)}` },
        { label: '触发方式', value: esc(run.triggerType), meta: esc(run.triggeredBy) },
        { label: '服务负责人', value: esc(meta.owner), meta: esc(meta.repository) },
        { label: digestLabel, value: `<b class="mono">${esc(digestValue)}</b>`, meta: run.type === 'mr' ? 'MR 不构建镜像，合入后由 Test 流水线构建' : '同一 digest 从 test 晋升 prod' }
      ])}
      ${detailWorkspace(main, rail)}
    </div>`;
  }

  function pipelineTypeDetailCard(run) {
    if (run.type === 'mr') {
      return `<section class="card"><div class="card-head"><div class="card-title">MR 检查与合并门禁</div></div><div class="card-body"><div class="pipeline-meta-list"><div><span>关联 MR</span><b>${esc(run.mrId || '—')}</b></div><div><span>目标分支</span><b>集成分支 main</b></div><div><span>质量门禁</span><b>代码检查 · 构建与测试 · 安全扫描 · 覆盖率阈值 70%</b></div><div><span>部署</span><b>无，MR 不构建镜像、不部署</b></div><div><span>合并方式</span><b>检查通过后人工审核合入集成分支</b></div></div><p class="pipeline-side-note">MR 通过后由人审核合入集成分支，随后自动触发 Test 流水线；Agent 不能自行合并。</p></div></section>`;
    }
    if (run.type === 'test') {
      const verification = run.testVerification;
      return `<section class="card"><div class="card-head"><div class="card-title">Test 候选与验证</div></div><div class="card-body"><div class="pipeline-meta-list"><div><span>候选版本</span><b>${esc(run.candidateVersion || '待生成')}</b></div><div><span>镜像仓库</span><b>Harbor · ${esc(run.artifactDigest || '待推送')}</b></div><div><span>部署方式</span><b>Maintainer / Owner 手动确认</b></div><div><span>验证状态</span><b>${verification ? esc(verification.status) : run.status === '等待部署' ? '等待部署后验证' : '未形成有效验证'}</b></div>${verification ? `<div><span>冒烟 / E2E</span><b>${esc(verification.smoke)} / ${esc(verification.e2e)}</b></div><div><span>验证有效期</span><b>${esc(verification.expiresAt)}</b></div>` : ''}</div><p class="pipeline-side-note">同一 digest 进入 test 与 prod；test 部署或验证失败自动回滚，不形成发布资格。</p></div></section>`;
    }
    return `<section class="card"><div class="card-head"><div class="card-title">滚动发布参数</div></div><div class="card-body"><div class="pipeline-meta-list"><div><span>目标版本</span><b>${esc(run.candidateVersion || '—')}</b></div><div><span>上一 prod digest</span><b class="mono">${esc(run.previousDigest || '—')}</b></div><div><span>部署策略</span><b>滚动更新 · maxSurge 25% · maxUnavailable 0</b></div><div><span>发布前</span><b>数据库迁移 · 单实例 advisory lock</b></div><div><span>观察窗口</span><b>10 分钟 · 错误率 / 延迟 / 重启</b></div></div><p class="pipeline-side-note">readiness、冒烟或观察窗口失败自动回滚上一 prod digest；数据库只做向前兼容迁移。</p></div></section>`;
  }

  /* ---------------- pages: runtime ---------------- */
  function renderRuntime() {
    const apps = projectApps(state.projectId);
    const visible = apps.filter((app) => !!app.envs[state.env]);
    const healthy = visible.filter((app) => app.envs[state.env].status === '健康').length;
    const podCount = visible.reduce((sum, app) => sum + parseInt(app.envs[state.env].pods.split('/')[0], 10), 0);
    return `
      ${listToolbar(`<div class="segmented">
          <button class="${state.env === 'test' ? 'active' : ''}" type="button" data-action="env-switch" data-env="test">test</button>
          <button class="${state.env === 'prod' ? 'active' : ''}" type="button" data-action="env-switch" data-env="prod">prod</button>
        </div>`, `<button class="btn btn-outline" type="button" data-action="toast" data-msg="已刷新应用状态（演示）">${icon('refresh', 14)} 刷新</button>`)}
      <div class="kpi-grid">
        ${kpi('应用数', String(visible.length), `${state.env} 环境`, { icon: 'cube', hero: true })}
        ${kpi('健康应用', `${healthy}/${visible.length}`, healthy === visible.length ? '全部健康' : '存在降级', { icon: 'check' })}
        ${kpi('运行 Pod', String(podCount), '按应用统计', { icon: 'server' })}
        ${kpi('今日部署', '3', '最近一次 10:14', { icon: 'rocket' })}
      </div>
      ${visible.length ? `<div class="grid grid-2">${visible.map((app) => appCard(app, app.envs[state.env])).join('')}</div>` : `<div class="empty"><div class="empty-icon">${icon('server', 30)}</div><h2>${state.env === 'prod' ? '当前项目还没有 prod 应用' : '当前项目还没有 test 应用'}</h2><p>切换到 ${state.env === 'prod' ? 'test' : 'prod'} 查看其他环境，或先创建应用。</p><button class="btn btn-primary" type="button" data-action="env-switch" data-env="${state.env === 'prod' ? 'test' : 'prod'}">切换到 ${state.env === 'prod' ? 'test' : 'prod'}</button></div>`}
    `;
  }

  function appCard(app, env) {
    const healthy = env.status === '健康';
    return `<section class="card">
      <div class="card-body" style="padding:16px;">
        <div class="flex" style="align-items:flex-start;">
          <div class="icon-tile">${icon('server', 17)}</div>
          <div style="min-width:0;"><div class="card-title">${esc(app.name)}</div><div class="card-sub">${esc(env.namespace)} · ${esc(env.version)}</div></div>
          <span style="margin-left:auto;">${pill(env.status)}</span>
        </div>
        <div class="divider"></div>
        <div class="meta-grid">
          <div class="meta-item"><div class="meta-label">域名</div><div class="meta-value" style="font-size:10.5px;">${esc(env.url.replace('https://', ''))}</div></div>
          <div class="meta-item"><div class="meta-label">最近部署</div><div class="meta-value">${esc(env.lastDeploy)}</div></div>
        </div>
        <div style="margin-top:12px;display:grid;grid-template-columns:1fr 1fr;gap:10px;">
          <div><div class="usage-head"><span>CPU</span><b>${env.cpu}%</b></div><div class="usage-bar"><span style="width:${env.cpu}%"></span></div></div>
          <div><div class="usage-head"><span>内存</span><b>${env.mem}%</b></div><div class="usage-bar ${env.mem > 70 ? 'warn' : ''}"><span style="width:${env.mem}%"></span></div></div>
        </div>
        <div class="flex" style="margin-top:12px;color:var(--faint);font-size:10.5px;">
          <span>${icon('cube', 12)} Pods ${esc(env.pods)}</span>
          <span>${icon('clock', 12)} ${healthy ? '运行正常' : '需要关注'}</span>
          <span style="margin-left:auto;"><span class="dot ${healthy ? 'success' : 'warning'}"></span></span>
        </div>
        <div class="btn-row" style="margin-top:12px;">
          <button class="btn btn-outline btn-sm" type="button" data-action="open-app" data-id="${app.id}">详情</button>
          <button class="btn btn-ghost btn-sm" type="button" data-action="open-url" data-id="${app.id}">打开地址 ${icon('external', 12)}</button>
        </div>
      </div>
    </section>`;
  }

  /* ---------------- pages: observability ---------------- */
  function obsTabs() {
    return `<div class="tabs">
      <button class="tab ${state.obsTab === 'overview' ? 'active' : ''}" type="button" data-action="obs-tab" data-tab="overview">平台大盘</button>
      <button class="tab ${state.obsTab === 'traces' ? 'active' : ''}" type="button" data-action="obs-tab" data-tab="traces">Agent 执行记录<span class="tab-count">${TASKS.length}</span></button>
    </div>`;
  }

  function renderTraceList() {
    const all = TASKS.slice();
    const query = state.traceSearch.trim().toLowerCase();
    const rows = all.filter((task) => {
      if (state.traceProject !== 'all' && task.projectId !== state.traceProject) return false;
      if (state.traceAgent !== 'all' && taskType(task) !== state.traceAgent) return false;
      if (state.traceStatus !== 'all' && task.status !== state.traceStatus) return false;
      if (query && !`${task.id} ${task.title} ${task.owner || ''}`.toLowerCase().includes(query)) return false;
      return true;
    }).sort((a, b) => String(b.updated || '').localeCompare(String(a.updated || '')));
    const pageSize = 8;
    const totalPages = Math.max(1, Math.ceil(rows.length / pageSize));
    const currentPage = Math.min(Math.max(1, state.tracePage || 1), totalPages);
    state.tracePage = currentPage;
    const pageRows = rows.slice((currentPage - 1) * pageSize, currentPage * pageSize);
    const running = all.filter((task) => task.status === '运行中').length;
    const failed = all.filter((task) => task.status === '失败').length;
    const waiting = all.filter((task) => ['待审批', '待确认'].includes(task.status)).length;
    const totalCost = all.reduce((sum, task) => sum + traceCost(traceTokens(task.tokens)), 0);
    const agentOptions = ['all', ...new Set(all.map((task) => taskType(task)))];
    const statusOptions = ['all', '运行中', '待审批', '待确认', '排队中', '成功', '失败'];
    return `
      ${summaryStrip([
        { label: '运行中', value: String(running), meta: '全部项目' },
        { label: '失败', value: String(failed), meta: '需要处理' },
        { label: '待人工', value: String(waiting), meta: '审批 / 确认' },
        { label: '累计成本', value: traceMoney(totalCost), meta: 'LLM token 费用' }
      ])}
      <section class="card">
        <div class="card-body" style="padding-bottom:12px;">
          <div class="trace-list-filters">
            <input id="trace-search" class="input" style="max-width:280px;" value="${esc(state.traceSearch)}" placeholder="搜索任务编号、标题或负责人..." data-action="trace-search" aria-label="搜索执行记录">
            <select class="select" style="width:auto;min-width:140px;" data-action="trace-project" aria-label="项目筛选">
              ${[{ id: 'all', name: '全部项目' }, ...PROJECTS.map((project) => ({ id: project.id, name: project.name }))].map((project) => `<option value="${project.id}" ${state.traceProject === project.id ? 'selected' : ''}>${esc(project.name)}</option>`).join('')}
            </select>
            <select class="select" style="width:auto;min-width:140px;" data-action="trace-agent" aria-label="Agent 筛选">
              ${agentOptions.map((agent) => `<option value="${esc(agent)}" ${state.traceAgent === agent ? 'selected' : ''}>${agent === 'all' ? '全部 Agent' : esc(agent)}</option>`).join('')}
            </select>
            <select class="select" style="width:auto;min-width:130px;" data-action="trace-status" aria-label="状态筛选">
              ${statusOptions.map((status) => `<option value="${esc(status)}" ${state.traceStatus === status ? 'selected' : ''}>${status === 'all' ? '全部状态' : esc(status)}</option>`).join('')}
            </select>
            <span class="trace-list-count">${rows.length} 条执行记录</span>
          </div>
          <div class="table-wrap"><table>
            <thead><tr><th>任务</th><th>项目</th><th>Agent</th><th>状态</th><th>当前步骤</th><th>耗时</th><th>Token / 成本</th><th>失败分类</th><th>更新</th><th></th></tr></thead>
            <tbody>
              ${pageRows.length ? pageRows.map((task) => {
                const trace = buildTaskTrace(task);
                return `<tr class="row-click" data-action="open-trace" data-id="${task.id}" tabindex="0">
                  <td><div class="cap-name"><b>${esc(task.title)}</b><small>${esc(task.id)} · ${esc(task.owner || '未分配')}</small></div></td>
                  <td>${esc(projectById(task.projectId)?.name || '—')}</td>
                  <td><span class="tag">${esc(taskType(task))}</span></td>
                  <td>${pill(task.status)}</td>
                  <td><span class="trace-current-step">${esc(trace.currentStep)}</span></td>
                  <td class="nowrap">${esc(task.duration)}</td>
                  <td><span class="trace-cost-cell"><b>${traceMoney(trace.cost)}</b><small>${traceTokenText(trace.tokens)} tokens</small></span></td>
                  <td>${trace.failure ? `<span class="pill danger">${esc(trace.failure.category)}</span>` : '<span class="muted">—</span>'}</td>
                  <td class="nowrap">${esc(task.updated)}</td>
                  <td><span class="card-link">执行记录 →</span></td>
                </tr>`;
              }).join('') : `<tr><td colspan="10">${emptyTable('没有匹配的执行记录')}</td></tr>`}
            </tbody>
          </table></div>
          ${testPager(currentPage, totalPages, 'trace-page')}
        </div>
      </section>`;
  }

  function renderObservability() {
    const tracesRoute = state.route === '#/observability/traces';
    state.obsTab = tracesRoute ? 'traces' : 'overview';
    const metrics = METRICS[state.timeRange] || METRICS['7d'];
    const alerts = ALERTS.filter((alert) => state.obsProject === 'all' || alert.projectId === state.obsProject);
    const tabs = obsTabs();
    if (state.obsTab === 'traces') {
      return `<div class="observability-page"><h1 class="sr-only">可观测</h1>${tabs}<div class="trace-list-body">${renderTraceList()}</div></div>`;
    }
    return `<div class="observability-page">
      <h1 class="sr-only">可观测</h1>
      ${tabs}
      ${listToolbar(`<div class="segmented">${[{ id: '1h', label: '近 1 小时' }, { id: '24h', label: '24 小时' }, { id: '7d', label: '7 天' }].map((item) => `<button class="${state.timeRange === item.id ? 'active' : ''}" type="button" data-action="time-range" data-range="${item.id}">${item.label}</button>`).join('')}</div>`, `<select class="select" style="width:auto;min-width:140px;" data-action="obs-project" aria-label="项目筛选">
          <option value="all" ${state.obsProject === 'all' ? 'selected' : ''}>全部项目</option>
          ${PROJECTS.map((project) => `<option value="${project.id}" ${state.obsProject === project.id ? 'selected' : ''}>${esc(project.name)}</option>`).join('')}
        </select>`)}
      ${summaryStrip([
        { label: '平台可用性', value: '99.96%', meta: '<span class="kpi-delta up">SLO 99.5%</span> 本月' },
        { label: 'API p95', value: '218ms', meta: '<span class="kpi-delta up">↓ 12ms</span> 较昨日' },
        { label: 'Agent 成功率', value: '96.2%', meta: '<span class="kpi-delta up">↑ 1.4%</span> 近 7 天' },
        { label: '本周发布', value: '5', meta: '4 成功 · 1 部分失败' }
      ])}
      <div class="tabs obs-subtabs">
        <button class="tab ${state.obsView === 'delivery' ? 'active' : ''}" type="button" role="tab" aria-selected="${state.obsView === 'delivery'}" data-action="obs-view" data-view="delivery">交付概览</button>
        <button class="tab ${state.obsView === 'quality' ? 'active' : ''}" type="button" role="tab" aria-selected="${state.obsView === 'quality'}" data-action="obs-view" data-view="quality">质量与成本</button>
      </div>
      <div class="obs-overview-body">
      ${state.obsView === 'delivery' ? `
      <div class="grid grid-main" style="margin-bottom:16px;">
        ${card('交付趋势', `需求 / 任务 / 发布 · ${state.timeRange}`, barChart(metrics.delivery, metrics.labels), '<span class="chart-legend"><span><span class="legend-dot" style="background:var(--primary);"></span>交付</span></span>')}
        <section class="card">
          <div class="card-head"><div><div class="card-title">告警</div><div class="card-sub">按项目筛选 · 点击查看 Runbook</div></div><div class="card-actions"><span class="pill danger">${alerts.filter((item) => item.status !== '已处理').length} 未处理</span></div></div>
          <div class="card-body" style="padding-top:10px;">
            <div class="pending-list">
              ${alerts.length ? alerts.map((alert) => `<div class="pending-item" data-action="open-alert" data-id="${alert.id}" tabindex="0" role="button">
                <span class="pending-icon" style="background:${alert.severity === '严重' ? 'var(--danger-soft)' : alert.severity === '警告' ? 'var(--warning-soft)' : 'var(--primary-soft)'};color:${alert.severity === '严重' ? 'var(--danger-ink)' : alert.severity === '警告' ? 'var(--warning-ink)' : 'var(--primary-ink)'}">${icon('alert', 14)}</span>
                <span class="pending-copy"><b>${esc(alert.title)}</b><small>${esc(alert.source)} · ${esc(alert.time)} · ${esc(alert.status)}</small></span>
                ${pill(alert.severity)}
              </div>`).join('') : '<div class="empty-table">当前项目没有告警</div>'}
            </div>
          </div>
        </section>
      </div>
      ` : ''}
      ${state.obsView === 'quality' ? `
      <div class="grid grid-3">
        ${card('Agent 成功率', '近 7 天任务质量', lineChart(metrics.agent, metrics.labels, '#175cd3'), '<span class="card-link">SLO 95%</span>')}
        ${card('LLM Token 消耗', '单位：百万 token', barChart(metrics.tokens, metrics.labels, { soft: true }), '<span class="card-link">成本 ¥126.40</span>')}
        <section class="card">
          <div class="card-head"><div><div class="card-title">发布成功率</div><div class="card-sub">近 7 天发布</div></div></div>
          <div class="card-body">
            <div class="donut-wrap">
              <div class="donut"><div class="donut-value"><b>78%</b><small>成功</small></div></div>
              <div class="donut-legend">
                <span><i class="legend-dot" style="background:var(--primary);"></i>成功 78%</span>
                <span><i class="legend-dot" style="background:var(--warning);"></i>部分失败 14%</span>
                <span><i class="legend-dot" style="background:var(--line);"></i>失败 8%</span>
              </div>
            </div>
          </div>
        </section>
      </div>
      <section class="card" style="margin-top:16px;">
        <div class="card-head"><div><div class="card-title">LLM 观测</div><div class="card-sub">LangFuse · 按项目与提示词版本</div></div><div class="card-actions"><span class="policy-pill">${icon('cap', 12)} DeepSeek</span></div></div>
        <div class="card-body">
          <div class="grid grid-4">
            <div><div class="meta-label">总 Token</div><div class="metric-big">84.2k</div><div class="faint" style="font-size:10px;">输入 52.1k · 输出 32.1k</div></div>
            <div><div class="meta-label">成本</div><div class="metric-big">¥126.40</div><div class="faint" style="font-size:10px;">预算 ¥300</div></div>
            <div><div class="meta-label">首 Token 延迟</div><div class="metric-big">1.8s</div><div class="faint" style="font-size:10px;">p95 2.4s</div></div>
            <div><div class="meta-label">错误率</div><div class="metric-big" style="color:var(--success-ink);">0.8%</div><div class="faint" style="font-size:10px;">重试 12 次</div></div>
          </div>
        </div>
      </section>
      ` : ''}
      </div>
    </div>`;
  }

  /* ---------------- pages: API catalog ---------------- */
  function apiServiceStatus(serviceId) {
    const contract = apiContractFor(serviceId);
    if (!contract) return { key: 'missing', label: '契约缺失', tone: 'danger' };
    if (contract.status === 'warning') return { key: 'warning', label: '契约异常', tone: 'warning' };
    return { key: 'ok', label: '契约正常', tone: 'success' };
  }

  function apiStatus(endpoint) {
    const contract = apiContractFor(endpoint.serviceId);
    if (!contract) return { key: 'unknown', label: '契约缺失', tone: 'danger', changed: false };
    const prodRev = contract.prodRev || 0;
    if (endpoint.removedRev && endpoint.removedRev <= contract.integrationRev) {
      const prodServes = endpoint.sinceRev <= prodRev && prodRev < endpoint.removedRev;
      return { key: 'removed', label: prodServes ? '已下线 · prod 仍生效' : '已下线', tone: prodServes ? 'warning' : 'neutral', changed: false };
    }
    if (endpoint.sinceRev > contract.testRev) return { key: 'merged', label: '已合并未部署', tone: 'info', changed: false };
    if (!prodRev || endpoint.sinceRev > prodRev) return { key: 'test', label: 'test 生效', tone: 'warning', changed: false };
    const changed = endpoint.lastChangeRev > prodRev;
    return { key: 'prod', label: changed ? 'prod 生效 · 待发布变更' : 'prod 生效', tone: changed ? 'warning' : 'success', changed };
  }

  function apiEnvPill(endpoint) {
    const status = apiStatus(endpoint);
    return `<span class="api-env-pill ${status.tone}"><span class="dot"></span>${esc(status.label)}</span>`;
  }

  function apiMethodBadge(method) {
    return `<span class="method-badge ${String(method).toLowerCase()}">${esc(method)}</span>`;
  }

  function apiChangeTypePill(type) {
    const tone = type === '新增' ? 'add' : type === '删除' ? 'remove' : 'modify';
    return `<span class="api-change-type ${tone}">${esc(type)}</span>`;
  }

  function apiChangeBreakingTag(change) {
    return change.breaking ? '<span class="api-change-badge breaking">破坏性</span>' : '<span class="api-change-badge">兼容</span>';
  }

  function apiChangesFor(apiId) {
    return API_CHANGES.filter((item) => item.apiId === apiId).slice().sort((a, b) => b.at.localeCompare(a.at) || b.id.localeCompare(a.id));
  }

  function apiLatestChange(endpoint) {
    return apiChangesFor(endpoint.id)[0] || null;
  }

  function apiServiceInventory(projectId = state.projectId) {
    return APPS.filter((service) => {
      if (service.projectId !== projectId) return false;
      if (apiContractFor(service.id)) return true;
      return /Go|Node|Python|FastAPI/.test(serviceMeta(service.id)?.stack || '');
    });
  }

  function apiProjectCoverage(projectId = state.projectId) {
    const contracts = projectApiContracts(projectId);
    const services = APPS.filter((app) => app.projectId === projectId);
    const stackOf = (service) => serviceMeta(service.id)?.stack || '';
    const apiServices = apiServiceInventory(projectId);
    const frontend = services.filter((service) => !apiServices.includes(service) && /Vue|React|TypeScript/.test(stackOf(service)));
    const covered = apiServices.filter((service) => apiContractFor(service.id)).length;
    return { contracts, services: apiServices, expected: apiServices.length, covered, frontend, totalEndpoints: projectApiEndpoints(projectId).filter((item) => !item.removedRev).length };
  }

  function apiCurlTarget(endpoint) {
    const service = appById(endpoint.serviceId);
    const status = apiStatus(endpoint);
    if (status.key === 'prod') return { env: 'prod', url: service?.envs?.prod?.url || '', note: '' };
    if (status.key === 'removed' && status.label.includes('prod')) {
      return { env: 'prod', url: service?.envs?.prod?.url || '', note: '该接口已从最新契约移除，但 prod 仍运行旧版本。' };
    }
    if (status.key === 'test') return { env: 'test', url: service?.envs?.test?.url || '', note: '' };
    if (status.key === 'merged') return { env: 'test', url: service?.envs?.test?.url || '', note: '该接口尚未部署到任何环境，示例地址可能返回 404。' };
    if (status.key === 'removed') return { env: 'test', url: service?.envs?.test?.url || '', note: '该接口已下线，示例地址可能返回 404。' };
    return { env: 'test', url: service?.envs?.test?.url || service?.envs?.prod?.url || '', note: '' };
  }

  function apiCurl(endpoint) {
    const target = apiCurlTarget(endpoint);
    const base = target.url || 'https://<service>.<project>.test.apps.ai-devops.local';
    const lines = [`curl -X ${endpoint.method} '${base}${endpoint.path}'`];
    if (!/无需鉴权/.test(endpoint.auth)) {
      lines.push(/Service Token/.test(endpoint.auth) ? "-H 'X-Service-Token: <service-token>'" : "-H 'Authorization: Bearer <platform-token>'");
    }
    if (endpoint.requestBody?.example) {
      lines.push(`-H 'Content-Type: ${endpoint.requestBody.contentType || 'application/json'}'`);
      lines.push(`-d '${JSON.stringify(endpoint.requestBody.example)}'`);
    }
    const comment = target.note ? `# ${target.note}\n` : '';
    return `${comment}${lines.join(' \\\n  ')}`;
  }

  function apiOpenapiSnippet(endpoint) {
    const method = endpoint.method.toLowerCase();
    const security = /无需鉴权/.test(endpoint.auth)
      ? '      security: []'
      : /Service Token/.test(endpoint.auth)
        ? '      security:\n        - serviceToken: []'
        : '      security:\n        - bearerAuth: []';
    return `paths:\n  ${endpoint.path}:\n    ${method}:\n      summary: ${endpoint.summary}\n      tags: [${endpoint.tag}]\n${security}\n      responses:\n        '${endpoint.responses[0]?.status || 200}':\n          description: ${endpoint.responses[0]?.desc || 'OK'}`;
  }

  function apiHeaderBadge(contracts) {
    const latest = contracts.map((contract) => contract.parsedAt).filter(Boolean).sort().slice(-1)[0] || '—';
    return `<span class="policy-pill">${icon('refresh', 12)} 自动导入 · 最近解析 ${esc(latest)}</span>`;
  }

  function apiTabs() {
    const projectId = state.projectId;
    const total = projectApiEndpoints(projectId).length;
    const changes = projectApiChanges(projectId).length;
    const isChanges = isApiChangesRoute();
    return `<div class="tabs" role="tablist" aria-label="API 视图">
      <button class="tab ${!isChanges ? 'active' : ''}" type="button" role="tab" aria-selected="${!isChanges}" data-action="api-tab" data-tab="list">接口列表<span class="tab-count">${total}</span></button>
      <button class="tab ${isChanges ? 'active' : ''}" type="button" role="tab" aria-selected="${isChanges}" data-action="api-tab" data-tab="changes">变更记录<span class="tab-count">${changes}</span></button>
    </div>`;
  }

  function apiFilterBar(services, count) {
    const apps = projectApplications(state.projectId);
    const methods = ['all', 'GET', 'POST', 'PUT', 'PATCH', 'DELETE'];
    const envOptions = [
      { id: 'all', label: '全部环境状态' },
      { id: 'prod', label: 'prod 生效' },
      { id: 'test', label: 'test 生效' },
      { id: 'merged', label: '已合并未部署' },
      { id: 'removed', label: '已下线' }
    ];
    return `<div class="api-toolbar">
      <input id="api-search" class="input" value="${esc(state.apiSearch)}" placeholder="搜索路径、摘要或标签..." data-action="api-search" aria-label="搜索接口">
      <select class="select" style="width:auto;min-width:130px;" data-action="api-app-filter" aria-label="应用筛选">
        <option value="all" ${state.apiAppFilter === 'all' ? 'selected' : ''}>全部应用</option>
        ${apps.map((application) => `<option value="${application.id}" ${state.apiAppFilter === application.id ? 'selected' : ''}>${esc(application.name)}</option>`).join('')}
      </select>
      <select class="select" style="width:auto;min-width:140px;" data-action="api-service-filter" aria-label="服务筛选">
        <option value="all" ${state.apiServiceFilter === 'all' ? 'selected' : ''}>全部服务</option>
        ${services.map((service) => `<option value="${esc(service.id)}" ${state.apiServiceFilter === service.id ? 'selected' : ''}>${esc(service.id)}</option>`).join('')}
      </select>
      <div class="chips">
        ${methods.map((method) => `<button class="chip ${state.apiMethodFilter === method ? 'active' : ''}" type="button" aria-pressed="${state.apiMethodFilter === method}" data-action="api-method-filter" data-method="${method}">${method === 'all' ? '全部方法' : method}</button>`).join('')}
      </div>
      <select class="select" style="width:auto;min-width:150px;" data-action="api-env-filter" aria-label="环境状态筛选">
        ${envOptions.map((option) => `<option value="${option.id}" ${state.apiEnvFilter === option.id ? 'selected' : ''}>${option.label}</option>`).join('')}
      </select>
      <button class="btn btn-ghost btn-sm" type="button" data-action="api-reset-filters">${icon('refresh', 12)} 重置</button>
      <span class="api-count">${count} 个接口</span>
    </div>`;
  }

  function apiRow(endpoint) {
    const latest = apiLatestChange(endpoint);
    const status = apiStatus(endpoint);
    const changes = apiChangesFor(endpoint.id);
    const requirementIds = Array.from(new Set([...(endpoint.requirementIds || []), ...changes.map((change) => change.requirementId).filter(Boolean)]));
    const requirementText = requirementIds.length ? requirementIds.map((id) => `<span class="tag">${esc(id)}</span>`).join(' ') : '<span class="muted">—</span>';
    return `<tr class="row-click ${status.key === 'removed' ? 'api-row-removed' : ''}" data-action="open-api" data-id="${esc(endpoint.id)}" data-project="${esc(endpoint.projectId)}" tabindex="0">
      <td><div class="api-path-cell">${apiMethodBadge(endpoint.method)}<span class="api-path">${esc(endpoint.path)}</span></div><div class="api-path-sub">openapi.yaml · L${endpoint.openapiLine}${endpoint.deprecated ? ' · 已废弃' : ''}</div></td>
      <td><div class="api-summary">${esc(endpoint.summary)}</div><div class="api-row-sub">${esc(endpoint.tag)}</div></td>
      <td>${apiEnvPill(endpoint)}</td>
      <td>${latest ? `<div class="api-row-sub">${esc(latest.at.slice(5))} · ${esc(latest.type)}</div><div class="api-row-sub">${latest.mrId ? esc(latest.mrId) : '契约导入'}${latest.breaking ? ' · <span class="api-change-badge breaking">破坏性</span>' : ''}</div>` : '<span class="muted">—</span>'}</td>
      <td>${requirementText}</td>
      <td><button class="card-link" type="button" data-action="open-api" data-id="${esc(endpoint.id)}" data-project="${esc(endpoint.projectId)}" aria-label="打开接口 ${esc(endpoint.summary)}">详情 →</button></td>
    </tr>`;
  }

  function apiMissingServiceCard(service, application) {
    return `<section class="card api-service-card api-service-missing">
      <div class="api-service-head">
        <span class="icon-tile">${icon('plug', 16)}</span>
        <div style="min-width:0;">
          <div class="card-title">${esc(service.name)} <span class="tag">${esc(serviceMeta(service.id)?.stack || service.lang || '')}</span></div>
          <div class="card-sub">${esc(application.name)} · ${esc(service.repo)} · 契约缺失</div>
        </div>
        <div class="api-service-meta">
          <span class="api-env-pill danger"><span class="dot"></span>契约缺失</span>
          <button class="btn btn-ghost btn-sm" type="button" data-action="toast" data-msg="演示环境：将打开仓库 ${esc(service.repo)}">${icon('external', 12)} 查看仓库</button>
        </div>
      </div>
      <div class="card-body"><div class="empty-table">未发现 ${esc(service.repo)}/server/openapi.yaml；合并后自动导入。若该服务不提供 REST 接口，请在画像中标记为前端服务。</div></div>
    </section>`;
  }

  function apiGroupedTables(endpoints, services) {
    if (!services.length) return `<section class="card"><div class="card-body">${emptyTable('当前项目还没有 API 服务。')}</div></section>`;
    const applications = projectApplications(state.projectId);
    const rows = [];
    applications.forEach((application) => {
      services.filter((service) => serviceApplication(service.id)?.id === application.id).forEach((service) => {
        const contract = apiContractFor(service.id);
        const items = endpoints.filter((endpoint) => endpoint.serviceId === service.id);
        rows.push({ application, service, contract, items });
      });
    });
    if (!rows.length) return `<section class="card"><div class="card-body">${emptyTable('没有匹配的接口，请调整筛选条件。')}</div></section>`;
    const totalPages = Math.max(1, rows.length);
    const currentPage = Math.min(Math.max(1, state.apiServicePage || 1), totalPages);
    state.apiServicePage = currentPage;
    const { application, service, contract, items } = rows[currentPage - 1];
    const servicePager = totalPages > 1 ? `<span class="api-service-pager"><button class="page-btn" type="button" data-action="api-service-page" data-page="${currentPage - 1}" ${currentPage === 1 ? 'disabled' : ''}>上一服务</button><button class="page-btn" type="button" data-action="api-service-page" data-page="${currentPage + 1}" ${currentPage === totalPages ? 'disabled' : ''}>下一服务</button></span>` : '';
    const appHead = `<div class="api-app-head"><b>${esc(application.name)}</b><span>第 ${currentPage} / ${totalPages} 个服务</span>${application.description ? `<span class="api-app-desc">${esc(application.description)}</span>` : ''}${servicePager}</div>`;
    if (!contract) {
      return `<section class="api-app-group">${appHead}${apiMissingServiceCard(service, application)}</section>`;
    }
    const status = apiServiceStatus(contract.serviceId);
    const removedCount = items.filter((endpoint) => endpoint.removedRev).length;
    const pageSize = 4;
    const endpointTotalPages = Math.max(1, Math.ceil(items.length / pageSize));
    const endpointPage = Math.min(Math.max(1, state.apiEndpointPage || 1), endpointTotalPages);
    state.apiEndpointPage = endpointPage;
    const pageItems = items.slice((endpointPage - 1) * pageSize, endpointPage * pageSize);
    return `<section class="api-app-group">
      ${appHead}
      <section class="card api-service-card">
        <div class="api-service-head">
          <span class="icon-tile">${icon('plug', 16)}</span>
          <div style="min-width:0;">
            <div class="card-title">${esc(contract.serviceId)} <span class="tag">${esc(contract.stack || service?.lang || '')}</span></div>
            <div class="card-sub">${esc(application.name)} · ${esc(service?.repo || '')} · 契约 rev ${contract.integrationRev}</div>
          </div>
          <div class="api-service-meta">
            <span class="tag">${items.length} 个接口${removedCount ? ` · 含 ${removedCount} 个已下线` : ''}</span>
            ${status.key !== 'ok' ? `<span class="api-env-pill ${status.tone}"><span class="dot"></span>${esc(status.label)}</span>` : ''}
            <button class="btn btn-ghost btn-sm" type="button" data-action="toast" data-msg="演示环境：将打开 Gitea 中的 ${esc(contract.openapiPath)}">${icon('external', 12)} openapi.yaml</button>
          </div>
        </div>
        <div class="table-wrap flush"><table>
          <thead><tr><th>方法与路径</th><th>摘要</th><th>环境状态</th><th>最近变更</th><th>关联需求</th><th></th></tr></thead>
          <tbody>${pageItems.map((endpoint) => apiRow(endpoint)).join('')}</tbody>
        </table></div>
        ${testPager(endpointPage, endpointTotalPages, 'api-endpoint-page')}
      </section>
    </section>`;
  }

  function renderApis() {
    const project = currentProject();
    const contracts = projectApiContracts(project.id);
    const coverage = apiProjectCoverage(project.id);
    const all = projectApiEndpoints(project.id);
    const query = state.apiSearch.trim().toLowerCase();
    const filtered = all.filter((endpoint) => {
      if (state.apiAppFilter !== 'all' && endpoint.appId !== state.apiAppFilter) return false;
      if (state.apiServiceFilter !== 'all' && endpoint.serviceId !== state.apiServiceFilter) return false;
      if (state.apiMethodFilter !== 'all' && endpoint.method !== state.apiMethodFilter) return false;
      if (state.apiEnvFilter !== 'all' && apiStatus(endpoint).key !== state.apiEnvFilter) return false;
      if (query && !`${endpoint.method} ${endpoint.path} ${endpoint.summary} ${endpoint.tag}`.toLowerCase().includes(query)) return false;
      return true;
    });
    const changes = projectApiChanges(project.id);
    const iterationChanges = changes.filter((change) => change.iterationId === state.iterationId);
    const breaking = iterationChanges.filter((change) => change.breaking).length;
    const warnings = contracts.filter((contract) => contract.status !== 'ok');
    const missing = Math.max(0, coverage.expected - coverage.covered);
    const coverageMeta = !coverage.expected ? '项目内还没有 API 服务' : missing ? `${missing} 个 API 服务契约缺失` : coverage.frontend.length ? `${coverage.frontend.length} 个前端服务不适用` : '全部 API 服务已接入';
    const tabs = tabsWithActions(apiTabs(), apiHeaderBadge(contracts));
    const warningAlerts = warnings.map((contract) => `<div class="api-contract-alert">
      <span class="api-contract-alert-icon">${icon('alert', 14)}</span>
      <div><b>${esc(contract.serviceId)} 契约异常</b><span>${esc(contract.note)}</span></div>
      <button class="btn btn-ghost btn-sm" type="button" data-action="toast" data-msg="演示环境：将打开 Gitea 中的 ${esc(contract.openapiPath)}">查看契约文件 ${icon('external', 12)}</button>
    </div>`).join('');
    if (isApiChangesRoute()) return `<div class="api-page"><h1 class="sr-only">API 目录</h1>${tabs}${warningAlerts}${renderApiChangeList()}</div>`;
    return `<div class="api-page"><h1 class="sr-only">API 目录</h1>${tabs}<div class="api-page-body">
      ${summaryStrip([
        { label: '有效接口', value: String(coverage.totalEndpoints), meta: `当前契约 · ${all.filter((item) => item.removedRev).length} 个已下线历史` },
        { label: '服务覆盖', value: `${coverage.covered}/${coverage.expected}`, meta: coverageMeta },
        { label: '本迭代变更', value: String(iterationChanges.length), meta: `${esc(currentIteration().name)} · 新增 / 修改 / 删除` },
        { label: '破坏性变更', value: String(breaking), meta: breaking ? '<span class="pill danger">需评审</span>' : '无破坏性变更' }
      ])}
      ${warningAlerts}
      ${apiFilterBar(coverage.services, filtered.length)}
      ${apiGroupedTables(filtered, coverage.services)}
    </div></div>`;
  }

  function renderApiChangeList() {
    const project = currentProject();
    const contracts = projectApiContracts(project.id);
    const iterations = projectIterations(project.id);
    const all = projectApiChanges(project.id);
    const query = state.apiChangeSearch.trim().toLowerCase();
    const rows = all.filter((change) => {
      if (state.apiChangeAppFilter !== 'all' && change.appId !== state.apiChangeAppFilter) return false;
      if (state.apiChangeServiceFilter !== 'all' && change.serviceId !== state.apiChangeServiceFilter) return false;
      if (state.apiChangeTypeFilter !== 'all' && change.type !== state.apiChangeTypeFilter) return false;
      if (state.apiChangeIterationFilter !== 'all' && change.iterationId !== state.apiChangeIterationFilter) return false;
      if (state.apiChangeBreakingOnly && !change.breaking) return false;
      if (query && !`${change.method} ${change.path} ${change.summary} ${change.mrId || ''}`.toLowerCase().includes(query)) return false;
      return true;
    }).sort((a, b) => b.at.localeCompare(a.at) || b.id.localeCompare(a.id));
    const pageSize = 6;
    const totalPages = Math.max(1, Math.ceil(rows.length / pageSize));
    const currentPage = Math.min(Math.max(1, state.apiChangePage || 1), totalPages);
    state.apiChangePage = currentPage;
    const pageRows = rows.slice((currentPage - 1) * pageSize, currentPage * pageSize);
    const apps = projectApplications(project.id);
    return `<div class="api-toolbar">
      <input id="api-change-search" class="input" value="${esc(state.apiChangeSearch)}" placeholder="搜索路径、摘要或 MR..." data-action="api-change-search" aria-label="搜索契约变更">
      <select class="select" style="width:auto;min-width:130px;" data-action="api-change-app-filter" aria-label="应用筛选">
        <option value="all" ${state.apiChangeAppFilter === 'all' ? 'selected' : ''}>全部应用</option>
        ${apps.map((application) => `<option value="${application.id}" ${state.apiChangeAppFilter === application.id ? 'selected' : ''}>${esc(application.name)}</option>`).join('')}
      </select>
      <select class="select" style="width:auto;min-width:140px;" data-action="api-change-service-filter" aria-label="服务筛选">
        <option value="all" ${state.apiChangeServiceFilter === 'all' ? 'selected' : ''}>全部服务</option>
        ${contracts.map((contract) => `<option value="${esc(contract.serviceId)}" ${state.apiChangeServiceFilter === contract.serviceId ? 'selected' : ''}>${esc(contract.serviceId)}</option>`).join('')}
      </select>
      <div class="chips">
        ${['all', '新增', '修改', '删除'].map((type) => `<button class="chip ${state.apiChangeTypeFilter === type ? 'active' : ''}" type="button" aria-pressed="${state.apiChangeTypeFilter === type}" data-action="api-change-type-filter" data-type="${type}">${type === 'all' ? '全部类型' : type}</button>`).join('')}
        <button class="chip ${state.apiChangeBreakingOnly ? 'active' : ''}" type="button" aria-pressed="${state.apiChangeBreakingOnly}" data-action="api-breaking-filter">仅破坏性</button>
      </div>
      <select class="select" style="width:auto;min-width:150px;" data-action="api-change-iteration-filter" aria-label="迭代筛选">
        <option value="all" ${state.apiChangeIterationFilter === 'all' ? 'selected' : ''}>全部迭代</option>
        ${iterations.map((iteration) => `<option value="${iteration.id}" ${state.apiChangeIterationFilter === iteration.id ? 'selected' : ''}>${esc(iteration.name)}</option>`).join('')}
      </select>
      <button class="btn btn-ghost btn-sm" type="button" data-action="api-change-reset-filters">${icon('refresh', 12)} 重置</button>
      <span class="api-count">${rows.length} 条变更</span>
    </div>
    <section class="card">
      <div class="card-body" style="padding-bottom:12px;">
        <div class="table-wrap flush"><table>
          <thead><tr><th>时间</th><th>变更</th><th>类型</th><th>破坏性</th><th>应用 / 服务</th><th>MR</th><th>关联需求</th><th></th></tr></thead>
          <tbody>
            ${pageRows.length ? pageRows.map((change) => {
              const contract = apiContractFor(change.serviceId);
              const application = APPLICATIONS.find((item) => item.id === change.appId);
              const requirement = change.requirementId ? requirementById(change.requirementId) : null;
              const iteration = change.iterationId ? iterationById(change.iterationId) : null;
              return `<tr class="row-click" data-action="open-api" data-id="${esc(change.apiId)}" data-project="${esc(change.projectId)}" tabindex="0">
                <td class="nowrap">${esc(change.at.slice(5))}<div class="api-row-sub">rev ${change.rev}</div></td>
                <td><div class="api-path-cell">${apiMethodBadge(change.method)}<span class="api-path">${esc(change.path)}</span></div><div class="api-row-sub">${esc(change.summary)}</div></td>
                <td>${apiChangeTypePill(change.type)}</td>
                <td>${change.breaking ? '<span class="pill danger">破坏性</span>' : '<span class="muted">兼容</span>'}</td>
                <td>${esc(application?.name || '—')}<div class="api-row-sub">${esc(change.serviceId)}${iteration ? ` · ${esc(iteration.name)}` : ' · 未关联迭代'}</div></td>
                <td>${change.mrId ? `<button class="card-link" type="button" data-action="open-mr-page" data-repo="${esc(contract?.repoId || '')}" data-id="${esc(change.mrId)}">${esc(change.mrId)} →</button>` : '<span class="muted">契约导入</span>'}</td>
                <td>${requirement ? `<button class="api-rel-chip" type="button" data-action="open-req" data-id="${esc(requirement.id)}">${esc(requirement.id)} · ${esc(requirement.title)}</button>` : '<span class="muted">—</span>'}</td>
                <td><button class="card-link" type="button" data-action="open-api" data-id="${esc(change.apiId)}" data-project="${esc(change.projectId)}" aria-label="查看接口 ${esc(change.path)}">查看接口 →</button></td>
              </tr>`;
            }).join('') : `<tr><td colspan="8">${emptyTable('没有匹配的契约变更，请调整筛选条件。')}</td></tr>`}
          </tbody>
        </table></div>
        ${testPager(currentPage, totalPages, 'api-change-page')}
      </div>
    </section>`;
  }

  function apiJsonBlock(title, value, iconName = 'code') {
    return `<div class="schema-block" style="margin-top:10px;"><div class="schema-block-head">${icon(iconName, 13)} ${esc(title)}</div><pre>${esc(JSON.stringify(value, null, 2))}</pre></div>`;
  }

  function apiParamsCard(endpoint) {
    if (!endpoint.params.length) return detailCard('参数', '路径 / 查询 / 请求头', detailEmpty('该接口没有路径或查询参数。'));
    return detailCard('参数', '路径 / 查询 / 请求头', `<div class="table-wrap flush"><table>
      <thead><tr><th>位置</th><th>名称</th><th>类型</th><th>必填</th><th>说明</th></tr></thead>
      <tbody>${endpoint.params.map((param) => `<tr><td>${esc(param.in)}</td><td class="api-code">${esc(param.name)}</td><td>${esc(param.type)}</td><td>${param.required ? '<span class="pill warning">必填</span>' : '<span class="muted">可选</span>'}</td><td>${esc(param.desc)}</td></tr>`).join('')}</tbody>
    </table></div>`);
  }

  function apiBodyCard(endpoint) {
    if (!endpoint.requestBody) return detailCard('请求体', '无请求体', detailEmpty('该接口没有请求体。'));
    const body = endpoint.requestBody;
    return detailCard('请求体', `${esc(body.contentType || 'application/json')} · ${body.required ? '必填' : '可选'}`, `${detailCodeBlock('api-body-schema', 'JSON Schema', body.schema, true)}${body.example ? detailCodeBlock('api-body-example', '示例', body.example, false) : ''}`);
  }

  function apiResponsesCard(endpoint) {
    const responses = endpoint.responses.length ? endpoint.responses : [{ status: 200, desc: 'OK' }];
    const first = responses[0];
    return detailCard('响应', '状态码、Schema 与示例', `<div class="table-wrap flush"><table>
      <thead><tr><th>状态码</th><th>说明</th></tr></thead>
      <tbody>${responses.map((response) => `<tr><td><span class="api-code">${response.status}</span></td><td>${esc(response.desc || '')}</td></tr>`).join('')}</tbody>
    </table></div>${first.schema ? detailCodeBlock('api-response-schema', '响应 Schema', first.schema, true) : ''}${first.example ? detailCodeBlock('api-response-example', '响应示例', first.example, false) : ''}`);
  }

  function apiErrorsCard(endpoint) {
    if (!endpoint.errors.length) return detailCard('错误码', '统一错误模型', detailEmpty('该接口没有声明额外错误码。'));
    return detailCard('错误码', '统一错误模型 · code / message / traceId', `<div class="table-wrap flush"><table>
      <thead><tr><th>状态码</th><th>错误码</th><th>说明</th></tr></thead>
      <tbody>${endpoint.errors.map((error) => `<tr><td><span class="api-code">${error.status}</span></td><td><span class="api-code">${esc(error.code)}</span></td><td>${esc(error.desc)}</td></tr>`).join('')}</tbody>
    </table></div>`);
  }

  function apiRelationsCard(endpoint) {
    const changes = apiChangesFor(endpoint.id);
    const requirementIds = Array.from(new Set([...(endpoint.requirementIds || []), ...changes.map((change) => change.requirementId).filter(Boolean)]));
    const mrIds = Array.from(new Set([...(endpoint.mrIds || []), ...changes.map((change) => change.mrId).filter(Boolean)]));
    const taskIds = Array.from(new Set([...(endpoint.taskIds || []), ...changes.map((change) => change.taskId).filter(Boolean)]));
    const contract = apiContractFor(endpoint.serviceId);
    const iterationId = changes[0]?.iterationId || state.iterationId;
    const iteration = iterationById(iterationId);
    return detailCard('关联交付', '需求、MR、Agent 任务与迭代', `<div class="api-rel-groups">
      <div class="api-rel-group"><div class="meta-label">需求</div><div class="api-rel-list">${requirementIds.length ? requirementIds.map((id) => {
        const requirement = requirementById(id);
        return `<button class="api-rel-chip" type="button" data-action="open-req" data-id="${esc(id)}">${esc(id)}${requirement ? ` · ${esc(requirement.title)}` : ''}</button>`;
      }).join('') : '<span class="muted">—</span>'}</div></div>
      <div class="api-rel-group"><div class="meta-label">合并请求</div><div class="api-rel-list">${mrIds.length ? mrIds.map((id) => {
        const mr = MRS.find((item) => item.id === id);
        return mr ? `<button class="api-rel-chip" type="button" data-action="open-mr-page" data-repo="${esc(mr.repoId)}" data-id="${esc(id)}">${esc(id)} · ${esc(mr.title)}</button>` : `<span class="tag">${esc(id)}</span>`;
      }).join('') : '<span class="muted">—</span>'}</div></div>
      <div class="api-rel-group"><div class="meta-label">Agent 任务</div><div class="api-rel-list">${taskIds.length ? taskIds.map((id) => {
        const task = taskById(id);
        return task ? `<button class="api-rel-chip" type="button" data-action="open-task-page" data-id="${esc(id)}">${esc(id)} · ${esc(task.title)}</button>` : `<span class="tag">${esc(id)}</span>`;
      }).join('') : '<span class="muted">—</span>'}</div></div>
      <div class="api-rel-group"><div class="meta-label">迭代</div><div class="api-rel-value">${iteration ? esc(iteration.name) : '—'}${contract ? ` · 契约 rev ${contract.integrationRev}` : ''}</div></div>
    </div>`);
  }

  function apiChangeTimeline(changes) {
    if (!changes.length) return '<div class="empty-table">该接口还没有契约变更记录。</div>';
    return `<div class="timeline api-change-timeline">${changes.map((change) => `<div class="timeline-item ${change.breaking ? 'failed' : 'done'}">
      <span class="timeline-dot"></span>
      <div class="timeline-content">
        <b>${apiChangeTypePill(change.type)} ${esc(change.summary)} ${apiChangeBreakingTag(change)}</b>
        <small>${esc(change.at)} · rev ${change.rev} · ${change.mrId ? `MR ${esc(change.mrId)}` : '契约导入'} · ${change.requirementId ? esc(change.requirementId) : '无关联需求'}</small>
        ${(change.details || []).map((detail) => `<div class="api-diff-row"><span class="api-diff-label">${esc(detail.label)}</span><code>${esc(detail.before)}</code><span class="api-diff-arrow">→</span><code>${esc(detail.after)}</code>${detail.breaking ? '<span class="api-change-badge breaking">破坏性</span>' : ''}</div>`).join('')}
      </div>
    </div>`).join('')}</div>`;
  }

  function apiChangeHistoryCard(endpoint) {
    const changes = apiChangesFor(endpoint.id);
    return detailCard('变更历史', '接口级契约快照差异 · 只读', `${apiChangeTimeline(changes.slice(0, 3))}${changes.length > 3 ? `<div style="margin-top:8px;"><button class="card-link" type="button" data-action="open-api-change-drawer" data-id="${esc(endpoint.id)}">查看全部 ${changes.length} 条 →</button></div>` : ''}`, `<span class="tag">${changes.length} 次</span>`);
  }

  function apiEnvLine(env, contract, endpoint) {
    const rev = env === 'test' ? contract.testRev : contract.prodRev;
    const deployedAt = env === 'test' ? contract.testDeployedAt : contract.prodDeployedAt;
    if (!rev) return `<div class="detail-env-row"><span class="tag">${env}</span><b>未部署</b></div>`;
    const contains = endpoint.sinceRev <= rev && (!endpoint.removedRev || endpoint.removedRev > rev);
    return `<div class="detail-env-row"><span class="tag">${env}</span><b>rev ${rev} · ${contains ? '包含该接口' : '不包含'}</b><small>${esc(deployedAt || '—')}</small></div>`;
  }

  function apiEnvCard(endpoint, contract) {
    return detailCard('环境生效状态', '基于各环境实际运行 commit 的契约快照', `<div class="detail-env-list">${apiEnvLine('test', contract, endpoint)}${apiEnvLine('prod', contract, endpoint)}</div><div class="api-env-note">集成分支最新快照 rev ${contract.integrationRev} · ${esc(contract.integrationCommit)} · 最近解析 ${esc(contract.parsedAt)}${contract.status === 'warning' ? ' · 契约异常，沿用上一有效快照' : ''}</div>`, apiEnvPill(endpoint));
  }

  function apiCallCard(endpoint) {
    const curlTarget = apiCurlTarget(endpoint);
    return detailCard('调用与原文', 'curl 仅用于演示 · OpenAPI 原文来自集成分支快照', `${detailCodeBlock('api-curl-example', 'curl 示例', apiCurl(endpoint), false)}<div class="api-env-note">示例环境：${esc(curlTarget.env)}${curlTarget.note ? ` · ${esc(curlTarget.note)}` : ''}</div>${detailCodeBlock('api-openapi-snippet', 'openapi.yaml 片段', apiOpenapiSnippet(endpoint), true)}`);
  }

  function openApiChangeDrawer(apiId) {
    const endpoint = apiById(apiId);
    if (!endpoint) return;
    openPanel({
      title: '契约变更历史',
      sub: `${endpoint.id} · ${endpoint.method} ${endpoint.path}`,
      body: `<div class="drawer-section">${apiChangeTimeline(apiChangesFor(endpoint.id))}</div>`,
      footer: `<button class="btn btn-primary" type="button" data-action="close-overlay">关闭</button>`,
      wide: true
    });
  }

  function renderApiDetail(apiId, projectId = null) {
    const endpoint = apiById(apiId);
    if (!endpoint || (projectId && endpoint.projectId !== projectId)) {
      return `<div class="detail-page"><button class="task-back" type="button" data-action="back-api-list">← 返回 API 目录</button><div class="empty"><div class="empty-icon">${icon('plug', 30)}</div><h2>接口不存在</h2><p>该接口可能已被移除或链接已失效。</p><button class="btn btn-primary" type="button" data-action="back-api-list">返回 API 目录</button></div></div>`;
    }
    const contract = apiContractFor(endpoint.serviceId) || { integrationRev: '—', integrationCommit: '—', parsedAt: '—', testRev: 0, prodRev: 0, status: 'ok' };
    const service = appById(endpoint.serviceId);
    const application = APPLICATIONS.find((item) => item.id === endpoint.appId);
    const status = apiStatus(endpoint);
    const curlTarget = apiCurlTarget(endpoint);
    const removedNote = status.key === 'removed'
      ? (status.label.includes('prod') ? `该接口已从集成分支契约移除，但 prod 当前仍运行 rev ${contract.prodRev}，可继续调用直到下次发布。` : '该接口已从所有环境的契约中移除，历史详情与变更记录保留。')
      : '';
    const warningNote = contract?.status === 'warning' ? contract.note : '';
    const main = `${removedNote ? `<div class="api-contract-alert detail-alert"><span class="api-contract-alert-icon">${icon('alert', 14)}</span><div><b>接口已下线</b><span>${esc(removedNote)}</span></div></div>` : ''}
      ${warningNote ? `<div class="api-contract-alert detail-alert"><span class="api-contract-alert-icon">${icon('alert', 14)}</span><div><b>${esc(endpoint.serviceId)} 契约异常</b><span>${esc(warningNote)}</span></div></div>` : ''}
      ${apiParamsCard(endpoint)}
      ${apiBodyCard(endpoint)}
      ${apiResponsesCard(endpoint)}
      ${apiErrorsCard(endpoint)}
      ${apiCallCard(endpoint)}`;
    const rail = `${apiEnvCard(endpoint, contract)}
      ${apiRelationsCard(endpoint)}
      ${apiChangeHistoryCard(endpoint)}`;
    return `<div class="api-detail detail-page">
      <button class="task-back" type="button" data-action="back-api-list">← 返回 API 目录</button>
      <div class="api-detail-head">
        <div class="api-detail-title">
          ${apiMethodBadge(endpoint.method)}<span class="api-detail-path">${esc(endpoint.path)}</span>
          <span class="tag">${esc(endpoint.tag)}</span>
          ${endpoint.deprecated ? '<span class="api-change-badge deprecated">已废弃</span>' : ''}
        </div>
        <div class="api-detail-summary">${esc(endpoint.summary)}</div>
        <p class="api-detail-desc">${esc(endpoint.description)}</p>
        <div class="api-detail-meta">
          <span>${icon('layers', 12)} ${esc(application?.name || '—')} / ${esc(endpoint.serviceId)}</span>
          <span>${icon('git', 12)} ${esc(service?.repo || contract?.repoId || '—')} · ${esc(contract?.openapiPath || 'server/openapi.yaml')}:${endpoint.openapiLine}</span>
        </div>
        <div class="api-detail-actions">
          <button class="btn btn-outline" type="button" data-action="copy-api-curl" data-id="${esc(endpoint.id)}">${icon('terminal', 14)} 复制 curl</button>
          <button class="btn btn-outline" type="button" data-action="api-download-openapi" data-id="${esc(endpoint.id)}">${icon('file', 14)} 下载 OpenAPI</button>
          <button class="btn btn-ghost" type="button" data-action="api-open-source" data-id="${esc(endpoint.id)}">${icon('external', 14)} 在 Gitea 查看</button>
        </div>
      </div>
      ${detailSummary([
        { label: '环境状态', value: apiEnvPill(endpoint), meta: `快照 rev ${contract.integrationRev}` },
        { label: '契约版本', value: `rev ${esc(contract.integrationRev)}`, meta: esc(contract.integrationCommit || '—') },
        { label: '鉴权', value: esc(endpoint.auth || '—') },
        { label: '最近解析', value: esc(contract.parsedAt || '—'), meta: contract.status === 'warning' ? '契约异常，沿用上一有效快照' : '' }
      ])}
      ${detailWorkspace(main, rail)}
    </div>`;
  }

  function copyApiCurl(id) {
    const endpoint = apiById(id);
    if (!endpoint) return;
    const text = apiCurl(endpoint);
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(() => toast('curl 示例已复制，请替换为平台虚拟账号令牌。', 'success')).catch(() => toast(text, 'info', 'curl 示例'));
    else toast(text, 'info', 'curl 示例');
  }

  /* ---------------- pages: test case catalog ---------------- */
  function testResultTone(status) {
    if (status === '通过') return 'success';
    if (status === '失败') return 'danger';
    if (status === '跳过') return 'warning';
    return 'neutral';
  }

  function testResultPill(status) {
    return `<span class="pill ${testResultTone(status)}">${esc(status || '未知')}</span>`;
  }

  function testTypePill(type) {
    return `<span class="tag test-type-tag">${esc(type)}</span>`;
  }

  function testPlanStatus(plan) {
    if (!plan) return { label: '无计划', tone: 'neutral' };
    if (plan.status === 'warning') return { label: '解析失败', tone: 'danger' };
    if (plan.status === 'superseded') return { label: '已归档', tone: 'neutral' };
    return { label: '当前版本', tone: 'success' };
  }

  function testPlanStatusPill(plan) {
    const status = testPlanStatus(plan);
    return `<span class="pill ${status.tone}">${esc(status.label)}</span>`;
  }

  function testPlanSource(plan) {
    if (!plan) return '<span class="muted">—</span>';
    const task = testSourceTask(plan);
    if (task) return `<button class="api-rel-chip" type="button" data-action="open-task-page" data-id="${esc(task.id)}">${icon('bot', 11)} ${esc(task.id)} · ${esc(task.title)}</button>`;
    if (plan.sourceTaskId) return `<span class="tag">${esc(plan.sourceTaskId)} · 已归档</span>`;
    return '<span class="tag">历史导入</span>';
  }

  function testPlanCoverage(plan) {
    const counts = { 通过: 0, 失败: 0, 跳过: 0, 未执行: 0 };
    if (!plan) return { plan: null, req: null, acs: [], rows: [], cases: [], covered: 0, total: 0, counts, percent: 0, unavailable: true };
    const req = plan.requirementId ? requirementById(plan.requirementId) : null;
    const cases = testCasesForPlan(plan.id);
    const acs = acceptanceCriteriaFor(req);
    cases.forEach((item) => { if (counts[item.result.status] != null) counts[item.result.status] += 1; });
    if (plan.status === 'warning') {
      return { plan, req, acs, rows: [], cases, covered: 0, total: acs.length, counts, percent: 0, unavailable: true, warning: true };
    }
    const rows = acs.map((ac) => {
      const linked = cases.filter((item) => (item.acIds || []).includes(ac.id));
      let result = '未覆盖';
      if (linked.length) {
        if (linked.some((item) => item.result.status === '失败')) result = '失败';
        else if (linked.some((item) => item.result.status === '通过')) result = '通过';
        else if (linked.some((item) => item.result.status === '跳过')) result = '跳过';
        else if (linked.some((item) => item.result.status === '未执行')) result = '未执行';
        else result = '未知';
      }
      return { ac, linked, result, covered: linked.length > 0 };
    });
    const covered = rows.filter((row) => row.covered).length;
    return {
      plan, req, acs, rows, cases, covered, total: acs.length, counts,
      percent: acs.length ? Math.round((covered / acs.length) * 100) : 0, unavailable: false
    };
  }

  function testNoPlanCoverage(req) {
    const counts = { 通过: 0, 失败: 0, 跳过: 0, 未执行: 0 };
    const acs = acceptanceCriteriaFor(req);
    const rows = acs.map((ac) => ({ ac, linked: [], result: '未覆盖', covered: false }));
    return {
      plan: null, req, acs, rows, cases: [], covered: 0, total: acs.length, counts,
      percent: 0, unavailable: false, noPlan: true
    };
  }

  function testProjectStats(projectId = state.projectId, iterationId = state.iterationId) {
    const plans = projectTestPlans(projectId).filter((plan) => !iterationId || plan.iterationId === iterationId);
    const currentPlans = plans.filter((plan) => plan.status === 'current');
    const warningPlans = plans.filter((plan) => plan.status === 'warning');
    const counts = { 通过: 0, 失败: 0, 跳过: 0, 未执行: 0 };
    let totalAc = 0;
    let coveredAc = 0;
    let caseCount = 0;
    let coveredRequirements = 0;
    const requirements = iterationId ? iterationRequirements(iterationId) : projectRequirements(projectId);
    const requirementsWithPlans = requirements.filter((req) => requirementTestPlans(req.id).length > 0).length;
    const noPlanRequirements = requirements.filter((req) => requirementTestPlans(req.id).length === 0).length;
    requirements.forEach((req) => {
      const plan = requirementTestPlans(req.id).find((item) => item.status === 'current') || requirementTestPlans(req.id).find((item) => item.status === 'warning');
      if (!plan) {
        totalAc += acceptanceCriteriaFor(req).length;
        return;
      }
      const coverage = testPlanCoverage(plan);
      totalAc += coverage.total;
      coveredAc += coverage.covered;
      if (coverage.covered > 0) coveredRequirements += 1;
      if (plan.status === 'current') {
        caseCount += coverage.cases.length;
        Object.keys(counts).forEach((key) => { counts[key] += coverage.counts[key] || 0; });
      }
    });
    currentPlans.filter((plan) => !plan.requirementId).forEach((plan) => {
      const cases = testCasesForPlan(plan.id);
      caseCount += cases.length;
      cases.forEach((item) => { if (counts[item.result.status] != null) counts[item.result.status] += 1; });
    });
    return {
      plans, currentPlans, warningPlans, counts, caseCount, totalAc, coveredAc, coveredRequirements,
      requirementsWithPlans, noPlanRequirements, requirementCount: requirements.length,
      percent: totalAc ? Math.round((coveredAc / totalAc) * 100) : 0
    };
  }

  function testRequirementsWithPlans(projectId = state.projectId) {
    return [...new Set(projectTestPlans(projectId).map((plan) => plan.requirementId).filter(Boolean))]
      .map((id) => requirementById(id))
      .filter(Boolean)
      .sort((a, b) => a.id.localeCompare(b.id));
  }

  function testIterationIdForFilter() {
    if (state.testIterationFilter === 'current') return state.iterationId;
    if (state.testIterationFilter === 'all') return null;
    return state.testIterationFilter;
  }

  function testFilteredCases(project = currentProject()) {
    const iterationId = testIterationIdForFilter();
    const query = state.testSearch.trim().toLowerCase();
    return projectTestCases(project.id).filter((item) => {
      if (iterationId && item.iterationId !== iterationId) return false;
      if (state.testAppFilter !== 'all' && serviceApplication(item.serviceId)?.id !== state.testAppFilter) return false;
      if (state.testServiceFilter !== 'all' && item.serviceId !== state.testServiceFilter) return false;
      if (state.testTypeFilter !== 'all' && item.type !== state.testTypeFilter) return false;
      if (state.testResultFilter !== 'all' && item.result.status !== state.testResultFilter) return false;
      if (query) {
        const req = requirementById(item.requirementId);
        const acText = acceptanceCriteriaFor(req)
          .filter((ac) => (item.acIds || []).includes(ac.id))
          .map((ac) => ac.text)
          .join(' ');
        const haystack = `${item.title} ${item.caseKey} ${item.sourceTaskId || ''} ${acText} ${item.type}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });
  }

  function buildTestGroups(project = currentProject()) {
    const iterationId = testIterationIdForFilter();
    const filtered = testFilteredCases(project);
    const groups = [];
    testRequirementsWithPlans(project.id).forEach((req) => {
      const plan = selectedTestPlan(req.id);
      if (!plan || (iterationId && plan.iterationId !== iterationId)) return;
      const cases = filtered.filter((item) => item.planId === plan.id);
      groups.push({ req, plan, cases, coverage: testPlanCoverage(plan) });
    });
    if (state.testRequirementFilter !== 'all' && state.testRequirementFilter !== 'unlinked') {
      const selectedReq = requirementById(state.testRequirementFilter);
      if (selectedReq && requirementTestPlans(selectedReq.id).length === 0 && (!iterationId || selectedReq.iterationId === iterationId)) {
        groups.push({ req: selectedReq, plan: null, cases: [], coverage: testNoPlanCoverage(selectedReq), noPlan: true });
      }
    }
    const unlinkedPlans = projectTestPlans(project.id).filter((plan) => !plan.requirementId && (!iterationId || plan.iterationId === iterationId));
    if (unlinkedPlans.length) {
      const cases = filtered.filter((item) => !item.requirementId);
      groups.push({ req: null, plan: unlinkedPlans[0], cases, coverage: null });
    }
    groups.sort((a, b) => {
      if (!a.req) return 1;
      if (!b.req) return -1;
      return a.req.id.localeCompare(b.req.id);
    });
    return groups;
  }

  function selectedTestGroup(groups) {
    if (!groups.length) return null;
    const requested = state.testRequirementFilter;
    if (requested !== 'all') {
      const match = groups.find((group) => group.req?.id === requested || (!group.req && requested === 'unlinked'));
      if (match) return match;
    }
    return groups.find((group) => group.req?.id === 'RQ-103') || groups[0];
  }

  function testIndex(groups, selected) {
    const pageSize = 6;
    const totalPages = Math.max(1, Math.ceil(groups.length / pageSize));
    let page = Math.min(Math.max(1, state.testIndexPage || 1), totalPages);
    const selectedIndex = selected ? groups.indexOf(selected) : -1;
    if (selectedIndex >= 0) {
      const selectedPage = Math.floor(selectedIndex / pageSize) + 1;
      const start = (page - 1) * pageSize;
      if (selectedIndex < start || selectedIndex >= start + pageSize) page = selectedPage;
    }
    state.testIndexPage = page;
    const visible = groups.slice((page - 1) * pageSize, page * pageSize);
    const items = visible.map((group) => {
      const isSelected = group === selected;
      if (!group.req) {
        return `<button class="test-index-item unlinked ${isSelected ? 'active' : ''}" type="button" data-action="select-test-requirement" data-id="unlinked">
          <span class="test-index-title">未关联需求</span>
          <span class="test-index-meta">${group.cases.length} 条 E2E · 不计入覆盖</span>
        </button>`;
      }
      const coverage = group.coverage;
      const meta = coverage?.unavailable
        ? '计划解析失败'
        : (coverage?.noPlan ? `暂无计划 · ${coverage.total} 条验收条目` : `覆盖 ${coverage.covered}/${coverage.total} · ${group.cases.length} 条`);
      return `<button class="test-index-item ${isSelected ? 'active' : ''} ${coverage?.unavailable ? 'warning' : ''} ${coverage?.noPlan ? 'no-plan' : ''}" type="button" data-action="select-test-requirement" data-id="${esc(group.req.id)}">
        <span class="test-index-code">${esc(group.req.id)}</span>
        <span class="test-index-title">${esc(group.req.title)}</span>
        <span class="test-index-meta">${coverage?.unavailable ? '<span class="test-danger-text">计划解析失败</span>' : esc(meta)}</span>
        ${coverage && !coverage.unavailable && !coverage.noPlan ? `<span class="test-index-bar" aria-hidden="true"><i style="width:${coverage.percent}%"></i></span>` : ''}
      </button>`;
    }).join('');
    return `<div class="test-index-head"><b>需求索引</b><span>${groups.length} 个</span></div>${items}${testPager(page, totalPages, 'test-index-page')}`;
  }

  function testTabs(stats) {
    const coverage = isTestCoverageRoute();
    return `<div class="tabs" role="tablist" aria-label="测试视图">
      <button id="test-tab-catalog" class="tab ${coverage ? '' : 'active'}" type="button" role="tab" aria-selected="${coverage ? 'false' : 'true'}" aria-controls="test-panel" data-action="test-tab" data-tab="catalog">用例目录<span class="tab-count">${stats.caseCount}</span></button>
      <button id="test-tab-coverage" class="tab ${coverage ? 'active' : ''}" type="button" role="tab" aria-selected="${coverage ? 'true' : 'false'}" aria-controls="test-panel" data-action="test-tab" data-tab="coverage">验收覆盖<span class="tab-count">${stats.coveredAc}/${stats.totalAc}</span></button>
    </div>`;
  }

  function summaryStrip(items) {
    return `<div class="test-summary">${items.map((item, index) => {
      const primary = index === 0;
      return `<div class="${primary ? 'test-summary-primary' : 'test-summary-stat'}">
        <div class="test-summary-label">${esc(item.label)}</div>
        <div class="${primary ? 'test-summary-line' : 'test-summary-stat-line'}"><b class="${primary ? 'test-summary-value' : ''}">${item.value}</b>${item.suffix ? `<span class="test-summary-percent">${item.suffix}</span>` : ''}</div>
        ${item.meta ? `<div class="test-summary-meta">${item.meta}</div>` : ''}
        ${item.bar != null ? `<div class="test-coverage-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${item.bar}" aria-label="${esc(item.label)} ${item.bar}%"><i aria-hidden="true" style="width:${item.bar}%"></i></div>` : ''}
      </div>`;
    }).join('')}</div>`;
  }

  function testKpiGrid(stats, coverageMode = false) {
    const failed = stats.counts.失败 || 0;
    const skipped = stats.counts.跳过 || 0;
    const unexecuted = stats.counts.未执行 || 0;
    const waiting = skipped + unexecuted;
    const uncovered = Math.max(0, stats.totalAc - stats.coveredAc);
    const scope = [
      stats.noPlanRequirements ? `${stats.noPlanRequirements} 个需求暂无计划` : '',
      stats.warningPlans.length ? `${stats.warningPlans.length} 个计划异常` : ''
    ].filter(Boolean).join(' · ');
    const coverageMeta = stats.totalAc
      ? `当前有效计划${scope ? ` · ${scope}` : ''}`
      : (stats.requirementCount ? '当前迭代暂无验收条目' : '当前迭代暂无需求');
    const uncoveredMeta = !stats.totalAc
      ? '暂无验收条目'
      : (uncovered && stats.noPlanRequirements ? `${stats.noPlanRequirements} 个需求暂无测试计划` : (uncovered ? '<span class="pill danger">需补充用例</span>' : '全部覆盖'));
    const primary = `<div class="test-summary-primary">
      <div class="test-summary-label">验收覆盖</div>
      <div class="test-summary-line"><b class="test-summary-value">${stats.coveredAc}/${stats.totalAc}</b><span class="test-summary-percent">${stats.percent}%</span></div>
      <div class="test-coverage-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${stats.percent}" aria-label="验收覆盖 ${stats.percent}%" title="验收覆盖 ${stats.percent}%"><i aria-hidden="true" style="width:${stats.percent}%"></i></div>
      <div class="test-summary-meta">${esc(coverageMeta)}</div>
    </div>`;
    const items = coverageMode
      ? [
        { value: stats.coveredRequirements, label: '已覆盖需求', meta: `${stats.requirementsWithPlans} / ${stats.requirementCount} 个需求有测试计划` },
        { value: failed, label: '失败用例', meta: failed ? '<span class="pill danger">需处理</span>' : '无失败' },
        { value: `${stats.warningPlans.length} / ${waiting}`, label: '异常 / 未执行', meta: stats.warningPlans.length ? `${stats.warningPlans.length} 个计划解析失败 · ${waiting} 条未执行 / 跳过` : `${waiting} 条未执行 / 跳过` }
      ]
      : [
        { value: stats.caseCount, label: '当前用例', meta: `${stats.counts.通过 || 0} 通过 · ${failed} 失败 · ${waiting} 未完成` },
        { value: uncovered, label: '未覆盖验收条目', meta: uncoveredMeta },
        { value: waiting, label: '未执行 / 跳过', meta: `${unexecuted} 未执行 · ${skipped} 跳过${stats.warningPlans.length ? ` · ${stats.warningPlans.length} 个异常计划` : ''}` }
      ];
    return `<div class="test-summary">${primary}${items.map((item) => `<div class="test-summary-stat"><b>${item.value}</b><span>${item.label}</span><small>${item.meta}</small></div>`).join('')}</div>`;
  }

  function testToolbar(project, count, coverageMode = false) {
    const iterations = projectIterations(project.id);
    const applications = projectApplications(project.id);
    const services = projectApps(project.id);
    const types = ['all', '单元', '集成', 'E2E'];
    const results = ['all', '通过', '失败', '跳过', '未执行'];
    return `<div class="api-toolbar test-toolbar">
      ${coverageMode ? '' : `<input id="test-search" class="input" value="${esc(state.testSearch)}" placeholder="搜索用例标题、case_key、验收条目或来源任务..." aria-label="搜索测试用例">`}
      <select class="select" data-action="test-iteration-filter" aria-label="迭代筛选">
        <option value="current" ${state.testIterationFilter === 'current' ? 'selected' : ''}>当前迭代</option>
        <option value="all" ${state.testIterationFilter === 'all' ? 'selected' : ''}>全部迭代</option>
        ${iterations.map((iteration) => `<option value="${iteration.id}" ${state.testIterationFilter === iteration.id ? 'selected' : ''}>${esc(iteration.name)}</option>`).join('')}
      </select>
      <select class="select" data-action="test-app-filter" aria-label="应用筛选">
        <option value="all" ${state.testAppFilter === 'all' ? 'selected' : ''}>全部应用</option>
        ${applications.map((application) => `<option value="${application.id}" ${state.testAppFilter === application.id ? 'selected' : ''}>${esc(application.name)}</option>`).join('')}
      </select>
      <select class="select" data-action="test-service-filter" aria-label="服务筛选">
        <option value="all" ${state.testServiceFilter === 'all' ? 'selected' : ''}>全部服务</option>
        ${services.map((service) => `<option value="${service.id}" ${state.testServiceFilter === service.id ? 'selected' : ''}>${esc(service.id)}</option>`).join('')}
      </select>
      ${coverageMode ? '' : `<div class="chips test-view-switch">
        <button class="chip ${state.testView === 'requirement' ? 'active' : ''}" type="button" aria-pressed="${state.testView === 'requirement'}" data-action="test-view" data-view="requirement">按需求</button>
        <button class="chip ${state.testView === 'service' ? 'active' : ''}" type="button" aria-pressed="${state.testView === 'service'}" data-action="test-view" data-view="service">按应用服务</button>
      </div>
      <div class="chips">
        ${types.map((type) => `<button class="chip ${state.testTypeFilter === type ? 'active' : ''}" type="button" aria-pressed="${state.testTypeFilter === type}" data-action="test-type-filter" data-type="${type}">${type === 'all' ? '全部类型' : type}</button>`).join('')}
      </div>
      <select class="select" data-action="test-result-filter" aria-label="结果筛选">
        ${results.map((result) => `<option value="${result}" ${state.testResultFilter === result ? 'selected' : ''}>${result === 'all' ? '全部结果' : result}</option>`).join('')}
      </select>`}
      <button class="btn btn-ghost btn-sm" type="button" data-action="test-reset-filters">${icon('refresh', 12)} 重置</button>
      ${count == null ? '' : `<span class="api-count" role="status" aria-live="polite">${count} 条用例</span>`}
    </div>`;
  }

  function testActiveFilters(project = currentProject()) {
    const items = [];
    if (state.testIterationFilter !== 'current') {
      const iteration = state.testIterationFilter === 'all' ? null : iterationById(state.testIterationFilter);
      items.push({ label: '迭代', value: state.testIterationFilter === 'all' ? '全部迭代' : (iteration?.name || state.testIterationFilter) });
    }
    if (state.testRequirementFilter !== 'all') {
      const req = state.testRequirementFilter === 'unlinked' ? null : requirementById(state.testRequirementFilter);
      items.push({ label: '需求', value: state.testRequirementFilter === 'unlinked' ? '未关联需求' : (req ? `${req.id} · ${req.title}` : state.testRequirementFilter) });
    }
    if (state.testAppFilter !== 'all') {
      const application = projectApplications(project.id).find((item) => item.id === state.testAppFilter);
      items.push({ label: '应用', value: application?.name || state.testAppFilter });
    }
    if (state.testServiceFilter !== 'all') items.push({ label: '服务', value: state.testServiceFilter });
    if (state.testTypeFilter !== 'all') items.push({ label: '类型', value: state.testTypeFilter });
    if (state.testResultFilter !== 'all') items.push({ label: '结果', value: state.testResultFilter });
    if (state.testSearch.trim()) items.push({ label: '关键字', value: state.testSearch.trim() });
    return items;
  }

  function testFilterSummary(project = currentProject(), coverageMode = false) {
    let items = testActiveFilters(project);
    if (coverageMode) items = items.filter((item) => !['类型', '结果', '关键字'].includes(item.label));
    if (!items.length) return '';
    return `<div class="test-filter-summary"><span class="test-filter-label">${icon('filter', 12)} 筛选</span>${items.map((item) => `<span class="test-filter-chip">${esc(item.label)} · ${esc(item.value)}</span>`).join('')}<button class="card-link" type="button" data-action="test-reset-filters">清除筛选</button></div>`;
  }

  function testEmptyState(message, action = '') {
    return `<section class="card"><div class="card-body"><div class="empty-table">${esc(message)}</div>${action ? `<div class="test-empty-action">${action}</div>` : ''}</div></section>`;
  }

  function testPager(currentPage, totalPages, action) {
    if (totalPages <= 1) return '';
    return `<div class="test-pager" role="navigation" aria-label="分页">${Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => `<button class="page-btn ${page === currentPage ? 'active' : ''}" type="button" data-action="${action}" data-page="${page}" ${page === currentPage ? 'aria-current="page"' : ''}>${page}</button>`).join('')}</div>`;
  }

  function testCaseRow(item, req) {
    const criteria = acceptanceCriteriaFor(req);
    const acs = (item.acIds || []).map((id) => {
      const ac = criteria.find((entry) => entry.id === id);
      return `<span class="test-ac-chip" title="${esc(ac?.text || '')}">${esc(id)}</span>`;
    }).join(' ');
    return `<tr class="row-click test-case-row" data-action="open-test-case" data-id="${esc(item.id)}">
      <td><div class="test-case-title">${esc(item.title)}</div>${item.keyDerived ? '<span class="test-derived-key">身份为派生</span>' : ''}</td>
      <td>${testTypePill(item.type)}</td>
      <td><div class="test-ac-chips">${acs || '<span class="muted">未关联</span>'}</div></td>
      <td>${testResultPill(item.result.status)}</td>
      <td><span class="tag">${esc(item.result.environment)}</span></td>
      <td><button class="card-link" type="button" data-action="open-test-case" data-id="${esc(item.id)}">详情 →</button></td>
    </tr>`;
  }

  function testPlanBar(req, plan) {
    if (!plan) return '';
    const plans = requirementTestPlans(req.id);
    return `<div class="test-plan-bar">
      <span class="test-plan-label">计划版本</span>
      <select class="select" data-action="test-plan-select" data-req="${esc(req.id)}" aria-label="切换 ${esc(req.id)} 的计划版本">
        ${plans.map((item) => `<option value="${item.id}" ${item.id === plan.id ? 'selected' : ''}>v${item.version} · ${item.status === 'warning' ? '解析失败' : item.status === 'superseded' ? '已归档' : '当前'}</option>`).join('')}
      </select>
      ${testPlanStatusPill(plan)}
      <span class="tag">${esc(plan.confirmation)}</span>
      <span class="test-plan-source">${testPlanSource(plan)}</span>
      <button class="card-link" type="button" data-action="test-artifact" data-id="${esc(plan.id)}" data-kind="plan">测试计划产物 →</button>
      <span class="test-plan-time">${esc(plan.generatedAt)}</span>
    </div>`;
  }

  function testRequirementCard({ req, plan, cases, coverage }) {
    const passRate = coverage && coverage.cases.length ? Math.round(((coverage.counts.通过 || 0) / coverage.cases.length) * 100) : 0;
    const summary = coverage && !coverage.unavailable
      ? `覆盖 ${coverage.covered}/${coverage.total} · ${coverage.cases.length} 条用例 · 通过率 ${passRate}%${coverage.counts.失败 ? ` · <b class="test-danger-text">${coverage.counts.失败} 失败</b>` : ''}`
      : '计划解析失败，无法计算覆盖';
    const warning = plan?.status === 'warning' ? `<div class="api-contract-alert test-parse-alert">
      <span class="api-contract-alert-icon">${icon('alert', 14)}</span>
      <div><b>计划产物解析失败</b><span>${esc(plan.parseNote)}</span></div>
      <button class="btn btn-ghost btn-sm" type="button" data-action="test-artifact" data-id="${esc(plan.id)}" data-kind="raw">查看产物 ${icon('external', 12)}</button>
    </div>` : '';
    const pageSize = 7;
    const totalPages = Math.max(1, Math.ceil(cases.length / pageSize));
    const currentPage = Math.min(Math.max(1, state.testCasePage || 1), totalPages);
    state.testCasePage = currentPage;
    const pageCases = cases.slice((currentPage - 1) * pageSize, currentPage * pageSize);
    const rows = pageCases.length
      ? pageCases.map((item) => testCaseRow(item, req)).join('')
      : `<tr><td colspan="6"><div class="empty-table">${plan?.status === 'warning' ? '产物未导入，暂无用例。' : '当前筛选下没有用例。'}</div></td></tr>`;
    return `<section class="card test-req-card">
      <div class="test-req-head">
        <div class="test-req-title">
          <button class="card-link" type="button" data-action="open-req" data-id="${esc(req.id)}">${esc(req.id)}</button>
          <b role="heading" aria-level="2">${esc(req.title)}</b>
          ${priorityPill(req.priority)}
          <span class="tag">${esc(req.status)}</span>
        </div>
        <div class="test-req-meta">
          <span class="test-coverage-text">${summary}</span>
          ${coverage && !coverage.unavailable ? `<span class="test-coverage-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${coverage.percent}" aria-label="验收覆盖 ${coverage.percent}%" title="验收覆盖 ${coverage.percent}%"><i aria-hidden="true" style="width:${coverage.percent}%"></i></span>` : ''}
        </div>
      </div>
      ${testPlanBar(req, plan)}
      ${warning}
      <div class="table-wrap flush"><table class="test-case-table">
        <thead><tr><th>用例</th><th>类型</th><th>验收条目</th><th>最新结果</th><th>环境</th><th></th></tr></thead>
        <tbody>${rows}</tbody>
      </table></div>
      ${testPager(currentPage, totalPages, 'test-case-page')}
    </section>`;
  }

  function testUnlinkedCard({ plan, cases }) {
    const pageSize = 7;
    const totalPages = Math.max(1, Math.ceil(cases.length / pageSize));
    const currentPage = Math.min(Math.max(1, state.testCasePage || 1), totalPages);
    state.testCasePage = currentPage;
    const pageCases = cases.slice((currentPage - 1) * pageSize, currentPage * pageSize);
    const rows = pageCases.length
      ? pageCases.map((item) => testCaseRow(item, null)).join('')
      : '<tr><td colspan="6"><div class="empty-table">当前筛选下没有未关联用例。</div></td></tr>';
    return `<section class="card test-req-card test-unlinked-card">
      <div class="test-req-head">
        <div class="test-req-title">
          <b role="heading" aria-level="2">未关联需求</b>
          <span class="tag">E2E</span>
          <span class="tag">${esc(plan?.label || '预览验证')}</span>
        </div>
        <div class="test-req-meta"><span class="test-coverage-text">不计入验收覆盖</span></div>
      </div>
      ${plan ? `<div class="test-plan-bar">
        ${testPlanStatusPill(plan)}
        ${testPlanSource(plan)}
        <button class="card-link" type="button" data-action="test-artifact" data-id="${esc(plan.id)}" data-kind="plan">测试计划产物 →</button>
        <span class="test-plan-time">${esc(plan.generatedAt)}</span>
      </div>` : ''}
      <div class="table-wrap flush"><table class="test-case-table">
        <thead><tr><th>用例</th><th>类型</th><th>验收条目</th><th>最新结果</th><th>环境</th><th></th></tr></thead>
        <tbody>${rows}</tbody>
      </table></div>
      ${testPager(currentPage, totalPages, 'test-case-page')}
    </section>`;
  }

  function testServiceCaseRow(item) {
    const req = requirementById(item.requirementId);
    const criteria = acceptanceCriteriaFor(req);
    const acs = (item.acIds || []).map((id) => `<span class="test-ac-chip">${esc(id)}</span>`).join(' ');
    return `<tr class="row-click test-case-row" data-action="open-test-case" data-id="${esc(item.id)}">
      <td><div class="test-case-title">${esc(item.title)}</div>${item.keyDerived ? '<span class="test-derived-key">身份为派生</span>' : ''}</td>
      <td>${testTypePill(item.type)}</td>
      <td>${req ? `<button class="card-link" type="button" data-action="open-req" data-id="${esc(req.id)}">${esc(req.id)}</button>` : '<span class="muted">未关联</span>'}</td>
      <td><div class="test-ac-chips">${acs || '<span class="muted">—</span>'}</div></td>
      <td>${testResultPill(item.result.status)}</td>
      <td><span class="tag">${esc(item.result.environment)}</span></td>
      <td><button class="card-link" type="button" data-action="open-test-case" data-id="${esc(item.id)}">详情 →</button></td>
    </tr>`;
  }

  function renderTestServiceView(groups) {
    const iterationId = testIterationIdForFilter();
    const warningPlans = projectTestPlans(currentProject().id).filter((plan) => plan.status === 'warning' && (!iterationId || plan.iterationId === iterationId));
    const warning = warningPlans.length ? `<div class="api-contract-alert test-parse-alert" style="margin:0 0 12px;">
      <span class="api-contract-alert-icon">${icon('alert', 14)}</span>
      <div><b>服务视图不包含解析失败的计划</b><span>${warningPlans.map((plan) => esc(plan.requirementId || '未关联')).join('、')} 的计划产物解析失败，相关用例未导入；请切回需求视图查看异常。</span></div>
      <button class="btn btn-ghost btn-sm" type="button" data-action="test-view" data-view="requirement">回到需求视图</button>
    </div>` : '';
    const buckets = new Map();
    groups.forEach((group) => {
      group.cases.forEach((item) => {
        const application = serviceApplication(item.serviceId);
        const appKey = application?.id || 'none';
        if (!buckets.has(appKey)) buckets.set(appKey, { application, services: new Map() });
        const serviceBucket = buckets.get(appKey).services;
        if (!serviceBucket.has(item.serviceId)) serviceBucket.set(item.serviceId, []);
        serviceBucket.get(item.serviceId).push(item);
      });
    });
    if (!buckets.size) return `${warning}<section class="card"><div class="card-body">${emptyTable('没有匹配的测试用例，请调整筛选条件。')}</div></section>`;
    return `${warning}${[...buckets.values()].map(({ application, services }) => `<section class="api-app-group">
      <div class="api-app-head"><b>${esc(application?.name || '未归属应用')}</b><span>${services.size} 个服务</span>${application?.description ? `<span class="api-app-desc">${esc(application.description)}</span>` : ''}</div>
      ${[...services.entries()].map(([serviceId, cases]) => {
        const service = appById(serviceId);
        return `<section class="card api-service-card">
          <div class="api-service-head">
            <span class="icon-tile">${icon('shield', 16)}</span>
            <div style="min-width:0;">
              <div class="card-title">${esc(serviceId)} <span class="tag">${esc(service?.lang || serviceMeta(serviceId)?.stack || '')}</span></div>
              <div class="card-sub">${esc(application?.name || '未归属应用')} · ${cases.length} 条用例</div>
            </div>
            <div class="api-service-meta"><span class="tag">${cases.filter((item) => item.result.status === '失败').length} 失败</span></div>
          </div>
          <div class="table-wrap flush"><table class="test-case-table">
            <thead><tr><th>用例</th><th>类型</th><th>需求</th><th>验收条目</th><th>最新结果</th><th>环境</th><th></th></tr></thead>
            <tbody>${cases.map((item) => testServiceCaseRow(item)).join('')}</tbody>
          </table></div>
        </section>`;
      }).join('')}
    </section>`).join('')}`;
  }

  function testNoPlanCatalogCard(req, coverage) {
    return `<section class="card test-req-card test-no-plan-card">
      <div class="test-req-head">
        <div class="test-req-title">
          <button class="card-link" type="button" data-action="open-req" data-id="${esc(req.id)}">${esc(req.id)}</button>
          <b role="heading" aria-level="2">${esc(req.title)}</b>
          ${priorityPill(req.priority)}
          <span class="tag">${esc(req.status)}</span>
        </div>
        <div class="test-req-meta"><span class="test-coverage-text">暂无测试计划 · ${coverage.total} 条验收条目未覆盖</span></div>
      </div>
      <div class="card-body">
        <div class="empty-table">该需求还没有生成的测试计划。测试生成或 E2E 报告导入后，用例会自动出现在这里。</div>
        <div class="flex" style="margin-top:10px;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-outline btn-sm" type="button" data-action="open-test-coverage-for-req" data-id="${esc(req.id)}">${icon('shield', 13)} 查看验收覆盖 →</button>
          <button class="btn btn-ghost btn-sm" type="button" data-action="open-req" data-id="${esc(req.id)}">打开需求</button>
        </div>
      </div>
    </section>`;
  }

  function renderTestCatalog(groups) {
    const project = currentProject();
    const caseFilterActive = !!(state.testSearch.trim() || state.testTypeFilter !== 'all' || state.testResultFilter !== 'all' || state.testAppFilter !== 'all' || state.testServiceFilter !== 'all');
    const selectedRequirementMode = state.testRequirementFilter !== 'all';
    const totalCases = groups.reduce((sum, group) => sum + group.cases.length, 0);
    if (!groups.length || (totalCases === 0 && caseFilterActive && !selectedRequirementMode)) {
      const iterationId = testIterationIdForFilter();
      const projectPlans = projectTestPlans(project.id);
      const scopedPlans = projectPlans.filter((plan) => !iterationId || plan.iterationId === iterationId);
      const scopedCases = projectTestCases(project.id).filter((item) => !iterationId || item.iterationId === iterationId);
      if (!scopedPlans.length) {
        const action = projectPlans.length
          ? '<button class="btn btn-outline btn-sm" type="button" data-action="test-iteration-all">查看全部迭代</button>'
          : '<button class="btn btn-outline btn-sm" type="button" data-action="nav" data-route="#/requirements">打开需求管理</button>';
        return testEmptyState('当前迭代暂无测试计划。等待测试生成或 E2E 报告导入。', action);
      }
      if (!scopedCases.length) {
        return testEmptyState('当前迭代暂未导入测试用例。', '<button class="btn btn-outline btn-sm" type="button" data-action="test-tab" data-tab="coverage">查看验收覆盖</button>');
      }
      return testEmptyState('没有匹配的测试用例，请调整筛选条件。', '<button class="btn btn-outline btn-sm" type="button" data-action="test-reset-filters">清除筛选</button>');
    }
    const selected = selectedTestGroup(groups);
    if (!selected) return testEmptyState('当前筛选下没有可展示的测试用例。', '');
    const detail = selected.noPlan
      ? testNoPlanCatalogCard(selected.req, selected.coverage)
      : (selected.req ? testRequirementCard(selected) : testUnlinkedCard(selected));
    const serviceMode = state.testView === 'service' && !selected.noPlan && selected.plan?.status !== 'warning';
    const detailHtml = serviceMode ? renderTestServiceView([selected]) : detail;
    return `<div class="test-master-detail"><aside class="test-index" aria-label="需求索引">${testIndex(groups, selected)}</aside><div class="test-detail-pane">${detailHtml}</div></div>`;
  }

  function testCoverageGroups(project = currentProject()) {
    const iterationId = testIterationIdForFilter();
    const requirements = iterationId ? iterationRequirements(iterationId) : projectRequirements(project.id);
    const groups = [];
    requirements.forEach((req) => {
      const plan = selectedTestPlan(req.id);
      const coverage = plan ? testPlanCoverage(plan) : testNoPlanCoverage(req);
      if (state.testAppFilter !== 'all' || state.testServiceFilter !== 'all') {
        const matches = coverage.cases.some((item) => {
          if (state.testAppFilter !== 'all' && serviceApplication(item.serviceId)?.id !== state.testAppFilter) return false;
          if (state.testServiceFilter !== 'all' && item.serviceId !== state.testServiceFilter) return false;
          return true;
        });
        if (!matches) return;
      }
      groups.push({ req, plan, coverage, cases: coverage.cases, noPlan: !plan });
    });
    groups.sort((a, b) => a.req.id.localeCompare(b.req.id));
    return groups;
  }

  function testCoverageCard({ req, plan, coverage }) {
    const historical = plan?.status === 'superseded';
    const warningCounted = !requirementTestPlans(req.id).some((item) => item.status === 'current');
    const warningScope = warningCounted ? `该计划 ${coverage.total} 条验收条目按未覆盖计入汇总。` : '该计划未计入当前有效计划汇总。';
    const summary = coverage.unavailable
      ? `计划解析失败 · ${warningCounted ? `${coverage.total} 条验收条目按未覆盖计入` : '未计入当前汇总'}`
      : `${historical ? '历史版本 · ' : ''}覆盖 ${coverage.covered}/${coverage.total} · ${coverage.percent}%`;
    const warning = plan.status === 'warning'
      ? `<div class="api-contract-alert test-parse-alert"><span class="api-contract-alert-icon">${icon('alert', 14)}</span><div><b>计划产物解析失败</b><span>${esc(plan.parseNote)} ${esc(warningScope)}</span></div><button class="btn btn-ghost btn-sm" type="button" data-action="test-artifact" data-id="${esc(plan.id)}" data-kind="raw">查看产物 ${icon('external', 12)}</button></div>`
      : '';
    const historyNote = historical ? `<div class="test-history-note">${icon('clock', 12)} 历史版本视图：不计入上方当前计划汇总。</div>` : '';
    const rows = coverage.unavailable ? '' : coverage.rows.map((row) => `<tr class="test-ac-row ${row.covered ? '' : 'test-ac-uncovered'}">
      <td><div class="test-ac-id">${esc(row.ac.id)}</div><div class="test-ac-text">${esc(row.ac.text)}</div></td>
      <td><div class="test-ac-chips">${row.linked.length ? row.linked.map((item) => `<button class="api-rel-chip" type="button" data-action="open-test-case" data-id="${esc(item.id)}">${esc(item.title)} · ${esc(item.result.status)}</button>`).join('') : '<span class="muted">—</span>'}</div></td>
      <td>${row.covered ? testResultPill(row.result) : '<span class="pill danger">未覆盖</span>'}</td>
      <td>${row.covered ? '<span class="pill success">已覆盖</span>' : '<span class="pill danger">未覆盖</span>'}</td>
    </tr>`).join('');
    return `<section class="card test-coverage-card">
      <div class="test-req-head">
        <div class="test-req-title">
          <button class="card-link" type="button" data-action="open-req" data-id="${esc(req.id)}">${esc(req.id)}</button>
          <b role="heading" aria-level="2">${esc(req.title)}</b>
          ${priorityPill(req.priority)}
          <span class="tag">${esc(req.status)}</span>
        </div>
        <div class="test-req-meta">
          <span class="test-coverage-text">${summary}</span>
          ${coverage.unavailable ? '' : `<span class="test-coverage-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${coverage.percent}" aria-label="验收覆盖 ${coverage.percent}%" title="验收覆盖 ${coverage.percent}%"><i aria-hidden="true" style="width:${coverage.percent}%"></i></span>`}
        </div>
      </div>
      <div class="test-plan-bar">
        <span class="test-plan-label">计划版本</span>
        <select class="select" data-action="test-plan-select" data-req="${esc(req.id)}" aria-label="切换 ${esc(req.id)} 的计划版本">
          ${requirementTestPlans(req.id).map((item) => `<option value="${item.id}" ${item.id === plan.id ? 'selected' : ''}>v${item.version} · ${item.status === 'warning' ? '解析失败' : item.status === 'superseded' ? '已归档' : '当前'}</option>`).join('')}
        </select>
        ${testPlanStatusPill(plan)}
        ${testPlanSource(plan)}
        <button class="card-link" type="button" data-action="test-artifact" data-id="${esc(plan.id)}" data-kind="plan">测试计划产物 →</button>
      </div>
      ${warning}
      ${historyNote}
      ${coverage.unavailable ? '' : `<div class="table-wrap flush"><table class="test-coverage-table">
        <thead><tr><th>验收条目</th><th>覆盖用例</th><th>最新结果</th><th>状态</th></tr></thead>
        <tbody>${rows}</tbody>
      </table></div>`}
    </section>`;
  }

  function testCoverageNoPlanCard({ req, coverage }) {
    const rows = coverage.rows.map((row) => `<tr class="test-ac-row test-ac-uncovered">
      <td><div class="test-ac-id">${esc(row.ac.id)}</div><div class="test-ac-text">${esc(row.ac.text)}</div></td>
      <td><span class="muted">—</span></td>
      <td><span class="pill danger">未覆盖</span></td>
      <td><span class="pill danger">未覆盖</span></td>
    </tr>`).join('');
    return `<section class="card test-coverage-card test-no-plan-card">
      <div class="test-req-head">
        <div class="test-req-title">
          <button class="card-link" type="button" data-action="open-req" data-id="${esc(req.id)}">${esc(req.id)}</button>
          <b role="heading" aria-level="2">${esc(req.title)}</b>
          ${priorityPill(req.priority)}
          <span class="tag">${esc(req.status)}</span>
        </div>
        <div class="test-req-meta"><span class="test-coverage-text">暂无测试计划 · 0/${coverage.total} 验收条目覆盖</span></div>
      </div>
      <div class="test-plan-bar">${icon('alert', 12)} 该需求暂无生成的测试计划；以下验收条目按未覆盖计入当前迭代汇总。<button class="card-link" type="button" data-action="open-req" data-id="${esc(req.id)}">打开需求 →</button></div>
      <div class="table-wrap flush"><table class="test-coverage-table">
        <thead><tr><th>验收条目</th><th>覆盖用例</th><th>最新结果</th><th>状态</th></tr></thead>
        <tbody>${rows || `<tr><td colspan="4"><div class="empty-table">该需求暂无验收条目。</div></td></tr>`}</tbody>
      </table></div>
    </section>`;
  }

  function renderTestCoverage(project) {
    const stats = testProjectStats(project.id, testIterationIdForFilter());
    const groups = testCoverageGroups(project);
    const coverageIterationId = testIterationIdForFilter();
    const unlinkedCases = projectTestCases(project.id).filter((item) => !item.requirementId && (!coverageIterationId || item.iterationId === coverageIterationId)).length;
    const scopeNote = (state.testAppFilter !== 'all' || state.testServiceFilter !== 'all') ? ' 当前应用 / 服务筛选仅用于定位需求，覆盖仍按需求全量计算。' : '';
    const hiddenFilterNote = (state.testSearch.trim() || state.testTypeFilter !== 'all' || state.testResultFilter !== 'all') ? ' 搜索 / 类型 / 结果筛选只作用于用例目录，不影响覆盖统计。' : '';
    const note = `<div class="test-coverage-note">${icon('shield', 12)} 覆盖口径：按当前迭代全部有效验收条目统计；历史版本与未关联 E2E 用例不计入；无执行结果计为未执行，不计为通过。暂无测试计划的需求按 0/N 计入；解析失败的计划按未覆盖计入。未关联 E2E 用例 ${unlinkedCases} 条，可在「用例目录」查看。${scopeNote}${hiddenFilterNote}</div>`;
    if (state.testRequirementFilter === 'unlinked') {
      return `${note}${testEmptyState('未关联 E2E 用例不计入验收覆盖，请在「用例目录」的未关联分组查看。', '<button class="btn btn-outline btn-sm" type="button" data-action="open-test-for-req" data-id="unlinked">查看未关联用例</button>')}`;
    }
    if (!groups.length) {
      const message = stats.requirementCount ? '当前筛选下没有可计算的验收覆盖。' : '当前迭代暂无需求或验收条目。';
      const action = testActiveFilters(project).length
        ? '<button class="btn btn-outline btn-sm" type="button" data-action="test-reset-filters">清除筛选</button>'
        : '<button class="btn btn-outline btn-sm" type="button" data-action="nav" data-route="#/requirements">打开需求管理</button>';
      return `${note}${testEmptyState(message, action)}`;
    }
    const selected = selectedTestGroup(groups);
    if (!selected) return `${note}${testEmptyState('当前筛选下没有可计算的验收覆盖。', '')}`;
    const detail = selected.noPlan ? testCoverageNoPlanCard(selected) : testCoverageCard(selected);
    return `${note}<div class="test-master-detail"><aside class="test-index" aria-label="需求索引">${testIndex(groups, selected)}</aside><div class="test-detail-pane">${detail}</div></div>`;
  }

  function renderTests() {
    const project = currentProject();
    const coverageTab = isTestCoverageRoute();
    state.testTab = coverageTab ? 'coverage' : 'catalog';
    const stats = testProjectStats(project.id, testIterationIdForFilter());
    const title = coverageTab ? '验收覆盖' : '测试用例目录';
    const tabs = testTabs(stats);
    const panelId = coverageTab ? 'test-tab-coverage' : 'test-tab-catalog';
    let panel;
    if (coverageTab) {
      panel = `${testKpiGrid(stats, true)}${testToolbar(project, null, true)}${testFilterSummary(project, true)}${renderTestCoverage(project)}`;
    } else {
      const groups = buildTestGroups(project);
      const count = groups.reduce((sum, group) => sum + group.cases.length, 0);
      panel = `${testKpiGrid(stats)}${testToolbar(project, count)}${testFilterSummary(project)}${renderTestCatalog(groups)}`;
    }
    return `<div class="test-page"><h1 class="sr-only">${esc(title)}</h1>${tabs}<div id="test-panel" class="test-tab-panel" role="tabpanel" aria-labelledby="${panelId}" tabindex="0">${panel}</div></div>`;
  }

  function testCaseDefinitionCard(item) {
    const stepList = item.steps.length
      ? `<ol class="test-step-list">${item.steps.map((step) => `<li>${esc(step)}</li>`).join('')}</ol>`
      : detailEmpty(item.type === '单元' || item.type === '集成' ? '该类型用例以代码断言为准，不展示步骤。' : '未提供步骤。');
    return detailCard('用例定义', `${esc(item.type)} · ${esc(item.priority)}`, `
      <div class="test-detail-field"><div class="meta-label">前置条件</div><div class="test-detail-text">${esc(item.precondition || '—')}</div></div>
      <div class="test-detail-field"><div class="meta-label">步骤</div>${stepList}</div>
      <div class="test-detail-field"><div class="meta-label">预期结果</div><div class="test-detail-text">${esc(item.expected || '—')}</div></div>
      <div class="test-detail-field"><div class="meta-label">代码引用</div><code class="api-code">${esc(item.codeRef || '—')}</code></div>`);
  }

  function testCaseResultCard(item) {
    const result = item.result;
    return detailCard('最新执行结果', 'P0 只展示最新一次 · 执行历史 P1', `
      <div class="meta-grid">
        <div class="meta-item"><div class="meta-label">耗时</div><div class="meta-value">${esc(result.duration)}</div></div>
        <div class="meta-item"><div class="meta-label">环境</div><div class="meta-value"><span class="tag">${esc(result.environment)}</span></div></div>
        <div class="meta-item"><div class="meta-label">执行时间</div><div class="meta-value">${esc(result.at)}</div></div>
      </div>
      ${result.error ? `<div class="test-error-block">${icon('alert', 14)} ${esc(result.error)}</div>` : ''}`, testResultPill(result.status));
  }

  function testCaseAcCard(item, req) {
    const criteria = acceptanceCriteriaFor(req);
    const rows = (item.acIds || []).map((id) => {
      const ac = criteria.find((entry) => entry.id === id);
      return `<div class="test-ac-link"><span class="test-ac-chip">${esc(id)}</span><span>${esc(ac?.text || '验收条目不存在')}</span></div>`;
    }).join('');
    return detailCard('验收关联', req ? `${esc(req.id)} · ${esc(req.title)}` : '未关联需求', rows || detailEmpty('该用例未关联验收条目。'), req ? `<button class="card-link" type="button" data-action="open-req" data-id="${esc(req.id)}">打开需求 →</button>` : '');
  }

  function testCaseVersionCard(item, plan) {
    const versions = TEST_CASES.filter((entry) => entry.caseKey === item.caseKey).length;
    return detailCard('版本与来源', '计划版本与用例身份', `<div class="api-rel-groups">
      <div class="api-rel-group"><div class="meta-label">用例身份</div><div class="api-rel-value"><code class="api-code">${esc(item.caseKey)}</code> · 跨 ${versions} 个计划版本出现${item.keyDerived ? ' · <span class="tag">身份为派生</span>' : ''}</div></div>
      <div class="api-rel-group"><div class="meta-label">计划版本</div><div class="api-rel-value">${plan ? `<span class="tag">${esc(plan.id)}</span> v${plan.version} · ${esc(plan.confirmation)} · ${esc(plan.generatedAt)}` : '—'}</div></div>
      <div class="api-rel-group"><div class="meta-label">计划状态</div><div class="api-rel-value">${plan ? testPlanStatusPill(plan) : '<span class="muted">—</span>'}</div></div>
    </div>`);
  }

  function testCaseRelatedCard(item) {
    const task = testSourceTask(item);
    const mr = item.mrId ? MRS.find((entry) => entry.id === item.mrId) : null;
    const run = item.pipelineRunId ? pipelineRunById(item.pipelineRunId) : null;
    return detailCard('关联交付', '来源任务、MR 与流水线', `<div class="api-rel-groups">
      <div class="api-rel-group"><div class="meta-label">来源任务</div><div class="api-rel-list">${task ? `<button class="api-rel-chip" type="button" data-action="open-task-page" data-id="${esc(task.id)}">${esc(task.id)} · ${esc(task.title)}</button>` : (item.sourceTaskId ? `<span class="tag">${esc(item.sourceTaskId)} · 已归档</span>` : '<span class="muted">—</span>')}${task ? `<button class="api-rel-chip" type="button" data-action="open-trace" data-id="${esc(task.id)}">执行记录</button>` : ''}</div></div>
      <div class="api-rel-group"><div class="meta-label">代码与流水线</div><div class="api-rel-list">
        ${item.codeRef ? `<button class="api-rel-chip" type="button" data-action="test-open-code" data-id="${esc(item.id)}">${icon('code', 11)} ${esc(item.codeRef)}</button>` : '<span class="muted">—</span>'}
        ${mr ? `<button class="api-rel-chip" type="button" data-action="open-mr-page" data-repo="${esc(mr.repoId)}" data-id="${esc(mr.id)}">${esc(mr.id)} · ${esc(mr.title)}</button>` : ''}
        ${run ? `<button class="api-rel-chip" type="button" data-action="open-pipeline-run" data-id="${esc(run.id)}">${esc(run.id)} · ${esc(run.status)}</button>` : ''}
      </div></div>
    </div>`);
  }

  function testCaseEvidenceCard(item) {
    const evidence = item.result.evidence || [];
    return detailCard('证据', '截图 / Trace / 日志 · 继承项目权限', evidence.length ? `<div class="test-evidence-list">${evidence.map((entry) => `<button class="test-evidence-item" type="button" data-action="test-evidence" data-id="${esc(item.id)}">${icon(entry.kind === 'screenshot' ? 'file' : 'terminal', 15)}<span><b>${esc(entry.label)}</b><small>${esc(entry.ref)}</small></span></button>`).join('')}</div>` : detailEmpty('该用例没有证据。'), `<span class="tag">${evidence.length} 项</span>`);
  }

  function renderTestCaseDetail(caseId, projectId = null) {
    const item = testCaseById(caseId);
    if (!item || (projectId && item.projectId !== projectId)) {
      return `<div class="test-case-detail detail-page"><button class="task-back" type="button" data-action="back-test-list">← 返回测试用例目录</button><div class="empty"><div class="empty-icon">${icon('shield', 30)}</div><h2>用例不存在</h2><p>该用例可能已被移除或链接已失效。</p><button class="btn btn-primary" type="button" data-action="back-test-list">返回测试用例目录</button></div></div>`;
    }
    const req = requirementById(item.requirementId);
    const plan = testPlanById(item.planId);
    const task = testSourceTask(item);
    const evidence = item.result.evidence || [];
    const main = `${testCaseDefinitionCard(item)}
      ${testCaseResultCard(item)}
      ${testCaseEvidenceCard(item)}`;
    const rail = `${testCaseAcCard(item, req)}
      ${testCaseVersionCard(item, plan)}
      ${testCaseRelatedCard(item)}`;
    return `<div class="test-case-detail detail-page">
      <button class="task-back" type="button" data-action="back-test-list">← 返回测试用例目录</button>
      <div class="api-detail-head test-detail-hero">
        <div class="api-detail-title">
          ${testTypePill(item.type)}
          <h1 class="test-detail-title">${esc(item.title)}</h1>
          ${testResultPill(item.result.status)}
          ${priorityPill(item.priority)}
        </div>
        <div class="api-detail-summary">${esc(item.expected)}</div>
        <div class="api-detail-meta">
          <span>${icon('layers', 12)} ${req ? `${esc(req.id)} · ${esc(req.title)}` : '未关联需求'}</span>
        </div>
        <div class="test-detail-identity"><span class="test-ac-chip">${esc(item.caseKey)}</span>${item.keyDerived ? '<span class="tag">身份为派生</span>' : ''}<span class="test-summary-meta">用例身份 · 跨 ${TEST_CASES.filter((entry) => entry.caseKey === item.caseKey).length} 个计划版本</span></div>
        <div class="api-detail-actions">
          <button class="btn btn-outline" type="button" data-action="test-evidence" data-id="${esc(item.id)}">${icon('file', 14)} 查看证据</button>
          <button class="btn btn-ghost" type="button" data-action="test-copy-link" data-id="${esc(item.id)}">${icon('external', 14)} 复制链接</button>
          ${task ? `<button class="btn btn-ghost" type="button" data-action="open-task-page" data-id="${esc(task.id)}">${icon('bot', 14)} 打开来源任务</button>` : ''}
          ${task ? `<button class="btn btn-ghost" type="button" data-action="open-trace" data-id="${esc(task.id)}">${icon('chart', 14)} 执行记录</button>` : ''}
        </div>
      </div>
      ${detailSummary([
        { label: '执行环境', value: `<span class="tag">${esc(item.result.environment)}</span>` },
        { label: '最近执行', value: esc(item.result.at) },
        { label: '证据项', value: String(evidence.length), meta: evidence.length ? '截图 / Trace / 日志' : '无证据' },
        { label: '验收条目', value: String((item.acIds || []).length), meta: req ? esc(req.id) : '未关联' }
      ])}
      ${detailWorkspace(main, rail)}
    </div>`;
  }

  function openTestArtifactDrawer(planId, kind = 'plan') {
    const plan = testPlanById(planId);
    if (!plan) return;
    const coverage = testPlanCoverage(plan);
    const cases = testCasesForPlan(plan.id);
    let title = '测试计划产物';
    let sub = plan.label || plan.id;
    let body = '';
    if (kind === 'raw') {
      title = '用例产物';
      sub = `${plan.id} · test-cases.json`;
      const preview = cases.slice(0, 3).map((item) => ({
        case_key: item.caseKey,
        title: item.title,
        type: item.type,
        ac_ids: item.acIds,
        result: { status: item.result.status, duration: item.result.duration, environment: item.result.environment }
      }));
      body = `<div class="drawer-section"><div class="drawer-section-title">解析状态</div>${plan.status === 'warning' ? `<div class="test-error-block">${esc(plan.parseNote)}</div>` : `<div class="release-note">已导入 ${cases.length} 条用例；schema_version 1.0；产物 sha256 已记录。</div>`}</div>
        <div class="drawer-section"><div class="drawer-section-title">内容预览</div><div class="schema-block"><div class="schema-block-head">${icon('code', 13)} test-cases.json</div><pre>${esc(JSON.stringify({ schema_version: '1.0', plan: plan.id, cases: preview, execution: { environment: cases[0]?.result.environment || '—', results: cases.slice(0, 3).map((item) => ({ case_key: item.caseKey, status: item.result.status })) } }, null, 2))}</pre></div></div>`;
    } else if (kind === 'coverage') {
      title = '覆盖报告';
      sub = `${plan.id} · coverage.html`;
      body = plan.status === 'warning'
        ? `<div class="drawer-section"><div class="test-error-block">${esc(plan.parseNote)}</div></div>`
        : (!plan.artifact.coverage
          ? `<div class="drawer-section"><div class="empty-table">该计划没有代码覆盖率报告。</div></div>`
          : `<div class="drawer-section"><div class="meta-grid">
        <div class="meta-item"><div class="meta-label">验收覆盖</div><div class="meta-value">${coverage.covered}/${coverage.total} · ${coverage.percent}%</div></div>
        <div class="meta-item"><div class="meta-label">用例</div><div class="meta-value">${cases.length} 条</div></div>
        <div class="meta-item"><div class="meta-label">通过</div><div class="meta-value">${coverage.counts.通过 || 0}</div></div>
        <div class="meta-item"><div class="meta-label">失败</div><div class="meta-value">${coverage.counts.失败 || 0}</div></div>
      </div></div>
      <div class="drawer-section"><div class="drawer-section-title">代码覆盖率（P1）</div><div class="release-note">代码覆盖率报告作为计划产物链接展示；本子系统 P0 不将其纳入验收覆盖指标。</div></div>`);
    } else {
      body = `<div class="drawer-section"><div class="meta-grid">
        <div class="meta-item"><div class="meta-label">计划版本</div><div class="meta-value">v${plan.version} · ${esc(plan.id)}</div></div>
        <div class="meta-item"><div class="meta-label">来源任务</div><div class="meta-value">${testPlanSource(plan)}</div></div>
        <div class="meta-item"><div class="meta-label">生成时间</div><div class="meta-value">${esc(plan.generatedAt)}</div></div>
        <div class="meta-item"><div class="meta-label">确认状态</div><div class="meta-value">${esc(plan.confirmation)}</div></div>
        <div class="meta-item"><div class="meta-label">解析状态</div><div class="meta-value">${testPlanStatusPill(plan)}</div></div>
        <div class="meta-item"><div class="meta-label">用例</div><div class="meta-value">${cases.length} 条</div></div>
      </div></div>
      ${plan.status === 'warning' ? `<div class="drawer-section"><div class="test-error-block">${esc(plan.parseNote)}</div></div>` : ''}
      <div class="drawer-section"><div class="drawer-section-title">计划范围</div><div class="release-note">${esc(plan.label || plan.id)} · 覆盖需求 ${plan.requirementId ? esc(plan.requirementId) : '未关联'}；验收条目 ${coverage.total} 条；计划确认仍由 Agent 任务承担。</div></div>
      <div class="drawer-section"><div class="drawer-section-title">产物</div><div class="test-artifact-list">
        <button class="test-artifact-item" type="button" data-action="test-artifact" data-id="${esc(plan.id)}" data-kind="raw">${icon('file', 14)} <span><b>test-cases.json</b><small>${esc(plan.artifact.raw)} · sha256 已记录</small></span></button>
        ${plan.artifact.coverage ? `<button class="test-artifact-item" type="button" data-action="test-artifact" data-id="${esc(plan.id)}" data-kind="coverage">${icon('chart', 14)} <span><b>${esc(plan.artifact.coverage)}</b><small>代码覆盖率报告 · P1 摘要</small></span></button>` : '<div class="empty-table">该计划没有代码覆盖率报告。</div>'}
        <button class="test-artifact-item" type="button" data-action="test-open-plan-doc" data-id="${esc(plan.id)}">${icon('file', 14)} <span><b>${esc(plan.artifact.plan || 'test-plan.md')}</b><small>测试计划文档</small></span></button>
      </div></div>`;
    }
    openPanel({
      title, sub, body, wide: true,
      footer: `<button class="btn btn-outline" type="button" data-action="close-overlay">关闭</button><button class="btn btn-primary" type="button" data-action="open-test-plan-from-artifact" data-req="${esc(plan.requirementId || '')}" data-plan="${esc(plan.id)}">查看用例目录 →</button>`
    });
  }

  function openTestCaseEvidence(caseId) {
    const item = testCaseById(caseId);
    if (!item) return;
    const evidence = item.result.evidence || [];
    const body = `<div class="drawer-section"><div class="flex" style="flex-wrap:wrap;gap:6px;">${testTypePill(item.type)}${testResultPill(item.result.status)}<span class="tag">${esc(item.result.environment)}</span><span class="tag">${esc(item.result.at)}</span></div><p style="margin-top:10px;font-size:12.5px;line-height:1.7;color:var(--text-2);">${esc(item.result.error || '该用例没有错误摘要。')}</p></div>
      ${evidence.length ? evidence.map((entry) => `<div class="drawer-section"><div class="drawer-section-title">${esc(entry.label)}</div>${entry.kind === 'screenshot' ? `<div class="test-evidence-shot">${icon('file', 22)}<span>截图预览（演示占位）</span></div>` : `<div class="log-block">${esc(entry.label)}\n${esc(entry.ref)}\n\n演示环境：证据对象受项目权限约束，不生成公开链接。`}</div>}<div class="test-case-sub">${esc(entry.ref)}</div></div>`).join('') : emptyTable('该用例没有证据。')}`;
    openPanel({
      title: '执行证据', sub: `${item.id} · ${item.title}`, body, wide: true,
      footer: `<button class="btn btn-primary" type="button" data-action="close-overlay">关闭</button>`
    });
  }

  function openTestForRequirement(reqId) {
    state.testTab = 'catalog';
    state.testRequirementFilter = reqId || 'all';
    closeOverlay();
    navigate('#/tests');
    renderMain();
  }

  function openTestCoverageForRequirement(reqId) {
    state.testTab = 'coverage';
    state.testRequirementFilter = reqId || 'all';
    closeOverlay();
    navigate('#/tests/coverage');
    renderMain();
  }

  function openTestPlanFromArtifact(reqId, planId) {
    state.testTab = 'catalog';
    state.testRequirementFilter = reqId || 'unlinked';
    if (reqId && planId) state.testPlanSelections[reqId] = planId;
    closeOverlay();
    navigate('#/tests');
    renderMain();
  }

  /* ---------------- pages: capabilities ---------------- */
  function renderCapabilities() {
    const caps = CAPABILITIES.filter((cap) => {
      const matchesSearch = !state.capSearch || `${cap.name} ${cap.tool} ${cap.owner}`.toLowerCase().includes(state.capSearch.toLowerCase());
      const matchesRisk = state.capRisk === 'all' || cap.risk === state.capRisk;
      return matchesSearch && matchesRisk;
    });
    return `
      <h1 class="sr-only">能力目录</h1>${listToolbar('', `<span class="policy-pill">${icon('cap', 12)} 策略版本 v${state.policyVersion}</span><button class="btn btn-outline" type="button" data-action="refresh-policy">${icon('refresh', 14)} 刷新策略</button>`)}
      <div class="kpi-grid">
        ${kpi('能力总数', String(CAPABILITIES.length), '全部为平台内置', { icon: 'cap', hero: true })}
        ${kpi('REST 暴露', String(CAPABILITIES.filter((cap) => cap.rest).length), '北向 REST', { icon: 'code' })}
        ${kpi('MCP 暴露', String(CAPABILITIES.filter((cap) => cap.mcp).length), '供 Agent 调用', { icon: 'bot' })}
        ${kpi('24h 调用', '29.4k', 'p95 均值 74ms', { icon: 'chart' })}
      </div>
      <section class="card">
        <div class="card-body" style="padding-bottom:12px;">
          <div class="flex" style="flex-wrap:wrap;margin-bottom:12px;">
            <input id="cap-search" class="input" style="max-width:280px;" value="${esc(state.capSearch)}" placeholder="搜索能力名称、工具名、所属服务..." data-action="cap-search" aria-label="搜索能力">
            <div class="chips" style="margin-left:auto;">
              ${[{ id: 'all', label: '全部风险' }, { id: '低', label: '低' }, { id: '中', label: '中' }, { id: '高', label: '高' }].map((item) => `<button class="chip ${state.capRisk === item.id ? 'active' : ''}" type="button" data-action="cap-risk" data-risk="${item.id}">${item.label}</button>`).join('')}
            </div>
          </div>
          <div class="table-wrap"><table>
            <thead><tr><th>能力</th><th>所属服务</th><th>风险</th><th>REST</th><th>MCP</th><th>24h 调用</th><th>p95</th><th>版本</th></tr></thead>
            <tbody>
              ${caps.map((cap) => `<tr class="row-click" data-action="open-cap" data-id="${cap.id}" tabindex="0">
                <td><div class="cap-name"><b>${esc(cap.name)}</b><small>${esc(cap.tool)} · ${esc(cap.method)} ${esc(cap.path)}</small></div></td>
                <td>${esc(cap.owner)}</td>
                <td>${riskPill(cap.risk)}</td>
                <td><label class="switch" title="REST 开关"><input type="checkbox" ${cap.rest ? 'checked' : ''} data-action="toggle-rest" data-id="${cap.id}"><span class="switch-track"><span class="switch-thumb"></span></span></label></td>
                <td><label class="switch" title="MCP 开关"><input type="checkbox" ${cap.mcp ? 'checked' : ''} data-action="toggle-mcp" data-id="${cap.id}"><span class="switch-track"><span class="switch-thumb"></span></span></label></td>
                <td>${esc(cap.calls)}</td>
                <td>${esc(cap.p95)}</td>
                <td><span class="tag">${esc(cap.version)}</span></td>
              </tr>`).join('')}
            </tbody>
          </table></div>
        </div>
      </section>
    `;
  }

  function renderMcpTest() {
    const mcpCaps = CAPABILITIES.filter((cap) => cap.mcp);
    const requested = capabilityById(state.mcpTool);
    const selected = requested && requested.mcp ? requested : mcpCaps[0];
    const example = selected ? JSON.stringify(selected.example, null, 2) : '{}';
    return `
      <h1 class="sr-only">MCP 测试</h1>${listToolbar('', `<span class="policy-pill">${icon('cap', 12)} 策略版本 v${state.policyVersion}</span>`)}
      <div class="mcp-grid">
        <section class="card">
          <div class="card-head"><div><div class="card-title">测试请求</div><div class="card-sub">选择 MCP 工具并传入 JSON 参数</div></div></div>
          <div class="card-body">
            <form data-form="mcp-test" id="mcp-form">
              <div class="field">
                <label for="mcp-tool">MCP 工具</label>
                <select id="mcp-tool" name="tool" class="select" data-action="mcp-tool-change">
                  ${mcpCaps.map((cap) => `<option value="${cap.id}" ${selected && cap.id === selected.id ? 'selected' : ''}>${esc(cap.name)} · ${esc(cap.tool)}</option>`).join('')}
                </select>
              </div>
              <div class="field">
                <label for="mcp-args">参数（JSON）</label>
                <textarea id="mcp-args" name="args" class="textarea" style="min-height:190px;font-family:var(--mono);font-size:11px;">${esc(example)}</textarea>
                <div class="form-hint">工具：${esc(selected ? selected.tool : '—')} · Scope：${esc(selected ? selected.scopes.join(', ') : '—')} · 限流：${esc(selected ? selected.rateLimit : '—')}</div>
              </div>
              <div class="flex" style="margin-top:14px;">
                <span class="pill info no-dot">dry-run</span>
                <button class="btn btn-primary" type="submit" style="margin-left:auto;">${icon('play', 13)} 发送测试</button>
              </div>
            </form>
          </div>
        </section>
        <section class="card mcp-result">
          <div class="card-head"><div><div class="card-title">响应</div><div class="card-sub">网关内处理，包含 Schema 与权限校验</div></div><div class="card-actions"><span id="mcp-response-status" class="mcp-status idle">未请求</span></div></div>
          <div class="card-body" id="mcp-response">
            <div class="empty-table">选择工具并发送测试请求，响应会显示在这里。</div>
          </div>
        </section>
      </div>
      <div class="grid grid-2" style="margin-top:16px;">
        ${card('请求 Schema', '由 CapManager 维护', `<div class="schema-block"><div class="schema-block-head">${icon('code', 13)} JSON Schema</div><pre>${esc(selected ? JSON.stringify(selected.schema, null, 2) : '{}')}</pre></div>`)}
        ${card('安全提示', 'MCP 调用的边界', `<div class="gate-list">
          <div class="gate-item ok"><span class="gate-icon">${icon('check', 12)}</span><div><b>工具白名单</b><small>只允许已启用 MCP 的能力</small></div></div>
          <div class="gate-item ok"><span class="gate-icon">${icon('check', 12)}</span><div><b>任务令牌 scope</b><small>每次调用校验 project、task 与能力 scope</small></div></div>
          <div class="gate-item warn"><span class="gate-icon">${icon('alert', 12)}</span><div><b>高风险工具</b><small>prod 写、凭据、外部副作用类工具必须人工审批</small></div></div>
        </div>`)}
      </div>
    `;
  }

  function renderCapAudit() {
    return `
      <h1 class="sr-only">策略与审计</h1>${listToolbar('', `<button class="btn btn-outline" type="button" data-action="toast" data-msg="已导出能力审计（演示）">${icon('external', 14)} 导出</button>`)}
      <div class="grid grid-main">
        <section class="card"><div class="card-body" style="padding-top:12px;">
          <div class="table-wrap"><table>
            <thead><tr><th>时间</th><th>操作人</th><th>能力</th><th>变更</th><th>策略版本</th><th>结果</th><th></th></tr></thead>
            <tbody>${CAP_AUDIT.map((item) => `<tr>
              <td class="nowrap">${esc(item.time)}</td><td>${esc(item.actor)}</td><td><span class="tag">${esc(item.capability)}</span></td><td>${esc(item.change)}</td><td>${esc(item.version)}</td><td>${pill(item.result)}</td>
              <td><button class="btn btn-ghost btn-xs" type="button" data-action="toast" data-msg="演示：将回滚到 ${esc(item.version)}">回滚</button></td>
            </tr>`).join('')}</tbody>
          </table></div>
        </div></section>
        ${card('热加载状态', 'UniGateway 策略快照', `<div class="gate-list">
          <div class="gate-item ok"><span class="gate-icon">${icon('check', 12)}</span><div><b>策略版本 v${state.policyVersion}</b><small>所有网关副本已收敛</small></div></div>
          <div class="gate-item ok"><span class="gate-icon">${icon('check', 12)}</span><div><b>last-known-good 可用</b><small>失败自动回退上一版本</small></div></div>
          <div class="gate-item ok"><span class="gate-icon">${icon('check', 12)}</span><div><b>变更审计</b><small>变更前后差异与影响范围可查</small></div></div>
        </div>`)}
      </div>
    `;
  }

  /* ---------------- pages: admin ---------------- */
  function renderAdminUsers() {
    return `
      <h1 class="sr-only">用户与角色</h1>${listToolbar('', `<button class="btn btn-primary" type="button" data-action="new-user">${icon('plus', 14)} 新增用户</button>`)}
      <div class="kpi-grid">
        ${kpi('用户总数', String(USERS.length), '平台虚拟账号', { icon: 'users', hero: true })}
        ${kpi('平台管理员', String(USERS.filter((user) => user.role === '平台管理员').length), '强制 MFA', { icon: 'admin' })}
        ${kpi('项目数', String(PROJECTS.length), '项目级隔离', { icon: 'grid' })}
        ${kpi('审计事件', String(AUDIT.length + 121), '近 24 小时', { icon: 'audit' })}
      </div>
      <section class="card" style="margin-bottom:16px;"><div class="card-body" style="padding-top:12px;">
        <div class="table-wrap"><table>
          <thead><tr><th>用户</th><th>角色</th><th>项目</th><th>MFA</th><th>状态</th><th>最近登录</th><th>操作</th></tr></thead>
          <tbody>${USERS.map((user) => `<tr class="row-click" data-action="open-user" data-id="${user.id}" tabindex="0">
            <td><div class="cell-main">${avatar(user.name, user.color, true)}<div><b>${esc(user.name)}</b><small>@${esc(user.username)} · ${esc(user.email)}</small></div></div></td>
            <td><span class="tag">${esc(user.role)}</span></td>
            <td>${esc(user.projects.join('、'))}</td>
            <td>${pill(user.mfa === '已启用' ? '已启用' : '未启用')}</td>
            <td>${pill(user.status)}</td>
            <td class="nowrap">${esc(user.lastLogin)}</td>
            <td><button class="btn btn-ghost btn-xs" type="button" data-action="toggle-user" data-id="${user.id}">${user.status === '活跃' ? '禁用' : '启用'}</button></td>
          </tr>`).join('')}</tbody>
        </table></div>
      </div></section>
      ${card('角色权限矩阵', '项目级角色；平台管理员拥有跨项目权限', `<div class="table-wrap"><table class="role-matrix">
        <thead><tr><th>权限</th><th>Owner</th><th>Maintainer</th><th>Developer</th><th>Viewer</th><th>Auditor</th><th>平台管理员</th></tr></thead>
        <tbody>
          ${[['项目查看', '✓', '✓', '✓', '✓', '✓', '✓'], ['需求编辑', '✓', '✓', '✓', '—', '—', '✓'], ['迭代管理', '✓', '✓', '—', '—', '—', '✓'], ['发起发布', '✓', '✓', '—', '—', '—', '✓'], ['审批发布', '✓', '—', '—', '—', '—', '✓'], ['能力配置', '—', '—', '—', '—', '—', '✓'], ['用户管理', '—', '—', '—', '—', '—', '✓'], ['审计查看', '—', '—', '—', '—', '✓', '✓']].map((row) => `<tr>${row.map((cell, index) => index === 0 ? `<td>${esc(cell)}</td>` : `<td><span class="${cell === '✓' ? 'check' : 'dash'}">${cell}</span></td>`).join('')}</tr>`).join('')}
        </tbody>
      </table></div>`)}
    `;
  }

  function renderAdminEnvs() {
    return `
      <h1 class="sr-only">环境与配额</h1>${listToolbar('', `<button class="btn btn-outline" type="button" data-action="toast" data-msg="已刷新环境状态（演示）">${icon('refresh', 14)} 刷新</button>`)}
      <div class="grid grid-2" style="margin-bottom:16px;">
        ${ENVIRONMENTS.map((env) => `<section class="card env-card">
          <div class="env-head"><span class="env-badge">${esc(env.badge)}</span><div><b>${esc(env.name)}</b><small>${esc(env.region)}</small></div><span style="margin-left:auto;">${pill(env.status)}</span></div>
          <div class="env-stats">
            <div class="env-stat"><div class="meta-label">节点</div><b>${env.nodes}</b></div>
            <div class="env-stat"><div class="meta-label">Pod</div><b>${esc(env.pods)}</b></div>
            <div class="env-stat"><div class="meta-label">命名空间</div><b>${env.namespaces}</b></div>
          </div>
          <div style="margin-top:14px;display:grid;grid-template-columns:1fr 1fr;gap:12px;">
            <div><div class="usage-head"><span>CPU</span><b>${env.cpu}%</b></div><div class="usage-bar"><span style="width:${env.cpu}%"></span></div></div>
            <div><div class="usage-head"><span>内存</span><b>${env.mem}%</b></div><div class="usage-bar"><span style="width:${env.mem}%"></span></div></div>
          </div>
        </section>`).join('')}
      </div>
      <div class="grid grid-main">
        ${card('数据服务', '平台元数据与 app-data 分库', `<div class="table-wrap"><table>
          <thead><tr><th>服务</th><th>版本</th><th>HA</th><th>使用率</th><th>状态</th></tr></thead>
          <tbody>${DATA_SERVICES.map((service) => `<tr>
            <td><div class="cell-main"><b>${esc(service.name)}</b></div></td><td>${esc(service.version)}</td><td>${esc(service.ha)}</td>
            <td style="min-width:120px;"><div class="usage-head"><span>${service.usage}%</span></div><div class="usage-bar ${service.usage > 70 ? 'warn' : ''}"><span style="width:${service.usage}%"></span></div></td>
            <td>${pill(service.status)}</td>
          </tr>`).join('')}</tbody>
        </table></div>`)}
        ${card('项目配额', '按项目分配 CPU / 内存 / Pod / 存储', `<div class="table-wrap"><table>
          <thead><tr><th>项目</th><th>CPU</th><th>内存</th><th>Pod</th><th>存储</th><th></th></tr></thead>
          <tbody>${QUOTAS.map((quota) => `<tr>
            <td>${esc(quota.name)}</td>
            <td><div class="usage"><div class="usage-head"><span>${quota.cpu}%</span></div><div class="usage-bar"><span style="width:${quota.cpu}%"></span></div></div></td>
            <td><div class="usage"><div class="usage-head"><span>${quota.mem}%</span></div><div class="usage-bar"><span style="width:${quota.mem}%"></span></div></div></td>
            <td>${quota.pods}</td><td>${quota.storage}%</td>
            <td><button class="btn btn-ghost btn-xs" type="button" data-action="adjust-quota" data-id="${quota.projectId}">调整</button></td>
          </tr>`).join('')}</tbody>
        </table></div>`)}
      </div>
    `;
  }

  function renderAdminFlags() {
    return `
      <h1 class="sr-only">功能开关</h1>${listToolbar('', `<button class="btn btn-outline" type="button" data-action="toast" data-msg="已刷新开关状态（演示）">${icon('refresh', 14)} 刷新</button>`)}
      <section class="card"><div class="card-body" style="padding-top:6px;">
        ${FLAGS.map((flag) => `<div class="flag-row">
          <div class="flag-copy"><b>${esc(flag.name)}</b><code>${esc(flag.key)}</code><small>${esc(flag.desc)}</small></div>
          <div class="flag-meta"><label class="switch"><input type="checkbox" ${flag.enabled ? 'checked' : ''} data-action="toggle-flag" data-id="${flag.id}"><span class="switch-track"><span class="switch-thumb"></span></span></label><span class="faint" style="font-size:9.5px;">${esc(flag.owner)} · ${esc(flag.updated)}</span></div>
        </div>`).join('')}
      </div></section>
    `;
  }

  function renderAdminAudit() {
    const rows = AUDIT.filter((item) => !state.auditSearch || `${item.actor} ${item.action} ${item.resource} ${item.id}`.toLowerCase().includes(state.auditSearch.toLowerCase()));
    return `
      <h1 class="sr-only">审计日志</h1>${listToolbar('', `<button class="btn btn-outline" type="button" data-action="export-audit">${icon('external', 14)} 导出审计</button>`)}
      <section class="card"><div class="card-body" style="padding-bottom:12px;">
        <div class="flex" style="margin-bottom:12px;flex-wrap:wrap;">
          <input id="audit-search" class="input" style="max-width:300px;" value="${esc(state.auditSearch)}" placeholder="搜索操作人、动作、资源..." data-action="audit-search" aria-label="搜索审计">
          <span class="faint" style="margin-left:auto;font-size:10.5px;">仅 INSERT · 哈希链校验通过</span>
        </div>
        <div class="table-wrap"><table>
          <thead><tr><th>时间</th><th>操作人</th><th>动作</th><th>资源</th><th>结果</th><th>IP</th><th>Trace</th><th></th></tr></thead>
          <tbody>${rows.length ? rows.map((item) => `<tr class="row-click" data-action="open-audit" data-id="${item.id}" tabindex="0">
            <td class="nowrap">${esc(item.time)}</td><td>${esc(item.actor)}</td><td>${esc(item.action)}</td><td><span class="tag">${esc(item.resource)}</span></td><td>${pill(item.result)}</td><td>${esc(item.ip)}</td><td><span class="cell-id">${esc(item.trace)}</span></td><td><span class="muted">→</span></td>
          </tr>`).join('') : `<tr><td colspan="8">${emptyTable('没有匹配的审计事件')}</td></tr>`}</tbody>
        </table></div>
      </div></section>
    `;
  }

  function renderAdminRelease() {
    return `
      <h1 class="sr-only">平台发布</h1>${listToolbar('', `<button class="btn btn-outline" type="button" data-action="toast" data-msg="已打开平台发布记录（演示）">${icon('external', 14)} 发布记录</button><button class="btn btn-danger" type="button" data-action="platform-rollback">${icon('rotate', 14)} 回滚平台版本</button>`)}
      <div class="grid grid-main">
        <section class="card">
          <div class="card-body" style="padding:18px;">
            <div class="flex" style="align-items:flex-start;">
              <div class="icon-tile lg">${icon('rocket', 20)}</div>
              <div><div class="card-title" style="font-size:16px;">平台版本 v1.8.2</div><div class="card-sub">2026-10-24 10:00 开始 · 负责人 刘洋</div></div>
              <span style="margin-left:auto;">${pill('金丝雀 10%')}</span>
            </div>
            <div class="stepper" style="margin-top:20px;">
              <div class="step done"><span class="step-dot">${icon('check', 12)}</span><span class="step-label">构建</span></div><span class="step-line"></span>
              <div class="step active"><span class="step-dot">2</span><span class="step-label">金丝雀 10%</span></div><span class="step-line"></span>
              <div class="step"><span class="step-dot">3</span><span class="step-label">观察 30 分钟</span></div><span class="step-line"></span>
              <div class="step"><span class="step-dot">4</span><span class="step-label">全量</span></div>
            </div>
            <div class="divider"></div>
            <div class="grid grid-3">
              <div><div class="meta-label">错误率</div><div class="metric-big" style="color:var(--success-ink);">0.02%</div></div>
              <div><div class="meta-label">p95</div><div class="metric-big">212ms</div></div>
              <div><div class="meta-label">自动回滚</div><div class="metric-big">已启用</div></div>
            </div>
          </div>
        </section>
        ${card('平台发布策略', '单环境升级', `<div class="gate-list">
          <div class="gate-item ok"><span class="gate-icon">${icon('check', 12)}</span><div><b>金丝雀 10%</b><small>按内部项目 cohort 灰度</small></div></div>
          <div class="gate-item ok"><span class="gate-icon">${icon('check', 12)}</span><div><b>观察窗口 30 分钟</b><small>错误率、p95、任务成功率自动分析</small></div></div>
          <div class="gate-item ok"><span class="gate-icon">${icon('check', 12)}</span><div><b>自动回滚</b><small>指标超阈值自动回滚上一版本</small></div></div>
          <div class="gate-item warn"><span class="gate-icon">${icon('alert', 12)}</span><div><b>数据库兼容</b><small>N-1/N schema 兼容检查；迁移 pre-sync Job</small></div></div>
        </div>`)}
      </div>
      ${card('最近平台发布', '平台自身版本', `<div class="table-wrap"><table>
        <thead><tr><th>版本</th><th>时间</th><th>状态</th><th>负责人</th><th>说明</th></tr></thead>
        <tbody>
          <tr><td><b>v1.8.2</b></td><td>2026-10-24 10:00</td><td>${pill('金丝雀 10%')}</td><td>刘洋</td><td>导航入口配置、迭代发布改进</td></tr>
          <tr><td><b>v1.8.1</b></td><td>2026-10-18 15:20</td><td>${pill('成功')}</td><td>刘洋</td><td>Agent 任务执行优化</td></tr>
          <tr><td><b>v1.8.0</b></td><td>2026-10-12 11:00</td><td>${pill('成功')}</td><td>刘洋</td><td>可观测 2.0</td></tr>
        </tbody>
      </table></div>`)}
    `;
  }

  function renderPlaceholder(meta) {
    const label = meta.title || '该模块';
    return `<div class="empty">
      <h1 class="sr-only">${esc(label)}</h1>
      <div class="empty-badge">占位模块</div>
      <div class="empty-icon">${icon(meta.module === 'workspace' ? 'grid' : meta.module === 'app-center' ? 'cube' : 'file', 30)}</div>
      <h2>${esc(label)}模块建设中</h2>
      <p>该模块暂未开放。当前演示请进入项目空间，体验需求、迭代、Agent 与流水线。</p>
      <button class="btn btn-primary" type="button" data-action="nav" data-route="#/projects">进入项目空间</button>
    </div>`;
  }

  /* ---------------- overlays / toast ---------------- */
  function openPanel({ title, sub = '', body = '', footer = '', variant = 'drawer', wide = false, extraWide = false, headerActions = '' }) {
    setMobileNav(false);
    const overlay = $('#overlay');
    if (!overlay.classList.contains('open')) state.overlayReturnFocus = document.activeElement;
    overlay.innerHTML = `
      <div class="overlay-backdrop" data-action="close-overlay"></div>
      <aside class="drawer ${variant === 'modal' ? 'modal' : ''} ${wide ? 'wide' : ''} ${extraWide ? 'extra-wide' : ''}" role="dialog" aria-modal="true" aria-label="${esc(title)}">
        <div class="drawer-head"><div><div class="drawer-title">${title}</div>${sub ? `<div class="drawer-sub">${sub}</div>` : ''}</div><div class="drawer-head-actions">${headerActions}<button class="icon-btn drawer-close" type="button" data-action="close-overlay" aria-label="关闭">${icon('x', 16)}</button></div></div>
        <div class="drawer-body">${body}</div>
        ${footer ? `<div class="drawer-foot">${footer}</div>` : ''}
      </aside>`;
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    setTimeout(() => {
      if (overlay.classList.contains('open') && !overlay.contains(document.activeElement)) overlay.querySelector('.drawer-close')?.focus();
    }, 0);
  }

  function closeOverlay() {
    const overlay = $('#overlay');
    const opener = state.overlayReturnFocus;
    state.overlayReturnFocus = null;
    overlay.classList.remove('open');
    overlay.innerHTML = '';
    overlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    if (opener?.isConnected) opener.focus();
    const guardPending = !!(state.pendingDocRoute || state.pendingProjectSwitch);
    state.pendingDocRoute = null;
    state.pendingProjectSwitch = null;
    if (guardPending && docRouteInfo()?.edit) restoreDocEditContext();
  }

  function toast(message, type = 'success', title = '') {
    const titles = { success: '操作成功', info: '提示', warning: '注意', error: '操作失败' };
    const id = ++state.toastSeq;
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.id = `toast-${id}`;
    el.innerHTML = `<div class="toast-icon">${type === 'success' ? '✓' : type === 'error' ? '!' : 'i'}</div><div class="toast-copy"><b>${esc(title || titles[type] || '提示')}</b><small>${esc(message)}</small></div>`;
    $('#toasts').appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'all .2s ease';
      setTimeout(() => el.remove(), 220);
    }, 3200);
  }

  function audit(action, resource, result = '成功', detail = {}) {
    AUDIT.unshift({
      id: `AUD-${++state.auditSeq}`,
      time: nowTime(),
      actor: '张明',
      action,
      resource,
      result,
      ip: '10.0.8.21',
      trace: `tr-${(state.auditSeq).toString(16)}`,
      detail
    });
  }

  function closeDropdowns() {
    $('#search-results')?.classList.remove('open');
    $('#notif-dropdown')?.classList.remove('open');
    $('#avatar-menu')?.classList.remove('open');
  }

  /* ---------------- topbar dropdown content ---------------- */
  function renderNotifications() {
    const unread = state.notificationsRead ? 0 : NOTIFICATIONS.length;
    $('#notif-badge').classList.toggle('hidden', state.notificationsRead);
    $('#notif-dropdown').innerHTML = `
      <div class="dropdown-head"><b>通知 ${unread ? `<span class="pill warning" style="margin-left:4px;">${unread}</span>` : ''}</b><button type="button" data-action="notif-read-all">全部已读</button></div>
      <div class="notif-list">
        ${NOTIFICATIONS.map((item) => `<button class="notif-item" type="button" data-action="notif-item" data-route="${item.route}">
          <span class="notif-dot" style="background:${item.tone === 'danger' ? 'var(--danger)' : item.tone === 'warning' ? 'var(--warning)' : item.tone === 'success' ? 'var(--success)' : 'var(--primary)'}"></span>
          <span class="notif-copy"><b>${esc(item.title)}</b><small>${esc(item.desc)} · ${esc(item.time)}</small></span>
        </button>`).join('')}
      </div>`;
  }

  function renderAvatarMenu() {
    $('#avatar-menu').innerHTML = `
      <div class="avatar-head"><span class="avatar">张</span><div><b>张明</b><small>项目 Owner · 订单中心</small></div></div>
      <button class="menu-item" type="button" data-action="profile">${icon('users', 14)} 个人设置</button>
      <button class="menu-item" type="button" data-action="toast" data-msg="偏好设置为演示占位">${icon('settings', 14)} 偏好设置</button>
      <button class="menu-item" type="button" data-action="open-nav-config">${icon('admin', 14)} 平台设置</button>
      <button class="menu-item" type="button" data-action="nav" data-route="#/admin/audit">${icon('audit', 14)} 审计日志</button>
      <button class="menu-item danger" type="button" data-action="logout">${icon('external', 14)} 退出登录</button>`;
  }

  function renderSearchResults(query) {
    const box = $('#search-results');
    const q = String(query || '').trim().toLowerCase();
    if (!q) {
      box.innerHTML = `<div class="search-group-label">最近访问</div>
        ${[
          { type: 'project', id: 'p-order', title: '订单中心', sub: '项目空间 · ORDER', icon: 'grid', route: '#/requirements' },
          { type: 'requirement', id: 'RQ-101', title: '订单履约超时预警', sub: '需求 · v2.4', icon: 'layers', route: '#/requirements' },
          { type: 'task', id: 'T-203', title: 'Coding · 订单状态机可视化', sub: 'Agent 任务 · 待审批', icon: 'bot', route: '#/agents' }
        ].map((item) => searchItem(item)).join('')}`;
      box.classList.add('open');
      return;
    }
    const results = [];
    PROJECTS.filter((item) => `${item.name} ${item.code} ${item.owner}`.toLowerCase().includes(q)).slice(0, 2).forEach((item) => results.push({ type: 'project', id: item.id, title: item.name, sub: `项目 · ${item.code} · ${item.owner}`, icon: 'grid', route: '#/requirements' }));
    REQUIREMENTS.filter((item) => `${item.id} ${item.title}`.toLowerCase().includes(q)).slice(0, 3).forEach((item) => results.push({ type: 'requirement', id: item.id, title: item.title, sub: `需求 · ${item.id} · ${item.status}`, icon: 'layers', route: '#/requirements' }));
    TASKS.filter((item) => `${item.id} ${item.title} ${item.agent}`.toLowerCase().includes(q)).slice(0, 2).forEach((item) => results.push({ type: 'task', id: item.id, title: item.title, sub: `Agent · ${item.status}`, icon: 'bot', route: '#/agents' }));
    APPS.filter((item) => item.name.toLowerCase().includes(q)).slice(0, 2).forEach((item) => results.push({ type: 'app', id: item.id, title: item.name, sub: `应用 · ${projectById(item.projectId)?.name || ''}`, icon: 'server', route: '#/runtime' }));
    box.innerHTML = results.length
      ? `<div class="search-group-label">搜索结果</div>${results.slice(0, 9).map((item) => searchItem(item)).join('')}`
      : `<div class="search-empty">没有找到与“${esc(query)}”相关的内容</div>`;
    box.classList.add('open');
  }

  function searchItem(item) {
    return `<button class="search-item" type="button" data-action="search-result" data-type="${item.type}" data-id="${item.id}" data-route="${item.route}">
      <span class="search-item-icon">${icon(item.icon, 14)}</span>
      <span class="search-item-copy"><b>${esc(item.title)}</b><small>${esc(item.sub)}</small></span>
    </button>`;
  }

  /* ---------------- drawer builders ---------------- */
  function requirementComments(reqId) {
    return REQUIREMENT_COMMENTS
      .filter((comment) => comment.requirementId === reqId)
      .slice()
      .sort((a, b) => String(b.time).localeCompare(String(a.time)));
  }

  function requirementHistory(reqId) {
    return REQUIREMENT_HISTORY.filter((entry) => entry.requirementId === reqId);
  }

  function addRequirementHistory(req, action, changes, actor = '张明') {
    const entry = { id: `H-${++state.historySeq}`, requirementId: req.id, actor, time: nowTime(), action, changes };
    REQUIREMENT_HISTORY.unshift(entry);
    return entry;
  }

  function requirementEditChanges(before, after) {
    const fields = [
      { key: 'title', label: '标题' },
      { key: 'status', label: '状态' },
      { key: 'priority', label: '优先级' },
      { key: 'owner', label: '责任人' },
      { key: 'desc', label: '需求描述', updatedOnly: true },
      { key: 'acceptance', label: '验收标准', updatedOnly: true }
    ];
    return fields
      .filter((field) => before[field.key] !== after[field.key])
      .map((field) => field.updatedOnly
        ? { label: field.label, updated: true }
        : { label: field.label, before: before[field.key], after: after[field.key] });
  }

  function historyText(value) {
    const text = String(value ?? '');
    return text.length > 60 ? `${text.slice(0, 60)}…` : text;
  }

  function renderRequirementHistory(reqId) {
    const history = requirementHistory(reqId);
    if (!history.length) return '<div class="empty-table">暂无变更记录</div>';
    return `<div class="req-history-timeline">${history.map((entry, index) => {
      const user = USERS.find((item) => item.name === entry.actor);
      return `<div class="req-history-entry ${index === 0 ? 'latest' : ''}">
        <div class="req-history-time">${esc(entry.time)}</div>
        <div class="req-history-rail"><span class="req-history-dot"></span></div>
        <div class="req-history-card">
          <div class="req-history-head">${avatar(entry.actor, user?.color || '#175cd3', true)}<b>${esc(entry.actor)}</b><span class="req-history-action">${esc(entry.action)}</span></div>
          <div class="req-history-changes">${(entry.changes || []).map((change) => {
            const value = change.updated
              ? '<span class="tag">已更新</span>'
              : change.before
                ? `<span class="req-history-before">${esc(historyText(change.before))}</span><span class="req-history-arrow">→</span><span class="req-history-after">${esc(historyText(change.after))}</span>`
                : `<span class="req-history-after">${esc(historyText(change.after))}</span>`;
            return `<div class="req-history-change"><span class="req-history-label">${esc(change.label)}</span>${value}</div>`;
          }).join('')}</div>
        </div>
      </div>`;
    }).join('')}</div>`;
  }

  function renderRequirementComments(reqId) {
    const comments = requirementComments(reqId);
    if (!comments.length) return '<div class="empty-table">暂无评论，来补充第一条说明。</div>';
    return comments.map((comment) => {
      const author = USERS.find((user) => user.name === comment.author);
      return `<div class="comment-item">
        ${avatar(comment.author, author?.color || '#175cd3', true)}
        <div class="comment-copy">
          <div class="comment-head"><b>${esc(comment.author)}</b><span>${esc(comment.time)}</span></div>
          <p>${esc(comment.content)}</p>
        </div>
      </div>`;
    }).join('');
  }

  function openRequirementDrawer(id) {
    const req = requirementById(id);
    if (!req) return;
    const task = taskById(req.taskId);
    const project = projectById(req.projectId);
    const comments = requirementComments(req.id);
    const appRelations = (req.apps || []).map((app) => appById(app)).filter(Boolean);
    const linkedRelease = requirementRelease(req.id);
    const releaseChoices = iterationReleases(req.iterationId);
    const ownerNames = [...new Set([
      ...(project?.members || []).map((member) => userById(member.userId)?.name).filter(Boolean),
      req.owner
    ])];
    const requirementStatuses = ['分析', '设计', '开发', '测试', '发布'];
    const priorities = ['P0', 'P1', 'P2', 'P3'];
    const testPlan = selectedTestPlan(req.id) || requirementTestPlans(req.id)[0] || null;
    const testCoverage = testPlan ? testPlanCoverage(testPlan) : null;
    const body = `
      <div class="tabs req-detail-tabs">
        <button class="tab active" type="button" data-action="req-detail-tab" data-tab="detail">详情</button>
        <button class="tab" type="button" data-action="req-detail-tab" data-tab="relations">关联项</button>
        <button class="tab" type="button" data-action="req-detail-tab" data-tab="history">历史记录</button>
      </div>
      <div class="req-detail-pane" data-pane="detail">
        <div class="req-detail-grid">
          <div class="req-detail-left">
            <div class="drawer-section">
              <div class="field"><label for="req-edit-title">需求标题</label><input id="req-edit-title" class="input" value="${esc(req.title)}" maxlength="120" required></div>
              <div class="field"><label for="req-desc-edit">需求描述</label><textarea id="req-desc-edit" class="textarea req-desc-edit" rows="6" maxlength="1000" placeholder="补充需求背景、目标与范围">${esc(req.desc)}</textarea></div>
            </div>
            <div class="drawer-section">
              <div class="drawer-section-title">评论区 <span id="req-comment-count" class="comment-count">${comments.length}</span></div>
              <div id="req-comments" class="comment-list">${renderRequirementComments(req.id)}</div>
              <div class="comment-compose">
                <textarea id="req-comment-input" class="textarea" rows="3" maxlength="500" placeholder="补充说明、评审意见或交付备注"></textarea>
                <div class="flex" style="justify-content:flex-end;margin-top:8px;">
                  <button class="btn btn-outline btn-sm" type="button" data-action="add-req-comment" data-id="${req.id}">发表评论</button>
                </div>
              </div>
            </div>
          </div>
          <div class="req-detail-right">
            <div class="drawer-section">
              <div class="field"><label for="req-edit-status">状态</label><select id="req-edit-status" class="select">${requirementStatuses.map((status) => `<option value="${status}" ${req.status === status ? 'selected' : ''}>${status}</option>`).join('')}</select></div>
              <div class="field"><label for="req-edit-priority">优先级</label><select id="req-edit-priority" class="select">${priorities.map((priority) => `<option value="${priority}" ${req.priority === priority ? 'selected' : ''}>${priority}</option>`).join('')}</select></div>
              <div class="field"><label for="req-edit-owner">责任人</label><select id="req-edit-owner" class="select">${ownerNames.map((owner) => `<option value="${esc(owner)}" ${req.owner === owner ? 'selected' : ''}>${esc(owner)}</option>`).join('')}</select></div>
              <div class="field"><label for="req-edit-release">关联发布</label><select id="req-edit-release" class="select"><option value="">不关联</option>${releaseChoices.map((release) => `<option value="${release.id}" ${linkedRelease?.id === release.id ? 'selected' : ''}>${esc(release.name)}</option>`).join('')}</select></div>
              <div class="field">
                <label>验收条目 <span class="tag">已结构化</span></label>
                <div id="req-ac-list" class="test-ac-edit-list">
                  ${acceptanceCriteriaFor(req).map((ac) => `<div class="test-ac-edit"><span class="test-ac-chip">${esc(ac.id)}</span><input class="input" data-ac-id="${esc(ac.id)}" value="${esc(ac.text)}" maxlength="1000" aria-label="验收条目 ${esc(ac.id)}"></div>`).join('') || '<div class="empty-table">暂无验收条目。</div>'}
                </div>
                <div class="hint">验收条目由 ReqMgmt 结构化维护；编辑文本不改变 ac_id。</div>
              </div>
            </div>
            <div class="drawer-section test-req-summary">
              <div class="drawer-section-title">测试覆盖</div>
              ${testPlan && testCoverage && !testCoverage.unavailable ? `<div class="test-summary-row"><span>覆盖 ${testCoverage.covered}/${testCoverage.total} 验收条目</span><span>${testCoverage.cases.length} 条用例</span>${testCoverage.counts.失败 ? `<span class="test-danger-text">${testCoverage.counts.失败} 失败</span>` : '<span class="muted">无失败</span>'}</div>
                <div class="test-coverage-bar test-coverage-bar-lg" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${testCoverage.percent}" aria-label="验收覆盖 ${testCoverage.percent}%" title="验收覆盖 ${testCoverage.percent}%"><i aria-hidden="true" style="width:${testCoverage.percent}%"></i></div>
                <div class="test-summary-meta">计划 v${testPlan.version} · ${esc(testPlan.confirmation)} · ${esc(testPlan.generatedAt)}</div>` : `<div class="test-summary-meta">${testPlan ? '计划解析失败，暂无法计算覆盖。' : '暂无测试计划。'}</div>`}
              <button class="btn btn-outline btn-sm" type="button" data-action="${testPlan ? 'open-test-for-req' : 'open-test-coverage-for-req'}" data-id="${req.id}">${icon('shield', 13)} ${testPlan ? '查看测试用例' : '查看验收覆盖'} →</button>
            </div>
          </div>
        </div>
      </div>
      <div class="req-detail-pane" data-pane="relations" hidden>
        <div class="req-relation-grid">
          <div class="drawer-section">
            <div class="drawer-section-title">关联应用</div>
            <div class="relation-list">${appRelations.length ? appRelations.map((app) => `<button class="relation-item" type="button" data-action="open-app" data-id="${app.id}">
              <span class="relation-icon">${icon('cube', 15)}</span>
              <span class="relation-copy"><b>${esc(app.name)}</b><small>prod ${esc(app.envs.prod?.version || '—')} · test ${esc(app.envs.test?.version || '—')}</small></span>
              <span class="tag">${esc(app.envs.prod?.status || '仅 test')}</span>
            </button>`).join('') : '<div class="empty-table">暂无关联应用</div>'}</div>
          </div>
          <div class="drawer-section">
            <div class="drawer-section-title">关联任务</div>
            ${task ? `<button class="project-option" type="button" data-action="open-task-page" data-id="${task.id}"><span class="side-icon">${icon('bot', 15)}</span><span class="project-option-meta"><b>${esc(task.title)}</b><small>${esc(task.status)} · ${esc(task.agent)}</small></span><span style="margin-left:auto;">${pill(task.status)}</span></button>` : '<div class="empty-table">暂无关联任务</div>'}
          </div>
        </div>
        <div class="drawer-section">
          <div class="drawer-section-title">关联发布</div>
          ${linkedRelease ? `<div class="relation-item" style="cursor:default;">
            <span class="relation-icon">${icon('rocket', 15)}</span>
            <span class="relation-copy"><b>${esc(linkedRelease.name)}</b><small>${esc(releaseWindow(linkedRelease))} · ${esc(linkedRelease.id)}</small></span>
            <span style="margin-left:auto;">${pill(releaseStatus(linkedRelease))}</span>
          </div>` : '<div class="empty-table">暂无关联发布</div>'}
        </div>
        ${req.deferredTo ? `<div class="drawer-section"><div class="drawer-section-title">延期目标</div><div class="release-note"><b>已延期</b><br>目标：${esc(iterationById(req.deferredTo)?.name || 'backlog')}；不计入当前迭代发布。</div></div>` : ''}
      </div>
      <div class="req-detail-pane" data-pane="history" hidden>
        <div class="drawer-section">
          <div class="drawer-section-title">变更记录</div>
          ${renderRequirementHistory(req.id)}
        </div>
      </div>
    `;
    const footer = !req.ready && !req.deferredTo ? `<button class="btn btn-danger" type="button" data-action="defer-req" data-id="${req.id}">延期需求</button>` : '';
    const headerActions = `<button class="btn btn-primary btn-sm" type="button" data-action="save-req-edit" data-id="${req.id}">保存修改</button>`;
    openPanel({ title: `${req.id} · ${req.title}`, sub: '需求详情与关联信息', body, footer, extraWide: true, headerActions });
  }

  function saveRequirementEdit(id) {
    const req = requirementById(id);
    if (!req) return;
    const titleInput = $('#req-edit-title');
    const title = titleInput ? titleInput.value.trim() : '';
    const status = $('#req-edit-status')?.value || '';
    const priority = $('#req-edit-priority')?.value || '';
    const owner = $('#req-edit-owner')?.value || '';
    const descInput = $('#req-desc-edit');
    const desc = descInput ? descInput.value.trim() : '';
    const acceptanceInputs = $$('#req-ac-list [data-ac-id]');
    const acceptanceCriteria = acceptanceInputs
      .map((input, index) => ({ id: input.dataset.acId, text: input.value.trim(), order: index + 1 }))
      .filter((item) => item.text);
    const acceptance = acceptanceCriteria.map((item) => item.text).join('；');
    const releaseId = $('#req-edit-release')?.value || '';
    const currentRelease = requirementRelease(req.id);
    const beforeReleaseId = currentRelease?.id || '';
    const targetRelease = releaseId ? releaseById(releaseId) : null;
    if (releaseId && (!targetRelease || targetRelease.iterationId !== req.iterationId)) { toast('请选择当前迭代的发布。', 'warning'); return; }
    const releaseChanged = releaseId !== beforeReleaseId;
    if (!title) { toast('请填写需求标题。', 'warning'); if (titleInput) titleInput.focus(); return; }
    if (!['分析', '设计', '开发', '测试', '发布'].includes(status)) { toast('请选择有效的需求状态。', 'warning'); return; }
    if (!['P0', 'P1', 'P2', 'P3'].includes(priority)) { toast('请选择有效的优先级。', 'warning'); return; }
    if (!owner) { toast('请选择责任人。', 'warning'); return; }
    if (!desc) { toast('需求描述不能为空。', 'warning'); if (descInput) descInput.focus(); return; }
    if (!acceptance) { toast('验收标准不能为空。', 'warning'); if (acceptanceInputs[0]) acceptanceInputs[0].focus(); return; }
    const criteriaShape = (items) => JSON.stringify((items || []).map((item) => ({ id: item.id, text: item.text })));
    const criteriaChanged = criteriaShape(acceptanceCriteria) !== criteriaShape(req.acceptanceCriteria);
    const nextAcceptance = criteriaChanged ? acceptance : req.acceptance;
    const before = { title: req.title, status: req.status, priority: req.priority, owner: req.owner, desc: req.desc, acceptance: req.acceptance };
    const after = { title, status, priority, owner, desc, acceptance: nextAcceptance };
    const fieldsChanged = ['title', 'status', 'priority', 'owner', 'desc'].some((key) => after[key] !== before[key]);
    if (!releaseChanged && !criteriaChanged && !fieldsChanged) {
      toast('没有需要保存的修改。', 'info');
      return;
    }
    const statusChanged = status !== before.status;
    Object.assign(req, after, {
      acceptanceCriteria,
      updated: nowTime(),
      ready: !req.deferredTo && ['测试', '发布'].includes(status)
    });
    if (releaseChanged) applyRequirementRelease(req, releaseId);
    const autoTask = statusChanged ? createTaskFromRequirement(req, status) : null;
    const changes = requirementEditChanges(before, after);
    if (criteriaChanged && after.acceptance === before.acceptance) changes.push({ label: '验收条目', updated: true });
    if (releaseChanged) changes.push({ label: '关联发布', before: currentRelease?.name || '未关联', after: targetRelease?.name || '未关联' });
    if (autoTask) changes.push({ label: '自动任务', after: `${autoTask.id} · ${autoTask.type}` });
    addRequirementHistory(req, '更新需求', changes);
    audit('更新需求', req.id, '成功', { before: { ...before, release: beforeReleaseId }, after: { ...after, release: releaseId } });
    renderMain();
    openRequirementDrawer(req.id);
    toast(
      autoTask ? `${req.id} 已更新，已自动创建 ${autoTask.id}（${autoTask.type}）。` : `${req.id} 已更新。`,
      'success',
      '需求已更新'
    );
  }

  function switchRequirementDetailTab(tab) {
    const root = document.querySelector('.overlay.open .drawer');
    if (!root) return;
    root.querySelectorAll('[data-action="req-detail-tab"]').forEach((button) => {
      button.classList.toggle('active', button.dataset.tab === tab);
    });
    root.querySelectorAll('.req-detail-pane').forEach((pane) => {
      pane.hidden = pane.dataset.pane !== tab;
    });
  }

  function addRequirementComment(id) {
    const req = requirementById(id);
    if (!req) return;
    const input = $('#req-comment-input');
    const content = input ? input.value.trim() : '';
    if (!content) {
      toast('请输入评论内容。', 'warning');
      if (input) input.focus();
      return;
    }
    REQUIREMENT_COMMENTS.unshift({
      id: `C-${++state.commentSeq}`,
      requirementId: req.id,
      author: '张明',
      time: nowTime(),
      content
    });
    audit('添加需求评论', req.id, '成功', { after: { content } });
    const list = $('#req-comments');
    if (list) list.innerHTML = renderRequirementComments(req.id);
    const count = $('#req-comment-count');
    if (count) count.textContent = String(requirementComments(req.id).length);
    if (input) {
      input.value = '';
      input.focus();
    }
    toast('评论已发布。', 'success', '评论已添加');
  }

  function openDeferForm(id) {
    const req = requirementById(id);
    if (!req) return;
    const targetOptions = projectIterations(req.projectId).filter((item) => item.id !== req.iterationId).map((item) => `<option value="${item.id}">${esc(item.name)}</option>`).join('') + '<option value="backlog">回到 Backlog</option>';
    openPanel({
      title: '延期需求', sub: `${req.id} · ${req.title}`, variant: 'modal',
      body: `<form id="defer-form" data-form="defer-req">
        <input type="hidden" name="id" value="${req.id}">
        <div class="field"><label for="defer-target">延期到</label><select id="defer-target" name="target" class="select" required>${targetOptions}</select></div>
        <div class="field"><label for="defer-reason">延期原因</label><textarea id="defer-reason" name="reason" class="textarea" required placeholder="例如：依赖风控服务改造，延至下一迭代"></textarea><div class="form-hint">延期会写审计；需求不计入当前迭代发布。</div></div>
        <div class="btn-row" style="justify-content:flex-end;margin-top:18px;"><button class="btn btn-outline" type="button" data-action="close-overlay">取消</button><button class="btn btn-primary" type="submit">确认延期</button></div>
      </form>`
    });
  }

  function defectOwnerOptions(project) {
    return [...new Set([
      ...(project.members || []).map((member) => userById(member.userId)?.name).filter(Boolean),
      '张明'
    ])];
  }

  function openDefectForm() {
    const project = currentProject();
    const iteration = currentIteration();
    const owners = defectOwnerOptions(project);
    const requirements = projectRequirements(project.id);
    openPanel({
      title: '新建缺陷', sub: `${esc(project.name)} · ${esc(iteration.name)}`, variant: 'modal',
      body: `<form id="defect-form" data-form="new-defect">
        <div class="field"><label for="defect-title">缺陷标题</label><input id="defect-title" name="title" class="input" required maxlength="120" placeholder="例如：订单导出批量数据时接口超时"></div>
        <div class="field-row">
          <div class="field"><label for="defect-severity">严重程度</label><select id="defect-severity" name="severity" class="select" required><option>致命</option><option selected>严重</option><option>一般</option><option>轻微</option></select></div>
          <div class="field"><label for="defect-priority">优先级</label><select id="defect-priority" name="priority" class="select" required><option>P0</option><option selected>P1</option><option>P2</option><option>P3</option></select></div>
        </div>
        <div class="field-row">
          <div class="field"><label for="defect-owner">责任人</label><select id="defect-owner" name="owner" class="select" required>${owners.map((owner) => `<option value="${esc(owner)}">${esc(owner)}</option>`).join('')}</select></div>
          <div class="field"><label for="defect-requirement">关联需求（可选）</label><select id="defect-requirement" name="requirementId" class="select"><option value="">不关联</option>${requirements.map((req) => `<option value="${req.id}">${esc(req.id)} · ${esc(req.title)}</option>`).join('')}</select></div>
        </div>
        <div class="field"><label for="defect-desc">缺陷描述 / 复现步骤</label><textarea id="defect-desc" name="desc" class="textarea" rows="5" required placeholder="描述现象、影响范围与复现步骤"></textarea></div>
        <div class="form-hint">缺陷会进入当前迭代的缺陷单列表，并可交给 Agent 创建修复任务。</div>
        <div class="btn-row" style="justify-content:flex-end;margin-top:18px;"><button class="btn btn-outline" type="button" data-action="close-overlay">取消</button><button class="btn btn-primary" type="submit">创建缺陷</button></div>
      </form>`
    });
  }

  function openDefectDrawer(id) {
    const defect = defectById(id);
    if (!defect) return;
    const project = projectById(defect.projectId) || currentProject();
    const iteration = iterationById(defect.iterationId);
    const req = defect.requirementId ? requirementById(defect.requirementId) : null;
    const task = defect.taskId ? taskById(defect.taskId) : null;
    const owners = defectOwnerOptions(project);
    if (defect.owner && !owners.includes(defect.owner)) owners.unshift(defect.owner);
    const requirements = projectRequirements(project.id);
    const body = `
      <form id="defect-edit-form" data-form="save-defect">
        <input type="hidden" name="id" value="${esc(defect.id)}">
        <div class="req-detail-grid">
          <div class="req-detail-left">
            <div class="drawer-section">
              <div class="flex" style="flex-wrap:wrap;margin-bottom:12px;">${defectSeverityPill(defect.severity)}${defectStatusPill(defect.status)}${priorityPill(defect.priority)}<span class="tag">${esc(defect.id)}</span></div>
              <div class="field"><label for="defect-edit-title">缺陷标题</label><input id="defect-edit-title" name="title" class="input" maxlength="120" required value="${esc(defect.title)}"></div>
              <div class="field"><label for="defect-edit-desc">缺陷描述 / 复现步骤</label><textarea id="defect-edit-desc" name="desc" class="textarea" rows="8" required>${esc(defect.desc)}</textarea></div>
            </div>
            <div class="drawer-section">
              <div class="drawer-section-title">修复任务</div>
              ${task ? `<button class="relation-item" type="button" data-action="view-defect-task" data-id="${task.id}">
                <span class="relation-icon">${icon('bot', 15)}</span>
                <span class="relation-copy"><b>${esc(task.title)}</b><small>${esc(task.id)} · ${esc(task.agent)} · ${esc(task.status)}</small></span>
                <span class="tag">${esc(task.steps)} steps</span>
              </button>` : '<div class="empty-table">还没有修复任务，可交给 Agent 处理。</div>'}
            </div>
          </div>
          <div class="req-detail-right">
            <div class="drawer-section">
              <div class="field"><label for="defect-edit-status">状态</label><select id="defect-edit-status" name="status" class="select">${['待处理', '处理中', '待验证', '已关闭'].map((status) => `<option ${defect.status === status ? 'selected' : ''}>${status}</option>`).join('')}</select></div>
              <div class="field"><label for="defect-edit-severity">严重程度</label><select id="defect-edit-severity" name="severity" class="select">${['致命', '严重', '一般', '轻微'].map((severity) => `<option ${defect.severity === severity ? 'selected' : ''}>${severity}</option>`).join('')}</select></div>
              <div class="field"><label for="defect-edit-priority">优先级</label><select id="defect-edit-priority" name="priority" class="select">${['P0', 'P1', 'P2', 'P3'].map((priority) => `<option ${defect.priority === priority ? 'selected' : ''}>${priority}</option>`).join('')}</select></div>
              <div class="field"><label for="defect-edit-owner">责任人</label><select id="defect-edit-owner" name="owner" class="select">${owners.map((owner) => `<option value="${esc(owner)}" ${defect.owner === owner ? 'selected' : ''}>${esc(owner)}</option>`).join('')}</select></div>
              <div class="field"><label for="defect-edit-requirement">关联需求</label><select id="defect-edit-requirement" name="requirementId" class="select"><option value="">不关联</option>${requirements.map((item) => `<option value="${item.id}" ${defect.requirementId === item.id ? 'selected' : ''}>${esc(item.id)} · ${esc(item.title)}</option>`).join('')}</select></div>
            </div>
            <div class="drawer-section">
              <div class="drawer-section-title">缺陷信息</div>
              <div class="meta-grid">
                <div class="meta-item"><div class="meta-label">缺陷编号</div><div class="meta-value">${esc(defect.id)}</div></div>
                <div class="meta-item"><div class="meta-label">报告人</div><div class="meta-value">${esc(defect.reporter)}</div></div>
                <div class="meta-item"><div class="meta-label">所属迭代</div><div class="meta-value">${esc(iteration?.name || '—')}</div></div>
                <div class="meta-item"><div class="meta-label">创建时间</div><div class="meta-value">${esc(defect.createdAt)}</div></div>
                <div class="meta-item"><div class="meta-label">更新时间</div><div class="meta-value">${esc(defect.updated)}</div></div>
                <div class="meta-item"><div class="meta-label">关联需求</div><div class="meta-value">${req ? esc(`${req.id} · ${req.title}`) : '未关联'}</div></div>
              </div>
            </div>
          </div>
        </div>
      </form>
    `;
    const footer = task
      ? `<button class="btn btn-outline" type="button" data-action="close-overlay">关闭</button><button class="btn btn-primary" type="button" data-action="view-defect-task" data-id="${task.id}">查看修复任务</button>`
      : `<button class="btn btn-outline" type="button" data-action="close-overlay">关闭</button><button class="btn btn-primary" type="button" data-action="assign-defect-agent" data-id="${defect.id}">${icon('bot', 14)} 交给 Agent 修复</button>`;
    const headerActions = `<button class="btn btn-primary btn-sm" type="submit" form="defect-edit-form">保存修改</button>`;
    openPanel({ title: `${esc(defect.id)} · ${esc(defect.title)}`, sub: `${esc(project.name)} · 报告人 ${esc(defect.reporter)}`, body, footer, extraWide: true, headerActions });
  }

  function openTaskDrawer(id) {
    const task = taskById(id);
    if (!task) return;
    const timeline = [
      { label: '任务创建', done: true, active: false, note: `${task.started} · ${task.agent}` },
      { label: 'Agent 执行', done: task.status !== '排队中', active: task.status === '运行中', note: task.status === '排队中' ? '等待 worker' : 'LangGraph 工作流' },
      { label: '工具调用', done: ['待确认', '待审批', '成功', '失败'].includes(task.status), active: task.status === '运行中', note: `${task.steps} steps · ${task.tokens} tokens` },
      { label: '测试 / 校验', done: ['待审批', '成功', '失败'].includes(task.status), active: task.status === '待确认', note: task.status === '失败' ? '校验失败' : '单测与沙箱校验' },
      { label: '人工审批 / 完成', done: task.status === '成功', active: ['待确认', '待审批'].includes(task.status), note: task.status === '待确认' || task.status === '待审批' ? '等待审批' : task.status }
    ];
    const body = `
      <div class="drawer-section"><div class="flex" style="flex-wrap:wrap;">${pill(task.status)} <span class="tag">${icon('bot', 11)} ${esc(task.agent)}</span> <span class="tag">${esc(task.id)}</span></div>
        <p style="margin-top:10px;font-size:12.5px;line-height:1.7;color:var(--text-2);">${esc(task.summary)}</p>
      </div>
      <div class="drawer-section"><div class="meta-grid">
        <div class="meta-item"><div class="meta-label">项目</div><div class="meta-value">${esc(projectById(task.projectId)?.name || '—')}</div></div>
        <div class="meta-item"><div class="meta-label">需求</div><div class="meta-value">${task.requirementId ? esc(task.requirementId) : '—'}</div></div>
        <div class="meta-item"><div class="meta-label">耗时</div><div class="meta-value">${esc(task.duration)}</div></div>
        <div class="meta-item"><div class="meta-label">Token / 步数</div><div class="meta-value">${esc(task.tokens)} · ${task.steps} steps</div></div>
      </div></div>
      <div class="drawer-section"><div class="progress-label"><span class="muted" style="font-size:11px;">任务进度</span><span>${task.progress}%</span></div><div style="margin-top:6px;">${progress(task.progress)}</div></div>
      <div class="drawer-section"><div class="drawer-section-title">执行时间线</div><div class="timeline">${timeline.map((item) => `<div class="timeline-item ${item.done ? 'done' : item.active ? 'active' : ''} ${task.status === '失败' && item.label === '测试 / 校验' ? 'failed' : ''}"><span class="timeline-dot"></span><div class="timeline-content"><b>${item.label}</b><small>${esc(item.note)}</small></div></div>`).join('')}</div></div>
      ${task.tools && task.tools.length ? `<div class="drawer-section"><div class="drawer-section-title">工具调用</div><div class="gate-list">${task.tools.map((tool) => `<div class="gate-item ${tool.status === '失败' ? 'bad' : tool.status === '运行中' ? 'warn' : 'ok'}"><span class="gate-icon">${icon(tool.status === '失败' ? 'alert' : tool.status === '运行中' ? 'refresh' : 'check', 12)}</span><div><b>${esc(tool.name)}</b><small>${esc(tool.meta)}</small></div></div>`).join('')}</div></div>` : ''}
      ${task.diff ? `<div class="drawer-section"><div class="drawer-section-title">代码 Diff · ${task.diff.files} 个文件 +${task.diff.additions} −${task.diff.deletions}</div><div class="diff">${task.diff.lines.map((line) => `<div class="diff-line ${line.type}"><span class="ln">${line.type === 'add' ? '+' : line.type === 'del' ? '−' : ' '}</span><span>${esc(line.text)}</span></div>`).join('')}</div></div>` : ''}
      <div class="drawer-section"><div class="drawer-section-title">日志</div><div class="log-block">${esc(task.logs || '暂无日志')}</div></div>
    `;
    let footer = `<button class="btn btn-outline" type="button" data-action="close-overlay">关闭</button>`;
    const previewMeta = taskPreviewMeta(task);
    if (previewMeta.eligible && (previewMeta.ready || previewMeta.active)) footer += `<button class="btn btn-outline" type="button" data-action="open-task-preview" data-id="${task.id}">${icon('play', 14)} ${previewMeta.active ? '查看预览' : '打开预览'}</button>`;
    if (['待确认', '待审批'].includes(task.status)) footer += `<button class="btn btn-danger" type="button" data-action="reject-task" data-id="${task.id}">要求修改</button><button class="btn btn-primary" type="button" data-action="approve-task" data-id="${task.id}">${icon('check', 14)} 通过</button>`;
    else if (task.status === '运行中') footer += `<button class="btn btn-danger" type="button" data-action="cancel-task" data-id="${task.id}">中止任务</button>`;
    else if (task.status === '失败') footer += `<button class="btn btn-primary" type="button" data-action="retry-task" data-id="${task.id}">${icon('rotate', 14)} 重试</button>`;
    openPanel({ title: task.title, sub: `${task.id} · ${task.agent}`, body, footer, wide: true });
  }

  function openAppDrawer(id) {
    const app = appById(id);
    if (!app) return;
    const env = app.envs[state.env];
    if (!env) return;
    const total = parseInt(env.pods.split('/')[0], 10);
    const pods = Array.from({ length: total }).map((_, index) => ({
      name: `${app.name}-${['7d9f', '2k4m', '9x1p', '5b2c'][index % 4]}-${['a1', 'b2', 'c3', 'd4'][index % 4]}`,
      status: env.status === '健康' ? 'Running' : index === total - 1 ? 'CrashLoopBackOff' : 'Running',
      restarts: env.status === '健康' ? 0 : index === total - 1 ? 3 : 0,
      age: ['2h', '5h', '1d'][index % 3]
    }));
    const body = `
      <div class="drawer-section"><div class="flex" style="flex-wrap:wrap;">${pill(env.status)}<span class="tag">${esc(state.env)}</span><span class="tag">${esc(env.version)}</span></div>
        <div class="meta-grid" style="margin-top:12px;">
          <div class="meta-item"><div class="meta-label">命名空间</div><div class="meta-value">${esc(env.namespace)}</div></div>
          <div class="meta-item"><div class="meta-label">镜像 digest</div><div class="meta-value" style="font-family:var(--mono);font-size:10px;">${esc(env.digest)}</div></div>
          <div class="meta-item" style="grid-column:1/-1;"><div class="meta-label">统一域名</div><div class="meta-value" style="font-size:10.5px;">${esc(env.url)}</div></div>
          <div class="meta-item"><div class="meta-label">最近部署</div><div class="meta-value">${esc(env.lastDeploy)}</div></div>
          <div class="meta-item"><div class="meta-label">资源</div><div class="meta-value">CPU ${env.cpu}% · 内存 ${env.mem}%</div></div>
        </div>
      </div>
      <div class="drawer-section"><div class="drawer-section-title">Pods · ${env.pods}</div><div class="table-wrap"><table><thead><tr><th>Pod</th><th>状态</th><th>重启</th><th>Age</th></tr></thead><tbody>${pods.map((pod) => `<tr><td><span class="release-digest">${esc(pod.name)}</span></td><td>${pill(pod.status === 'Running' ? '健康' : '失败')}</td><td>${pod.restarts}</td><td>${esc(pod.age)}</td></tr>`).join('')}</tbody></table></div></div>
      <div class="drawer-section"><div class="drawer-section-title">最近部署</div><div class="table-wrap"><table><thead><tr><th>版本</th><th>Digest</th><th>状态</th><th>时间</th></tr></thead><tbody>
        <tr><td><b>${esc(env.version)}</b></td><td><span class="release-digest">${esc(env.digest)}</span></td><td>${pill('成功')}</td><td>${esc(env.lastDeploy)}</td></tr>
        <tr><td>v2.3.9</td><td><span class="release-digest">sha256:5b8f0a2c7d19</span></td><td>${pill('成功')}</td><td>2026-10-18 16:20</td></tr>
      </tbody></table></div></div>
    `;
    openPanel({ title: app.name, sub: `${currentProject().name} · ${state.env} · ${env.namespace}`, body, footer: `<button class="btn btn-outline" type="button" data-action="close-overlay">关闭</button><button class="btn btn-danger" type="button" data-action="app-rollback" data-id="${app.id}">${icon('rotate', 14)} 回滚</button>`, wide: true });
  }

  function openAlertDrawer(id) {
    const alert = ALERTS.find((item) => item.id === id);
    if (!alert) return;
    const body = `
      <div class="drawer-section"><div class="flex" style="flex-wrap:wrap;">${pill(alert.severity)}${pill(alert.status)}<span class="tag">${esc(alert.source)}</span><span class="tag">${esc(alert.time)}</span></div>
        <p style="margin-top:10px;font-size:12.5px;line-height:1.7;color:var(--text-2);">${esc(alert.desc)}</p>
      </div>
      <div class="drawer-section"><div class="drawer-section-title">Runbook</div><div class="timeline">${alert.runbook.map((step, index) => `<div class="timeline-item ${alert.status === '已处理' ? 'done' : index === 0 ? 'active' : ''}"><span class="timeline-dot"></span><div class="timeline-content"><b>${esc(step)}</b><small>${index === 0 && alert.status !== '已处理' ? '建议先执行' : '按需执行'}</small></div></div>`).join('')}</div></div>
    `;
    openPanel({ title: alert.title, sub: `${alert.id} · ${projectById(alert.projectId)?.name || ''}`, body, footer: `<button class="btn btn-outline" type="button" data-action="close-overlay">关闭</button><button class="btn btn-outline" type="button" data-action="create-ops-task" data-id="${alert.id}">${icon('bot', 14)} 生成诊断任务</button><button class="btn btn-primary" type="button" data-action="resolve-alert" data-id="${alert.id}">${icon('check', 14)} 标记已处理</button>` });
  }

  function openCapabilityDrawer(id) {
    const cap = capabilityById(id);
    if (!cap) return;
    const body = `
      <div class="drawer-section"><div class="flex" style="flex-wrap:wrap;">${pill(cap.rest ? 'REST 已开' : 'REST 已关')}${pill(cap.mcp ? 'MCP 已开' : 'MCP 已关')}${riskPill(cap.risk)}<span class="tag">${esc(cap.version)}</span></div>
        <p style="margin-top:10px;font-size:12.5px;line-height:1.7;color:var(--text-2);">${esc(cap.description)}</p>
      </div>
      <div class="drawer-section"><div class="meta-grid">
        <div class="meta-item"><div class="meta-label">工具名</div><div class="meta-value" style="font-family:var(--mono);font-size:10.5px;">${esc(cap.tool)}</div></div>
        <div class="meta-item"><div class="meta-label">所属服务</div><div class="meta-value">${esc(cap.owner)}</div></div>
        <div class="meta-item"><div class="meta-label">REST 契约</div><div class="meta-value" style="font-family:var(--mono);font-size:10.5px;">${esc(cap.method)} ${esc(cap.path)}</div></div>
        <div class="meta-item"><div class="meta-label">Scope</div><div class="meta-value">${esc(cap.scopes.join(', '))}</div></div>
        <div class="meta-item"><div class="meta-label">限流</div><div class="meta-value">${esc(cap.rateLimit)}</div></div>
        <div class="meta-item"><div class="meta-label">24h 调用</div><div class="meta-value">${esc(cap.calls)} · p95 ${esc(cap.p95)}</div></div>
      </div></div>
      <div class="drawer-section"><div class="drawer-section-title">请求 Schema</div><div class="schema-block"><div class="schema-block-head">${icon('code', 13)} JSON Schema · ${esc(cap.tool)}</div><pre>${esc(JSON.stringify(cap.schema, null, 2))}</pre></div></div>
      <div class="drawer-section"><div class="drawer-section-title">MCP 测试</div><div class="release-note">${cap.mcp ? '该能力已启用 MCP，可前往 MCP 测试页进行 dry-run。' : '该能力当前未启用 MCP；REST 契约不受影响。'}</div></div>
    `;
    const footer = `<button class="btn btn-outline" type="button" data-action="close-overlay">关闭</button><button class="btn btn-outline" type="button" data-action="copy-schema" data-id="${cap.id}">复制 Schema</button>${cap.mcp ? `<button class="btn btn-primary" type="button" data-action="goto-mcp-test" data-id="${cap.id}">${icon('play', 14)} MCP 测试</button>` : ''}`;
    openPanel({ title: cap.name, sub: `${cap.id} · ${cap.tool}`, body, footer, wide: true });
  }

  function openUserDrawer(id) {
    const user = USERS.find((item) => item.id === id);
    if (!user) return;
    const body = `
      <div class="drawer-section"><div class="flex">${avatar(user.name, user.color)}<div><div class="drawer-title" style="font-size:15px;">${esc(user.name)}</div><div class="drawer-sub">@${esc(user.username)} · ${esc(user.email)}</div></div><span style="margin-left:auto;">${pill(user.status)}</span></div></div>
      <div class="drawer-section"><div class="meta-grid">
        <div class="meta-item"><div class="meta-label">角色</div><div class="meta-value">${esc(user.role)}</div></div>
        <div class="meta-item"><div class="meta-label">项目</div><div class="meta-value">${esc(user.projects.join('、'))}</div></div>
        <div class="meta-item"><div class="meta-label">MFA</div><div class="meta-value">${esc(user.mfa)}</div></div>
        <div class="meta-item"><div class="meta-label">最近登录</div><div class="meta-value">${esc(user.lastLogin)}</div></div>
      </div></div>
      <div class="drawer-section"><div class="drawer-section-title">最近活动</div><div class="activity-list">
        <div class="activity-item"><span class="activity-icon">${icon('check', 12)}</span><div class="activity-copy"><b>审批了发布 v2.4</b><small>10:21 · 订单中心</small></div></div>
        <div class="activity-item"><span class="activity-icon">${icon('layers', 12)}</span><div class="activity-copy"><b>更新了需求 RQ-101</b><small>09:48 · 订单中心</small></div></div>
      </div></div>
    `;
    openPanel({ title: user.name, sub: `用户详情 · ${user.username}`, body, footer: `<button class="btn btn-outline" type="button" data-action="close-overlay">关闭</button><button class="btn btn-primary" type="button" data-action="toast" data-msg="角色编辑为演示占位">编辑角色</button>` });
  }

  function openAuditDrawer(id) {
    const item = AUDIT.find((auditItem) => auditItem.id === id);
    if (!item) return;
    openPanel({
      title: item.action, sub: `${item.id} · ${item.time} · ${item.actor}`,
      body: `<div class="drawer-section"><div class="meta-grid">
        <div class="meta-item"><div class="meta-label">资源</div><div class="meta-value">${esc(item.resource)}</div></div>
        <div class="meta-item"><div class="meta-label">结果</div><div class="meta-value">${pill(item.result)}</div></div>
        <div class="meta-item"><div class="meta-label">IP</div><div class="meta-value">${esc(item.ip)}</div></div>
        <div class="meta-item"><div class="meta-label">Trace</div><div class="meta-value" style="font-family:var(--mono);font-size:10.5px;">${esc(item.trace)}</div></div>
      </div></div><div class="drawer-section"><div class="drawer-section-title">变更前后</div><div class="json-block">${esc(JSON.stringify(item.detail, null, 2))}</div></div>`,
      footer: `<button class="btn btn-primary" type="button" data-action="close-overlay">关闭</button>`
    });
  }

  function openConfigDrawer() {
    const rows = state.navConfig.map((item, index) => `<div class="config-row">
      <span class="drag">⋮⋮</span>
      <span class="config-label">${esc(item.label)}</span>
      <label class="switch" title="显示/隐藏"><input type="checkbox" ${item.visible ? 'checked' : ''} data-action="toggle-nav" data-id="${item.id}"><span class="switch-track"><span class="switch-thumb"></span></span></label>
      <button class="config-order" type="button" data-action="move-nav" data-id="${item.id}" data-dir="-1" ${index === 0 ? 'disabled' : ''}>↑</button>
      <button class="config-order" type="button" data-action="move-nav" data-id="${item.id}" data-dir="1" ${index === state.navConfig.length - 1 ? 'disabled' : ''}>↓</button>
    </div>`).join('');
    openPanel({
      title: '平台设置', sub: '控制顶部导航的显隐与顺序；隐藏模块不会删除路由', variant: 'modal',
      body: `<div class="config-list">${rows}</div><p class="hint">当前演示包含 5 个入口，其中工作台、应用中心、原始需求为占位模块。</p>`,
      footer: `<button class="btn btn-outline" type="button" data-action="reset-nav">恢复默认</button><button class="btn btn-primary" type="button" data-action="save-nav">保存配置</button>`
    });
  }

  function openProjectSwitcher() {
    openPanel({
      title: '切换项目', sub: '选择要进入的项目空间', variant: 'modal',
      body: `<div class="project-list">${PROJECTS.map((project) => `<button class="project-option ${project.id === state.projectId ? 'active' : ''}" type="button" data-action="switch-project" data-id="${project.id}">
        <span class="project-option-avatar" style="background:${project.color}1a;color:${project.color}">${esc(project.code.slice(0, 2))}</span>
        <span class="project-option-meta"><b>${esc(project.name)}</b><small>${esc(project.code)} · ${esc(project.owner)} · ${esc(project.status)}</small></span>
        ${pill(project.status)}
      </button>`).join('')}</div>`,
      footer: `<button class="btn btn-outline" type="button" data-action="close-overlay">关闭</button>`
    });
  }

  function openProjectForm() {
    const ownerOptions = USERS
      .filter((user) => ['项目 Owner', '平台管理员'].includes(user.role))
      .map((user) => `<option value="${esc(user.name)}" ${user.name === '张明' ? 'selected' : ''}>${esc(user.name)} · ${esc(user.role)}</option>`)
      .join('');
    openPanel({
      title: '新建项目', sub: '创建项目空间、首个迭代与项目成员', variant: 'modal',
      body: `<form id="project-form" data-form="new-project">
        <div class="field-row">
          <div class="field"><label for="project-name">项目名称</label><input id="project-name" name="name" class="input" required maxlength="40" placeholder="例如：会员中心"></div>
          <div class="field"><label for="project-code">项目标识</label><input id="project-code" name="code" class="input" required maxlength="16" placeholder="例如：MEMBER" autocomplete="off" spellcheck="false"></div>
        </div>
        <div class="field"><label for="project-owner">负责人</label><select id="project-owner" name="owner" class="select" required>${ownerOptions}</select></div>
        <div class="field"><label for="project-desc">项目描述</label><textarea id="project-desc" name="desc" class="textarea" placeholder="描述项目目标与交付范围"></textarea></div>
        <div class="field"><label for="project-iteration">首个迭代</label><input id="project-iteration" name="iterationName" class="input" value="v1.0 首个迭代" required maxlength="40"></div>
        <div class="form-hint">项目标识用于仓库、镜像与域名命名，创建后不可修改。项目默认进入规划中，负责人自动加入项目成员。</div>
        <div class="btn-row" style="justify-content:flex-end;margin-top:18px;"><button class="btn btn-outline" type="button" data-action="close-overlay">取消</button><button class="btn btn-primary" type="submit">创建项目</button></div>
      </form>`
    });
  }

  function openRequirementForm() {
    const projectOptions = PROJECTS.map((project) => `<option value="${project.id}" ${project.id === state.projectId ? 'selected' : ''}>${esc(project.name)}</option>`).join('');
    const iterationOptions = ITERATIONS.map((iteration) => `<option value="${iteration.id}" ${iteration.id === state.iterationId ? 'selected' : ''}>${esc(iteration.name)} · ${esc(projectById(iteration.projectId)?.name || '')}</option>`).join('');
    openPanel({
      title: '新建需求', sub: '创建后会进入需求分析与人工确认', variant: 'modal',
      body: `<form id="req-form" data-form="new-requirement">
        <div class="field"><label for="req-title">需求标题</label><input id="req-title" name="title" class="input" required maxlength="120" placeholder="例如：订单履约超时预警"></div>
        <div class="field-row">
          <div class="field"><label for="req-project">项目</label><select id="req-project" name="projectId" class="select" required>${projectOptions}</select></div>
          <div class="field"><label for="req-iteration">迭代</label><select id="req-iteration" name="iterationId" class="select" required>${iterationOptions}</select></div>
        </div>
        <div class="field"><label for="req-priority">优先级</label><select id="req-priority" name="priority" class="select"><option>P0</option><option>P1</option><option selected>P2</option><option>P3</option></select></div>
        <div class="field"><label for="req-desc">需求描述</label><textarea id="req-desc" name="desc" class="textarea" placeholder="描述背景、目标与范围"></textarea></div>
        <div class="field"><label for="req-acceptance">验收标准</label><textarea id="req-acceptance" name="acceptance" class="textarea" placeholder="可验证的验收条件" required></textarea></div>
        <div class="btn-row" style="justify-content:flex-end;margin-top:18px;"><button class="btn btn-outline" type="button" data-action="close-overlay">取消</button><button class="btn btn-primary" type="submit">创建需求</button></div>
      </form>`
    });
  }

  function openMemberForm() {
    const project = currentProject();
    const memberIds = new Set(project.members.map((member) => member.userId));
    const eligible = USERS.filter((user) => user.status === '活跃' && user.role !== '平台管理员' && !memberIds.has(user.id));
    if (!eligible.length) {
      openPanel({
        title: '添加项目成员', sub: `${project.name} · 平台虚拟账号`, variant: 'modal',
        body: `<div class="empty-table">所有可用平台用户都已加入该项目。</div>`,
        footer: `<button class="btn btn-primary" type="button" data-action="close-overlay">关闭</button>`
      });
      return;
    }
    openPanel({
      title: '添加项目成员', sub: `${project.name} · 从平台虚拟账号中选择`, variant: 'modal',
      body: `<form id="member-form" data-form="add-member">
        <div class="field"><label for="member-user">平台用户</label><select id="member-user" name="userId" class="select" required>${eligible.map((user) => `<option value="${user.id}">${esc(user.name)} · ${esc(user.role)} · @${esc(user.username)}</option>`).join('')}</select></div>
        <div class="field"><label for="member-role">项目角色</label><select id="member-role" name="role" class="select" required>${PROJECT_ROLES.map((role) => `<option value="${role}" ${role === 'Developer' ? 'selected' : ''}>${role}</option>`).join('')}</select></div>
        <div class="form-hint">成员加入后立即获得项目权限；Owner 只能由项目负责人担任，不在添加时授予。</div>
        <div class="btn-row" style="justify-content:flex-end;margin-top:18px;"><button class="btn btn-outline" type="button" data-action="close-overlay">取消</button><button class="btn btn-primary" type="submit">添加成员</button></div>
      </form>`
    });
  }

  function openRemoveMember(userId) {
    const project = currentProject();
    const member = project.members.find((item) => item.userId === userId);
    const user = userById(userId);
    if (!member || !user || member.role === 'Owner') return;
    openPanel({
      title: '移除项目成员', sub: `${user.name} · ${project.name}`, variant: 'modal',
      body: `<div class="release-note"><b>移除后 ${esc(user.name)} 将失去 ${esc(project.name)} 的项目角色与访问权限。</b><br>历史审计记录会保留；该用户仍可被重新添加。确认继续？</div>`,
      footer: `<button class="btn btn-outline" type="button" data-action="close-overlay">取消</button><button class="btn btn-danger" type="button" data-action="confirm-remove-member" data-id="${user.id}">确认移除</button>`
    });
  }

  function openReleaseForm() {
    const iteration = currentIteration();
    const candidates = iterationRequirements(iteration.id).filter((req) => !req.deferredTo && !requirementRelease(req.id));
    const checklist = candidates.length
      ? candidates.map((req) => `<label class="release-req-option">
          <input type="checkbox" name="requirements" value="${req.id}">
          <span class="release-req-main"><b>${esc(req.id)}</b><span>${esc(req.title)}</span></span>
          <span class="release-req-meta">${pill(req.status)}<span>${esc(req.owner)}</span></span>
        </label>`).join('')
      : '<div class="empty-table">当前迭代没有未关联的未延期需求</div>';
    openPanel({
      title: '新建发布', sub: `${iteration.name} · 发布排期`, variant: 'modal',
      body: `<form id="release-form" data-form="new-release">
        <div class="field"><label for="release-name">发布名称</label><input id="release-name" name="name" class="input" maxlength="60" required placeholder="例如：v2.4 正式发布"></div>
        <div class="field-row">
          <div class="field"><label for="release-start">开始时间</label><input id="release-start" name="startAt" class="input" type="datetime-local" value="2026-10-24T20:00" required></div>
          <div class="field"><label for="release-end">结束时间</label><input id="release-end" name="endAt" class="input" type="datetime-local" value="2026-10-24T23:00" required></div>
        </div>
        <div class="field"><label>关联需求</label><div class="release-req-options">${checklist}</div><div class="form-hint">仅显示当前迭代未延期且未关联其他发布的需求；至少选择 1 个。</div></div>
        <div class="form-hint">发布状态按时间段自动推导；发布管理仅用于排期。</div>
        <div class="btn-row" style="justify-content:flex-end;margin-top:18px;"><button class="btn btn-outline" type="button" data-action="close-overlay">取消</button><button class="btn btn-primary" type="submit" ${candidates.length ? '' : 'disabled'}>创建发布</button></div>
      </form>`
    });
  }

  function openReleaseDrawer(id) {
    const release = releaseById(id);
    if (!release) return;
    const iteration = iterationById(release.iterationId);
    const reqs = (release.requirementIds || []).map((reqId) => requirementById(reqId)).filter(Boolean);
    const candidates = releaseCandidates(release);
    const body = `<div class="drawer-section">
      <div class="meta-grid">
        <div class="meta-item"><div class="meta-label">状态</div><div class="meta-value">${pill(releaseStatus(release))}</div></div>
        <div class="meta-item"><div class="meta-label">时间段</div><div class="meta-value">${esc(releaseWindow(release))}</div></div>
        <div class="meta-item"><div class="meta-label">创建人</div><div class="meta-value">${esc(release.createdBy)}</div></div>
        <div class="meta-item"><div class="meta-label">创建时间</div><div class="meta-value">${esc(release.createdAt)}</div></div>
      </div>
    </div>
    <div class="drawer-section">
      <div class="drawer-section-title">关联需求 · ${reqs.length} 个</div>
      <div class="table-wrap"><table>
        <thead><tr><th>需求编号</th><th>需求标题</th><th>状态</th><th>优先级</th><th>责任人</th></tr></thead>
        <tbody>${reqs.length ? reqs.map((req) => `<tr>
          <td><span class="cell-id">${esc(req.id)}</span></td>
          <td><div class="cell-main"><b role="heading" aria-level="2">${esc(req.title)}</b></div></td>
          <td><div class="flex" style="gap:4px;flex-wrap:wrap;">${pill(req.status)}${req.deferredTo ? '<span class="tag">已延期</span>' : ''}</div></td>
          <td>${priorityPill(req.priority)}</td>
          <td>${esc(req.owner)}</td>
        </tr>`).join('') : '<tr><td colspan="5">暂无关联需求</td></tr>'}</tbody>
      </table></div>
    </div>
    <div class="drawer-section">
      <div class="drawer-section-title">发布候选服务 · 需求 + 变更推导</div>
      <div class="pipeline-release-candidates">${candidates.length ? candidates.map((item) => {
        const prodRun = PIPELINES.find((run) => run.serviceId === item.serviceId && run.type === 'prod' && run.releaseId === release.id);
        return `<div class="pipeline-release-candidate"><span class="tag">${esc(item.serviceId)}</span><div><b>${item.changed ? esc(item.candidateVersion || '待构建') : '无代码变更'}</b><small>${item.verified ? esc(item.verifiedDigest) : '无有效 test 验证'}</small></div><span class="pill ${prodRun?.status === '成功' ? 'success' : prodRun?.status === '失败' || prodRun?.status === '已回滚' ? 'danger' : item.eligible ? 'info' : 'neutral'}">${prodRun ? esc(prodRun.status) : item.eligible ? '待发布' : esc(item.reason)}</span></div>`;
      }).join('') : '<div class="empty-table">尚未推导出候选服务</div>'}</div>
      <p class="pipeline-side-note">各服务独立审批、独立滚动发布；未变更服务保持原版本。不存在整批统一审批。</p>
    </div>
    <p class="hint">发布排期提供时间窗口与候选服务，实际发布在服务流水线中按服务独立执行。</p>`;
    openPanel({ title: release.name, sub: `${release.id} · ${iteration?.name || ''} · 发布排期`, body, extraWide: true });
  }

  function openDocForm() {
    const reqs = projectRequirements(state.projectId);
    openPanel({
      title: '新建文档', sub: `${currentProject().name} · 项目知识库`, variant: 'modal',
      body: `<form id="doc-form" data-form="create-doc">
        <div class="field-row">
          <div class="field"><label for="new-doc-title">文档标题</label><input id="new-doc-title" name="title" class="input" required maxlength="80" placeholder="例如：支付回滚方案"></div>
          <div class="field"><label for="new-doc-type">文档类型</label><select id="new-doc-type" name="type" class="select">${docTypeOptions.map((type) => `<option ${type === '需求规格' ? 'selected' : ''}>${type}</option>`).join('')}</select></div>
        </div>
        <div class="field"><label for="new-doc-requirement">关联需求（可选）</label><select id="new-doc-requirement" name="requirementId" class="select"><option value="">不关联</option>${reqs.map((req) => `<option value="${req.id}">${esc(req.id)} · ${esc(req.title)}</option>`).join('')}</select></div>
        <div class="field"><label for="new-doc-content">初始内容（可选）</label><textarea id="new-doc-content" name="content" class="textarea" rows="4" placeholder="留空时自动生成一级标题"></textarea></div>
        <div class="form-hint">文档默认仅本项目可检索；创建后可在预览页同步到平台总库。</div>
        <div class="btn-row" style="justify-content:flex-end;margin-top:18px;"><button class="btn btn-outline" type="button" data-action="close-overlay">取消</button><button class="btn btn-primary" type="submit">创建并编辑</button></div>
      </form>`
    });
  }

  function submitDocCreate(form) {
    const data = new FormData(form);
    const title = String(data.get('title') || '').trim();
    const type = String(data.get('type') || '需求规格');
    const requirementId = String(data.get('requirementId') || '');
    const content = String(data.get('content') || '');
    if (!title) { toast('请填写文档标题。', 'warning'); return; }
    if (requirementId && !REQUIREMENTS.some((item) => item.id === requirementId && item.projectId === state.projectId)) { toast('关联需求不属于当前项目。', 'warning'); return; }
    const doc = {
      id: `doc-${++state.docSeq}`,
      projectId: state.projectId,
      requirementId: requirementId || null,
      title,
      type: docTypeOptions.includes(type) ? type : '需求规格',
      owner: '张明',
      status: '索引中',
      createdAt: nowDate(),
      updated: nowTime(),
      updatedBy: '张明',
      published: false,
      publishedAt: null,
      publishedBy: null,
      content: content.trim() ? content : `# ${title}\n\n`
    };
    DOCS.unshift(doc);
    audit('创建文档', doc.id, '成功', { after: { title: doc.title, type: doc.type, requirementId: doc.requirementId } });
    closeOverlay();
    navigate(`#/knowledge/${doc.id}/edit`);
    toast('文档已创建，正在索引。', 'success', '文档已创建');
    setTimeout(() => {
      doc.status = '已索引';
      if (state.route === `#/knowledge/${doc.id}/edit` || state.route === `#/knowledge/${doc.id}`) renderMain();
    }, 1200);
  }

  function openTaskForm() {
    const projectOptions = PROJECTS.map((project) => `<option value="${project.id}" ${project.id === state.projectId ? 'selected' : ''}>${esc(project.name)}</option>`).join('');
    openPanel({
      title: '启动 Agent 任务', sub: '任务会进入队列，由 Agent worker 执行', variant: 'modal',
      body: `<form id="task-form" data-form="new-task">
        <div class="field-row">
          <div class="field"><label for="task-agent">Agent 类型</label><select id="task-agent" name="agent" class="select" required><option>需求分析</option><option>方案设计</option><option>测试生成</option><option>Coding</option><option>运维诊断</option></select></div>
          <div class="field"><label for="task-project">项目</label><select id="task-project" name="projectId" class="select" required>${projectOptions}</select></div>
        </div>
        <div class="field"><label for="task-prompt">任务说明</label><textarea id="task-prompt" name="prompt" class="textarea" required placeholder="描述要 Agent 完成的工作"></textarea></div>
        <div class="field"><label for="task-req">关联需求（可选）</label><select id="task-req" name="requirementId" class="select"><option value="">不关联</option>${REQUIREMENTS.map((req) => `<option value="${req.id}">${esc(req.id)} · ${esc(req.title)}</option>`).join('')}</select></div>
        <div class="form-hint">任务令牌会绑定 project、task、agent 角色与能力白名单；沙箱不持有 prod 凭据。</div>
        <div class="btn-row" style="justify-content:flex-end;margin-top:18px;"><button class="btn btn-outline" type="button" data-action="close-overlay">取消</button><button class="btn btn-primary" type="submit">创建任务</button></div>
      </form>`
    });
  }

  function openPipelineForm(serviceId = null) {
    const services = projectApps(state.projectId);
    openPanel({
      title: '触发 MR 流水线', sub: '代码检查与测试 · 不构建镜像、不部署', variant: 'modal',
      body: `<form id="pipeline-form" data-form="run-pipeline">
        <div class="field"><label for="pipeline-service">服务</label><select id="pipeline-service" name="serviceId" class="select" required>${services.map((service) => `<option value="${service.id}" ${service.id === serviceId ? 'selected' : ''}>${esc(service.name)} · ${esc(serviceMeta(service.id)?.repository || '')}</option>`).join('')}</select></div>
        <div class="field-row"><div class="field"><label for="pipeline-branch">源分支</label><input id="pipeline-branch" name="branch" class="input" required value="feat/order-timeout" placeholder="例如：feat/order-timeout"></div><div class="field"><label for="pipeline-mr">关联 MR</label><input id="pipeline-mr" name="mrId" class="input" value="!130" required placeholder="例如：!130"></div></div>
        <div class="release-note">将执行代码检查、构建与测试、SAST、依赖漏洞与密钥扫描。MR 不构建镜像、不部署；通过后由人工审核合入集成分支。</div>
        <div class="btn-row" style="justify-content:flex-end;margin-top:18px;"><button class="btn btn-outline" type="button" data-action="close-overlay">取消</button><button class="btn btn-primary" type="submit">开始检查</button></div>
      </form>`
    });
  }

  function openProdRunForm(serviceId, releaseId = null) {
    const service = serviceById(serviceId);
    const meta = serviceMeta(serviceId);
    if (!service || !meta) return;
    const releases = projectIterations(service.projectId).flatMap((iteration) => iterationReleases(iteration.id));
    const selected = releaseById(releaseId) || releases.find((release) => releaseStatus(release) === '进行中' && releaseCandidates(release).some((item) => item.serviceId === serviceId && item.eligible)) || releases.find((release) => releaseStatus(release) === '进行中') || releases[0];
    const eligibility = selected ? prodEligibility(serviceId, selected.id) : { ok: false, reasons: ['当前项目还没有发布排期'] };
    const candidates = selected ? releaseCandidates(selected) : [];
    openPanel({
      title: `发起 Prod 流水线 · ${esc(service.name)}`, sub: '服务独立晋升 · 绑定 test 验证 digest 与发布窗口', variant: 'modal',
      body: releases.length ? `<form id="prod-run-form" data-form="create-prod-run">
        <input type="hidden" name="serviceId" value="${esc(serviceId)}">
        <div class="field"><label for="prod-release">发布排期</label><select id="prod-release" name="releaseId" class="select" data-action="prod-release-select" data-id="${esc(serviceId)}" required>${releases.map((release) => `<option value="${release.id}" ${selected?.id === release.id ? 'selected' : ''}>${esc(release.id)} · ${esc(release.name)} · ${releaseStatus(release)}</option>`).join('')}</select></div>
        <div class="service-version-strip"><div><span>候选版本</span><b>${esc(meta.candidateVersion || '—')}</b><small>${esc(meta.testVerifiedDigest || '无有效 test 验证')}</small></div><div><span>当前 prod</span><b>${esc(service.envs.prod?.version || '未部署')}</b><small>${esc(service.envs.prod?.digest || '—')}</small></div><div><span>审批角色</span><b>生产审批人</b><small>项目创建人默认拥有 · 可自审</small></div></div>
        ${eligibility.ok ? '<div class="release-note">预检通过：服务属于本次候选、处于发布窗口、test 验证有效，digest 可用于滚动发布。</div>' : `<div class="pipeline-gate-errors"><b>暂不能发起 Prod 流水线</b><ul>${eligibility.reasons.map((reason) => `<li>${esc(reason)}</li>`).join('')}</ul></div>`}
        <div class="drawer-section" style="margin-top:14px;"><div class="drawer-section-title">本次候选服务</div><div class="pipeline-release-candidates">${candidates.length ? candidates.map((item) => `<div class="pipeline-release-candidate"><span class="tag">${esc(item.serviceId)}</span><div><b>${item.changed ? esc(item.candidateVersion || '待构建') : '无代码变更'}</b><small>${item.verified ? esc(item.verifiedDigest) : '无有效 test 验证'}</small></div><span class="pill ${item.eligible ? 'success' : 'neutral'}">${item.eligible ? '可发布' : esc(item.reason)}</span></div>`).join('') : '<div class="empty-table">该发布排期没有推导出候选服务</div>'}</div></div>
        <div class="btn-row" style="justify-content:flex-end;margin-top:18px;"><button class="btn btn-outline" type="button" data-action="close-overlay">取消</button><button class="btn btn-primary" type="submit" ${eligibility.ok ? '' : 'disabled'}>提交并等待审批</button></div>
      </form>` : '<div class="empty"><h2>请先创建发布排期</h2><p>Prod 流水线必须关联当前迭代中处于发布窗口内的发布排期。</p></div>'
    });
  }

  function openNewUserForm() {
    openPanel({
      title: '新增用户', sub: '平台自建虚拟账号 · 一人一号', variant: 'modal',
      body: `<form id="user-form" data-form="new-user">
        <div class="field-row"><div class="field"><label for="user-name">姓名</label><input id="user-name" name="name" class="input" required></div><div class="field"><label for="user-username">用户名</label><input id="user-username" name="username" class="input" required></div></div>
        <div class="field"><label for="user-role">角色</label><select id="user-role" name="role" class="select"><option>Developer</option><option>项目 Maintainer</option><option>项目 Owner</option><option>审计员</option><option>平台管理员</option></select></div>
        <div class="field"><label for="user-project">项目</label><select id="user-project" name="project" class="select">${PROJECTS.map((project) => `<option>${esc(project.name)}</option>`).join('')}<option>全部项目</option></select></div>
        <div class="form-hint">管理员、平台运维、prod 审批人强制 MFA。</div>
        <div class="btn-row" style="justify-content:flex-end;margin-top:18px;"><button class="btn btn-outline" type="button" data-action="close-overlay">取消</button><button class="btn btn-primary" type="submit">创建用户</button></div>
      </form>`
    });
  }

  function openQuotaForm(projectId) {
    const project = projectById(projectId);
    openPanel({
      title: '调整配额', sub: `${project?.name || ''} · 资源配额`, variant: 'modal',
      body: `<form id="quota-form" data-form="quota">
        <div class="field-row"><div class="field"><label>CPU 上限</label><input class="input" name="cpu" value="64 核"></div><div class="field"><label>内存上限</label><input class="input" name="mem" value="128 Gi"></div></div>
        <div class="field-row"><div class="field"><label>Pod 上限</label><input class="input" name="pods" value="60"></div><div class="field"><label>存储上限</label><input class="input" name="storage" value="500 Gi"></div></div>
        <div class="form-hint">配额变更会影响项目内所有应用与 Agent 任务，需平台管理员审批。</div>
        <div class="btn-row" style="justify-content:flex-end;margin-top:18px;"><button class="btn btn-outline" type="button" data-action="close-overlay">取消</button><button class="btn btn-primary" type="submit">保存配额</button></div>
      </form>`
    });
  }

  /* ---------------- events ---------------- */
  function bindEvents() {
    document.addEventListener('pointerdown', () => {
      if (document.activeElement?.id === 'doc-search') docSearchPointerDown = true;
    }, true);
    document.addEventListener('pointerup', () => { docSearchPointerDown = false; }, true);
    document.addEventListener('pointercancel', () => { docSearchPointerDown = false; }, true);

    document.addEventListener('click', (event) => {
      if (event.target.closest('.switch')) return;
      const target = event.target.closest('[data-action]');
      if (target) {
        const action = target.dataset.action;
        const id = target.dataset.id;
        if (action === 'nav') {
          navigate(target.dataset.route);
          closeDropdowns();
          return;
        }
        if (action === 'toggle-mobile-nav') {
          setMobileNav(!$('#shell').classList.contains('mobile-nav-open'));
          return;
        }
        if (action === 'close-mobile-nav') { setMobileNav(false); return; }
        if (action === 'skip-main') { event.preventDefault(); $('#main').focus(); return; }
        if (action === 'close-overlay') { closeOverlay(); return; }
        if (action === 'open-nav-config') { closeDropdowns(); openConfigDrawer(); return; }
        if (action === 'save-nav') { closeOverlay(); toast('入口配置已保存（演示）。', 'success'); return; }
        if (action === 'reset-nav') { state.navConfig = DEFAULT_NAV.map((item) => ({ ...item })); renderTopbar(); openConfigDrawer(); toast('已恢复默认入口。', 'info'); return; }
        if (action === 'move-nav') { moveNav(id, Number(target.dataset.dir)); return; }
        if (action === 'notifications') { renderNotifications(); $('#notif-dropdown').classList.toggle('open'); $('#avatar-menu').classList.remove('open'); return; }
        if (action === 'avatar') { renderAvatarMenu(); $('#avatar-menu').classList.toggle('open'); $('#notif-dropdown').classList.remove('open'); return; }
        if (action === 'notif-read-all') { state.notificationsRead = true; renderNotifications(); renderTopbar(); toast('通知已全部标为已读。', 'info'); return; }
        if (action === 'notif-item') { state.notificationsRead = true; renderNotifications(); renderTopbar(); navigate(target.dataset.route); return; }
        if (action === 'search-result') { handleSearchResult(target.dataset.type, target.dataset.id, target.dataset.route); return; }
        if (action === 'toast') { toast(target.dataset.msg || '演示操作', 'info'); return; }
        if (action === 'profile') { openProfileDrawer(); return; }
        if (action === 'logout') {
          const previewTaskId = state.preview.taskId;
          const hadPreview = previewTaskId && ['building', 'running', 'error'].includes(state.preview.status);
          if (hadPreview) closePreview('logout', { silent: true, render: false });
          toast(hadPreview ? '演示环境：已退出登录，预览沙箱已关闭。' : '演示环境：未执行退出登录。', 'info', hadPreview ? '预览已关闭' : '');
          closeDropdowns();
          if (hadPreview && (isPreviewRoute(previewTaskId) || taskIdFromRoute() === previewTaskId)) renderMain();
          return;
        }
        if (action === 'project-switch') { openProjectSwitcher(); return; }
        if (action === 'switch-project') { switchProject(id); return; }
        if (action === 'open-project') { openProject(id); return; }
        if (action === 'new-project') { openProjectForm(); return; }
        if (action === 'release-project') { openReleaseProject(id); return; }
        if (action === 'confirm-release-project') { confirmReleaseProject(id); return; }
        if (action === 'add-member') { openMemberForm(); return; }
        if (action === 'members-page') { state.membersPage = Number(target.dataset.page) || 1; renderMain(); return; }
        if (action === 'members-tab') { state.membersTab = target.dataset.tab === 'roles' ? 'roles' : 'members'; renderMain(); return; }
        if (action === 'remove-member') { openRemoveMember(id); return; }
        if (action === 'confirm-remove-member') { confirmRemoveMember(id); return; }
        if (action === 'new-requirement') { openRequirementForm(); return; }
        if (action === 'new-defect') { openDefectForm(); return; }
        if (action === 'new-task') { openTaskForm(); return; }
        if (action === 'new-doc') { openDocForm(); return; }
        if (action === 'new-release') { openReleaseForm(); return; }
        if (action === 'open-release') { openReleaseDrawer(id); return; }
        if (action === 'req-tab') { state.reqTab = target.dataset.tab; if (taskIdFromRoute()) { navigate('#/requirements'); return; } renderMain(); return; }
        if (action === 'agent-tab') { state.agentTab = target.dataset.tab; renderMain(); return; }
        if (action === 'obs-tab') { state.obsTab = target.dataset.tab; navigate(target.dataset.tab === 'traces' ? '#/observability/traces' : '#/observability'); return; }
        if (action === 'obs-view') { state.obsView = target.dataset.view === 'quality' ? 'quality' : 'delivery'; renderMain(); return; }
        if (action === 'api-tab') { state.apiTab = target.dataset.tab; navigate(target.dataset.tab === 'changes' ? '#/apis/changes' : '#/apis'); return; }
        if (action === 'open-api') { state.apiTab = isApiChangesRoute() ? 'changes' : 'list'; const projectId = target.dataset.project || apiById(id)?.projectId || state.projectId; navigate(`#/projects/${encodeURIComponent(projectId)}/apis/${encodeURIComponent(id)}`); return; }
        if (action === 'back-api-list') { navigate(state.apiTab === 'changes' ? '#/apis/changes' : '#/apis'); return; }
        if (action === 'api-method-filter') { state.apiMethodFilter = target.dataset.method; state.apiServicePage = 1; state.apiEndpointPage = 1; renderMain(); return; }
        if (action === 'api-change-type-filter') { state.apiChangeTypeFilter = target.dataset.type; state.apiChangePage = 1; renderMain(); return; }
        if (action === 'api-breaking-filter') { state.apiChangeBreakingOnly = !state.apiChangeBreakingOnly; state.apiChangePage = 1; renderMain(); return; }
        if (action === 'api-reset-filters') { resetApiFilters(); renderMain(); return; }
        if (action === 'api-change-reset-filters') { state.apiChangeSearch = ''; state.apiChangeAppFilter = 'all'; state.apiChangeServiceFilter = 'all'; state.apiChangeTypeFilter = 'all'; state.apiChangeIterationFilter = 'all'; state.apiChangeBreakingOnly = false; state.apiChangePage = 1; renderMain(); return; }
        if (action === 'api-service-page') { state.apiServicePage = Math.max(1, Number(target.dataset.page) || 1); state.apiEndpointPage = 1; renderMain(); return; }
        if (action === 'api-endpoint-page') { state.apiEndpointPage = Math.max(1, Number(target.dataset.page) || 1); renderMain(); return; }
        if (action === 'api-change-page') { state.apiChangePage = Math.max(1, Number(target.dataset.page) || 1); renderMain(); return; }
        if (action === 'open-api-change-drawer') { openApiChangeDrawer(id); return; }
        if (action === 'toggle-detail-code') { const pre = document.getElementById(target.dataset.target); if (pre) { const expanded = pre.classList.toggle('expanded'); target.setAttribute('aria-expanded', String(expanded)); target.textContent = expanded ? '收起完整内容 ←' : '展开完整内容 →'; } return; }
        if (action === 'copy-api-curl') { copyApiCurl(id); return; }
        if (action === 'api-download-openapi') { toast('演示环境：已生成规范化 OpenAPI 包（单服务），写入审计。', 'success', '导出 OpenAPI'); return; }
        if (action === 'api-open-source') { toast('演示环境：将打开 Gitea 中的 server/openapi.yaml，并定位到对应行。', 'info', '查看契约文件'); return; }
        if (action === 'test-tab') { state.testTab = target.dataset.tab === 'coverage' ? 'coverage' : 'catalog'; navigate(state.testTab === 'coverage' ? '#/tests/coverage' : '#/tests'); return; }
        if (action === 'test-view') { state.testView = target.dataset.view === 'service' ? 'service' : 'requirement'; renderMain(); return; }
        if (action === 'test-type-filter') { state.testTypeFilter = target.dataset.type || 'all'; state.testCasePage = 1; state.testIndexPage = 1; renderMain(); return; }
        if (action === 'test-iteration-all') { state.testIterationFilter = 'all'; state.testCasePage = 1; state.testIndexPage = 1; renderMain(); return; }
        if (action === 'select-test-requirement') { state.testRequirementFilter = id || 'all'; state.testCasePage = 1; renderMain(); return; }
        if (action === 'test-case-page') { state.testCasePage = Math.max(1, Number(target.dataset.page) || 1); renderMain(); return; }
        if (action === 'test-index-page') { state.testIndexPage = Math.max(1, Number(target.dataset.page) || 1); renderMain(); return; }
        if (action === 'test-reset-filters') { resetTestFilters(); renderMain(); return; }
        if (action === 'open-test-case') { navigate(`#/tests/cases/${encodeURIComponent(id)}`); return; }
        if (action === 'back-test-list') { navigate(state.testTab === 'coverage' ? '#/tests/coverage' : '#/tests'); return; }
        if (action === 'test-artifact') { openTestArtifactDrawer(id, target.dataset.kind || 'plan'); return; }
        if (action === 'test-evidence') { openTestCaseEvidence(id); return; }
        if (action === 'test-copy-link') {
          const link = `${location.origin}${location.pathname}#/tests/cases/${encodeURIComponent(id)}`;
          const done = () => toast('用例链接已复制，受项目权限约束。', 'success', '已复制链接');
          if (navigator.clipboard?.writeText) navigator.clipboard.writeText(link).then(done).catch(() => toast(link, 'info', '复制链接'));
          else toast(link, 'info', '复制链接');
          return;
        }
        if (action === 'test-open-code') {
          const testCase = testCaseById(id);
          toast(`演示环境：将打开 Gitea 中的 ${testCase?.codeRef || '测试代码'}，并定位到对应行。`, 'info', '查看代码引用');
          return;
        }
        if (action === 'test-open-plan-doc') {
          const plan = testPlanById(id);
          toast(`演示环境：将打开 ${plan?.artifact?.plan || 'test-plan.md'}，并写入访问审计。`, 'info', '测试计划文档');
          return;
        }
        if (action === 'open-test-for-req') { openTestForRequirement(id); return; }
        if (action === 'open-test-coverage-for-req') { openTestCoverageForRequirement(id); return; }
        if (action === 'open-test-plan-from-artifact') { openTestPlanFromArtifact(target.dataset.req || '', target.dataset.plan || ''); return; }
        if (action === 'task-tab') {
          const taskId = target.dataset.id || taskIdFromRoute();
          if (!taskId) return;
          navigate(target.dataset.tab === 'trace' ? `#/tasks/${encodeURIComponent(taskId)}/trace` : `#/tasks/${encodeURIComponent(taskId)}`);
          return;
        }
        if (action === 'trace-view') { state.traceView = target.dataset.view === 'simple' ? 'simple' : 'full'; renderMain(); return; }
        if (action === 'trace-page') { state.tracePage = Math.max(1, Number(target.dataset.page) || 1); renderMain(); return; }
        if (action === 'open-trace') { navigate(`#/tasks/${encodeURIComponent(id)}/trace`); return; }
        if (action === 'trace-step') { openTraceStepDrawer(target.dataset.task, target.dataset.step); return; }
        if (action === 'trace-copy-link') { copyTraceLink(target.dataset.id); return; }
        if (action === 'trace-export') { toast('支持包已生成（演示）：执行记录 + 日志摘要 + 配置摘要。', 'success', '导出支持包'); return; }
        if (action === 'trace-to-task') { closeOverlay(); navigate(`#/tasks/${encodeURIComponent(target.dataset.id)}`); return; }
        if (action === 'trace-artifact') { openTraceArtifactDrawer(target.dataset.kind, target.dataset.id, target.dataset.task); return; }
        if (action === 'trace-artifact-mr') { closeOverlay(); openMrPage(target.dataset.repo, target.dataset.id); return; }
        if (action === 'trace-artifact-diff') { openTaskFileDiff(target.dataset.id, target.dataset.path); return; }
        if (action === 'req-page') { state.reqPage = Number(target.dataset.page) || 1; renderMain(); return; }
        if (action === 'reset-req-filters') { resetRequirementFilters(); renderMain(); return; }
        if (action === 'defect-page') { state.defectPage = Number(target.dataset.page) || 1; renderMain(); return; }
        if (action === 'reset-defect-filters') { resetDefectFilters(); renderMain(); return; }
        if (action === 'open-defect') { openDefectDrawer(id); return; }
        if (action === 'assign-defect-agent') { assignDefectAgent(id); return; }
        if (action === 'view-defect-task') { closeOverlay(); openTaskPage(id); return; }
        if (action === 'open-req') { openRequirementDrawer(id); return; }
        if (action === 'save-req-edit') { saveRequirementEdit(id); return; }
        if (action === 'add-req-comment') { addRequirementComment(id); return; }
        if (action === 'req-detail-tab') { switchRequirementDetailTab(target.dataset.tab); return; }
        if (action === 'defer-req') { openDeferForm(id); return; }
        if (action === 'open-repo') { openRepoPage(id); return; }
        if (action === 'repo-tab') { state.repoTab = target.dataset.tab; renderMain(); return; }
        if (action === 'repo-file') { state.repoFile = target.dataset.path; state.repoTab = 'code'; renderMain(); return; }
        if (action === 'open-mr-page') { openMrPage(target.dataset.repo, id); return; }
        if (action === 'mr-tab') { switchMrTab(target.dataset.tab); if (!target.closest('.mr-tabs')) focusMrTab(target.dataset.tab); return; }
        if (action === 'mr-refresh') { refreshCurrentMr(); return; }
        if (action === 'mr-retry') { const info = repoRouteInfo(); if (info?.mrNumber) { ensureMrLoaded(info.repoId, info.mrNumber, { refresh: true }); renderMain(); } return; }
        if (action === 'mr-line-comment') { openLineComposer(target.dataset); return; }
        if (action === 'mr-line-cancel') { state.mrLineComposer = null; renderMain(); return; }
        if (action === 'mr-line-submit') { submitLineComment(); return; }
        if (action === 'mr-open-file') { switchMrTab('files'); focusMrTab('files'); revealMrDiff(target.dataset.path); return; }
        if (action === 'open-mr-diff-line') { switchMrTab('files'); focusMrTab('files'); revealMrDiff(target.dataset.path, Number(target.dataset.line), target.dataset.side || ''); return; }
        if (action === 'mr-files-expand') { $$('.mr-diff-files .mr-diff-file').forEach((el) => { el.open = true; }); return; }
        if (action === 'mr-files-collapse') { $$('.mr-diff-files .mr-diff-file').forEach((el) => { el.open = false; }); return; }
        if (action === 'mr-commits-expand') { $$('.mr-commit').forEach((el) => { el.open = true; }); return; }
        if (action === 'mr-commits-collapse') { $$('.mr-commit').forEach((el) => { el.open = false; }); return; }
        if (action === 'back-repo-list') { navigate('#/code'); return; }
        if (action === 'back-repo-mrs') { state.repoTab = 'mrs'; state.mrTab = 'overview'; state.mrLoad = { key: null, status: 'idle', error: null, fetchedAt: null, seq: 0, promise: null }; state.mrData = null; state.mrLineComposer = null; const info = repoRouteInfo(); if (info) navigate(`#/code/${encodeURIComponent(info.repoId)}`); return; }
        if (action === 'add-mr-comment') { addMrComment(id); return; }
        if (action === 'request-changes') { openRequestChanges(id); return; }
        if (action === 'dismiss-changes') { dismissCurrentChanges(id); return; }
        if (action === 'mr-merge') { openMergeDialog(id); return; }
        if (action === 'open-task-preview') { closeOverlay(); openTaskPreview(id); return; }
        if (action === 'back-task-detail') { navigate(`#/tasks/${encodeURIComponent(id)}`); return; }
        if (action === 'start-task-preview') { startPreview(id); renderMain(); return; }
        if (action === 'preview-reopen' || action === 'preview-rebuild') { startPreview(id || state.preview.taskId); renderMain(); return; }
        if (action === 'preview-close') { closePreview('manual'); return; }
        if (action === 'preview-keepalive') { resetPreviewIdle(); return; }
        if (action === 'preview-mode') { setPreviewMode(target.dataset.mode); return; }
        if (action === 'preview-device') { setPreviewDevice(target.dataset.device); return; }
        if (action === 'preview-open-tab') { openPreviewInNewTab(); return; }
        if (action === 'open-task') { openTaskDrawer(id); return; }
        if (action === 'open-task-page') { closeOverlay(); openTaskPage(id); return; }
        if (action === 'back-task') { backFromTask(); return; }
        if (action === 'interrupt-task-page') { interruptTaskPage(id); return; }
        if (action === 'rerun-task-page') { rerunTaskPage(id); return; }
        if (action === 'send-task-message') { sendTaskMessage(); return; }
        if (action === 'task-jump-latest') { state.taskAutoScroll = true; scrollTaskToLatest(); const jump = $('#task-jump-latest'); if (jump) jump.hidden = true; return; }
        if (action === 'task-file-diff') { openTaskFileDiff(id, target.dataset.path); return; }
        if (action === 'approve-task') { approveTask(id); return; }
        if (action === 'reject-task') { rejectTask(id); return; }
        if (action === 'cancel-task') { openCancelTask(id); return; }
        if (action === 'confirm-cancel-task') { confirmCancelTask(id); return; }
        if (action === 'retry-task') { retryTask(id); return; }
        if (action === 'approve-mr') { approveMr(id); return; }
        if (action === 'knowledge-tab') {
          state.knowledgeTab = target.dataset.tab;
          state.knowledgeSearch = '';
          state.knowledgeType = 'all';
          state.knowledgeReq = 'all';
          state.knowledgeSource = 'all';
          renderMain();
          return;
        }
        if (action === 'open-doc-page') { navigate(target.dataset.scope === 'global' ? `#/knowledge/global/${id}` : `#/knowledge/${id}`); return; }
        if (action === 'back-to-knowledge') { state.knowledgeTab = target.dataset.tab || 'project'; navigate('#/knowledge'); return; }
        if (action === 'edit-doc') { navigate(`#/knowledge/${id}/edit`); return; }
        if (action === 'doc-format') { applyDocFormat(target.dataset.format); return; }
        if (action === 'cancel-doc-edit') { cancelDocEdit(id); return; }
        if (action === 'back-doc-preview') { cancelDocEdit(id); return; }
        if (action === 'continue-doc-edit') { closeOverlay(); return; }
        if (action === 'confirm-doc-discard') {
          const targetRoute = state.pendingDocRoute || `#/knowledge/${id}`;
          const pendingProject = state.pendingProjectSwitch;
          state.pendingDocRoute = null;
          state.pendingProjectSwitch = null;
          state.docLeaveApproved = true;
          closeOverlay();
          if (pendingProject) {
            const project = projectById(pendingProject);
            if (project) {
              state.projectId = project.id;
              state.iterationId = project.iterationId;
              state.reqTab = 'list';
              resetRequirementFilters();
              resetDefectFilters();
              resetKnowledgeFilters();
              resetApiFilters();
              state.pipelineRunFilter = 'all';
              state.membersPage = 1;
              state.docContext = null;
              toast(`已切换到 ${project.name}。`, 'info');
              navigate('#/requirements', { force: true });
              return;
            }
          }
          navigate(targetRoute, { force: true });
          return;
        }
        if (action === 'rebuild-index') { rebuildIndex(); return; }
        if (action === 'pipeline-tab') { state.pipelineTab = target.dataset.tab; renderMain(); return; }
        if (action === 'pipeline-run-filter') { state.pipelineRunFilter = target.dataset.filter; state.pipelineRunPage = 1; renderMain(); return; }
        if (action === 'pipeline-service-page') { state.pipelineServicePage = Math.max(1, Number(target.dataset.page) || 1); renderMain(); return; }
        if (action === 'pipeline-run-page') { state.pipelineRunPage = Math.max(1, Number(target.dataset.page) || 1); renderMain(); return; }
        if (action === 'open-service-pipeline') { state.servicePipelineTab = target.dataset.type || 'mr'; navigate(`#/pipelines/service/${encodeURIComponent(id)}`); return; }
        if (action === 'service-pipeline-tab') { state.servicePipelineTab = target.dataset.tab; renderMain(); return; }
        if (action === 'back-pipeline-list') { state.pipelineTab = 'services'; navigate('#/pipelines'); return; }
        if (action === 'open-pipeline-run') { navigate(`#/pipelines/runs/${encodeURIComponent(id)}`); return; }
        if (action === 'open-run') { navigate(`#/pipelines/runs/${encodeURIComponent(id)}`); return; }
        if (action === 'back-service-pipeline') { state.servicePipelineTab = target.dataset.type || 'mr'; navigate(`#/pipelines/service/${encodeURIComponent(id)}`); return; }
        if (action === 'open-pipeline-mr') { closeOverlay(); openMrPage(target.dataset.repo, id); return; }
        if (action === 'rerun-pipeline') { rerunPipeline(id); return; }
        if (action === 'run-pipeline') { openPipelineForm(); return; }
        if (action === 'new-mr-run') { openPipelineForm(id); return; }
        if (action === 'new-prod-run') { openProdRunForm(id); return; }
        if (action === 'deploy-test-run') { deployTestRun(id); return; }
        if (action === 'approve-prod-run') { approveProdRun(id); return; }
        if (action === 'deploy-prod-run') { deployProdRun(id); return; }
        if (action === 'rollback-pipeline') { rollbackPipelineDeployment(id); return; }
        if (action === 'simulate-pipeline-failure') { simulatePipelineFailure(id); return; }
        if (action === 'open-stage-log') { openStageLogPanel(target.dataset.run, Number(target.dataset.index)); return; }
        if (action === 'env-switch') { state.env = target.dataset.env; renderMain(); return; }
        if (action === 'open-app') { openAppDrawer(id); return; }
        if (action === 'open-url') { const app = appById(id); if (app) toast(app.envs[state.env]?.url || '演示地址', 'info', '统一域名'); return; }
        if (action === 'app-rollback') { toast('演示：已回滚到上一版本并写入审计。', 'success', '回滚完成'); closeOverlay(); return; }
        if (action === 'time-range') { state.timeRange = target.dataset.range; renderMain(); return; }
        if (action === 'open-alert') { openAlertDrawer(id); return; }
        if (action === 'resolve-alert') { resolveAlert(id); return; }
        if (action === 'create-ops-task') { createOpsTask(id); return; }
        if (action === 'refresh-policy') { state.policyVersion += 0; toast(`策略已是最新 v${state.policyVersion}。`, 'info'); return; }
        if (action === 'cap-risk') { state.capRisk = target.dataset.risk; renderMain(); return; }
        if (action === 'copy-schema') { copySchema(id); return; }
        if (action === 'new-user') { openNewUserForm(); return; }
        if (action === 'toggle-user') { toggleUser(id); return; }
        if (action === 'open-user') { openUserDrawer(id); return; }
        if (action === 'adjust-quota') { openQuotaForm(id); return; }
        if (action === 'export-audit') { toast('已导出审计日志（演示，CSV）。', 'success'); return; }
        if (action === 'open-audit') { openAuditDrawer(id); return; }
        if (action === 'platform-rollback') { toast('演示：平台版本回滚到 v1.8.1。', 'success', '平台回滚'); return; }
      }
    });

    document.addEventListener('change', (event) => {
      const target = event.target.closest('[data-action]');
      if (!target) return;
      const action = target.dataset.action;
      const id = target.dataset.id;
      if (action === 'pipeline-type-filter') { state.pipelineTypeFilter = target.value; state.pipelineRunPage = 1; renderMain(); return; }
      if (action === 'trace-project') { state.traceProject = target.value; state.tracePage = 1; renderMain(); return; }
      if (action === 'trace-agent') { state.traceAgent = target.value; state.tracePage = 1; renderMain(); return; }
      if (action === 'trace-status') { state.traceStatus = target.value; state.tracePage = 1; renderMain(); return; }
      if (action === 'api-app-filter') { state.apiAppFilter = target.value; state.apiServicePage = 1; state.apiEndpointPage = 1; renderMain(); return; }
      if (action === 'api-service-filter') { state.apiServiceFilter = target.value; state.apiServicePage = 1; state.apiEndpointPage = 1; renderMain(); return; }
      if (action === 'api-env-filter') { state.apiEnvFilter = target.value; state.apiServicePage = 1; state.apiEndpointPage = 1; renderMain(); return; }
      if (action === 'api-change-app-filter') { state.apiChangeAppFilter = target.value; state.apiChangePage = 1; renderMain(); return; }
      if (action === 'api-change-service-filter') { state.apiChangeServiceFilter = target.value; state.apiChangePage = 1; renderMain(); return; }
      if (action === 'api-change-iteration-filter') { state.apiChangeIterationFilter = target.value; state.apiChangePage = 1; renderMain(); return; }
      if (action === 'test-iteration-filter') { state.testIterationFilter = target.value; state.testCasePage = 1; state.testIndexPage = 1; renderMain(); return; }
      if (action === 'test-app-filter') { state.testAppFilter = target.value; state.testCasePage = 1; state.testIndexPage = 1; renderMain(); return; }
      if (action === 'test-service-filter') { state.testServiceFilter = target.value; state.testCasePage = 1; state.testIndexPage = 1; renderMain(); return; }
      if (action === 'test-result-filter') { state.testResultFilter = target.value; state.testCasePage = 1; state.testIndexPage = 1; renderMain(); return; }
      if (action === 'test-plan-select') { state.testPlanSelections[target.dataset.req] = target.value; state.testCasePage = 1; renderMain(); return; }
      if (action === 'prod-release-select') { openProdRunForm(id, target.value); return; }
      if (action === 'iteration-switch') { state.iterationId = target.value; resetRequirementFilters(); resetDefectFilters(); renderMain(); return; }
      if (action === 'req-status-filter') { state.reqStatusFilter = target.value; state.reqPage = 1; renderMain(); return; }
      if (action === 'req-priority-filter') { state.reqPriorityFilter = target.value; state.reqPage = 1; renderMain(); return; }
      if (action === 'req-owner-filter') { state.reqOwnerFilter = target.value; state.reqPage = 1; renderMain(); return; }
      if (action === 'req-app-filter') { state.reqAppFilter = target.value; state.reqPage = 1; renderMain(); return; }
      if (action === 'req-release-filter') { state.reqReleaseFilter = target.value; state.reqPage = 1; renderMain(); return; }
      if (action === 'req-release-select') { setRequirementRelease(id, target.value); return; }
      if (action === 'defect-severity-filter') { state.defectSeverityFilter = target.value; state.defectPage = 1; renderMain(); return; }
      if (action === 'defect-status-filter') { state.defectStatusFilter = target.value; state.defectPage = 1; renderMain(); return; }
      if (action === 'defect-priority-filter') { state.defectPriorityFilter = target.value; state.defectPage = 1; renderMain(); return; }
      if (action === 'defect-owner-filter') { state.defectOwnerFilter = target.value; state.defectPage = 1; renderMain(); return; }
      if (action === 'defect-req-filter') { state.defectReqFilter = target.value; state.defectPage = 1; renderMain(); return; }
      if (action === 'doc-type-filter') { state.knowledgeType = target.value; renderMain(); return; }
      if (action === 'doc-req-filter') { state.knowledgeReq = target.value; renderMain(); return; }
      if (action === 'doc-source-filter') { state.knowledgeSource = target.value; renderMain(); return; }
      if (action === 'repo-branch') { state.repoBranch = target.value; renderMain(); toast(`已切换到分支 ${target.value}（演示）。`, 'info'); return; }
      if (action === 'member-role') { changeMemberRole(id, target.value); return; }
      if (action === 'mcp-tool-change') { state.mcpTool = target.value; const form = target.closest('form'); if (form) { const args = form.querySelector('#mcp-args'); const cap = capabilityById(state.mcpTool); if (args && cap) args.value = JSON.stringify(cap.example, null, 2); } renderMain(); return; }
      if (action === 'obs-project') { state.obsProject = target.value; renderMain(); return; }
      if (action === 'toggle-nav') { const item = state.navConfig.find((nav) => nav.id === id); if (item) item.visible = target.checked; renderTopbar(); openConfigDrawer(); return; }
      if (action === 'toggle-rest' || action === 'toggle-mcp') { toggleCapability(id, action === 'toggle-rest' ? 'rest' : 'mcp'); return; }
      if (action === 'toggle-flag') { const flag = FLAGS.find((item) => item.id === id); if (flag) { flag.enabled = target.checked; audit('修改功能开关', flag.key, '成功', { before: { enabled: !target.checked }, after: { enabled: target.checked } }); toast(`${flag.name} 已${target.checked ? '开启' : '关闭'}。`, 'info'); renderMain(); } return; }
    });

    document.addEventListener('input', (event) => {
      const id = event.target.id;
      if (id === 'global-search') { renderSearchResults(event.target.value); return; }
      if (id === 'project-code') {
        const pos = event.target.selectionStart;
        event.target.value = event.target.value.toUpperCase().replace(/[^A-Z0-9-]/g, '');
        try { event.target.setSelectionRange(pos, pos); } catch (error) { /* noop */ }
        return;
      }
      if (id === 'req-id-filter') { state.reqIdFilter = event.target.value; state.reqPage = 1; rerenderPreserve('req-id-filter'); return; }
      if (id === 'req-title-filter') { state.reqTitleFilter = event.target.value; state.reqPage = 1; rerenderPreserve('req-title-filter'); return; }
      if (id === 'req-updated-filter') { state.reqUpdatedFilter = event.target.value; state.reqPage = 1; rerenderPreserve('req-updated-filter'); return; }
      if (id === 'defect-id-filter') { state.defectIdFilter = event.target.value; state.defectPage = 1; rerenderPreserve('defect-id-filter'); return; }
      if (id === 'defect-title-filter') { state.defectTitleFilter = event.target.value; state.defectPage = 1; rerenderPreserve('defect-title-filter'); return; }
      if (id === 'defect-updated-filter') { state.defectUpdatedFilter = event.target.value; state.defectPage = 1; rerenderPreserve('defect-updated-filter'); return; }
      if (id === 'doc-search') {
        state.knowledgeSearch = event.target.value;
        if (event.isComposing || docSearchPointerDown) return;
        rerenderPreserve('doc-search');
        return;
      }
      if (id === 'doc-content-input') {
        const value = event.target.value;
        if (!event.isComposing) {
          pushDocHistory(value, event.target.selectionStart, event.target.selectionEnd, state.docForceSnapshot);
          state.docForceSnapshot = false;
        }
        if (state.docPreviewTimer) clearTimeout(state.docPreviewTimer);
        state.docPreviewTimer = setTimeout(() => {
          state.docPreviewTimer = null;
          const preview = $('#doc-preview');
          if (preview) preview.innerHTML = renderMarkdown(value);
          const count = $('#doc-word-count');
          if (count) count.textContent = `字数 ${value.replace(/\s/g, '').length}`;
        }, 80);
        return;
      }
      if (id === 'cap-search') { state.capSearch = event.target.value; rerenderPreserve('cap-search'); return; }
      if (id === 'trace-search') { state.traceSearch = event.target.value; state.tracePage = 1; rerenderPreserve('trace-search'); return; }
      if (id === 'api-search') { state.apiSearch = event.target.value; state.apiServicePage = 1; state.apiEndpointPage = 1; rerenderPreserve('api-search'); return; }
      if (id === 'api-change-search') { state.apiChangeSearch = event.target.value; state.apiChangePage = 1; rerenderPreserve('api-change-search'); return; }
      if (id === 'test-search') { state.testSearch = event.target.value; state.testCasePage = 1; state.testIndexPage = 1; rerenderPreserve('test-search'); return; }
      if (id === 'audit-search') { state.auditSearch = event.target.value; rerenderPreserve('audit-search'); return; }
    });

    document.addEventListener('compositionend', (event) => {
      if (event.target.id !== 'doc-search') return;
      state.knowledgeSearch = event.target.value;
      if (event.isComposing || docSearchPointerDown) return;
      rerenderPreserve('doc-search');
    });

    document.addEventListener('submit', (event) => {
      const form = event.target.closest('form[data-form]');
      if (!form) return;
      event.preventDefault();
      const type = form.dataset.form;
      if (type === 'new-project') submitProject(form);
      else if (type === 'add-member') submitMember(form);
      else if (type === 'new-requirement') submitRequirement(form);
      else if (type === 'new-defect') submitDefect(form);
      else if (type === 'save-defect') saveDefectEdit(form);
      else if (type === 'defer-req') submitDefer(form);
      else if (type === 'new-task') submitTask(form);
      else if (type === 'new-release') submitRelease(form);
      else if (type === 'mr-request-changes') submitMrRequestChanges(form);
      else if (type === 'mr-merge') submitMrMerge(form);
      else if (type === 'run-pipeline') submitPipeline(form);
      else if (type === 'create-prod-run') submitProdRun(form);
      else if (type === 'save-doc') submitDocEdit(form);
      else if (type === 'create-doc') submitDocCreate(form);
      else if (type === 'mcp-test') submitMcpTest(form);
      else if (type === 'new-user') submitUser(form);
      else if (type === 'quota') { closeOverlay(); toast('配额已更新（演示）。', 'success'); audit('调整项目配额', form.querySelector('[name="cpu"]')?.value || 'quota', '成功'); renderMain(); }
    });

    document.addEventListener('keydown', (event) => {
      if (event.target.id === 'doc-content-input' && !event.isComposing) {
        const ctrl = event.ctrlKey || event.metaKey;
        const key = String(event.key).toLowerCase();
        if (ctrl && !event.shiftKey && key === 'z') { event.preventDefault(); undoDocEdit(); return; }
        if (ctrl && event.shiftKey && key === 'z') { event.preventDefault(); redoDocEdit(); return; }
        if (ctrl && key === 'y') { event.preventDefault(); redoDocEdit(); return; }
      }
      if (event.key === 'Tab') {
        const overlay = $('#overlay');
        if (overlay.classList.contains('open')) {
          const focusable = Array.from(overlay.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter((el) => el.offsetParent !== null);
          if (focusable.length) {
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
            else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
          }
        }
      }
      if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) {
        const tab = event.target.closest?.('.mr-detail .mr-tabs .mr-tab');
        if (tab) {
          event.preventDefault();
          const tabs = $$('.mr-detail .mr-tabs .mr-tab');
          let index = tabs.indexOf(tab);
          if (event.key === 'ArrowRight') index = (index + 1) % tabs.length;
          else if (event.key === 'ArrowLeft') index = (index - 1 + tabs.length) % tabs.length;
          else if (event.key === 'Home') index = 0;
          else index = tabs.length - 1;
          const next = tabs[index];
          if (next) { switchMrTab(next.dataset.tab); next.focus(); }
          return;
        }
        const apiTab = event.target.closest?.('.tabs [data-action="api-tab"]');
        if (apiTab) {
          event.preventDefault();
          const tabs = $$('.tabs [data-action="api-tab"]');
          let index = tabs.indexOf(apiTab);
          if (event.key === 'ArrowRight') index = (index + 1) % tabs.length;
          else if (event.key === 'ArrowLeft') index = (index - 1 + tabs.length) % tabs.length;
          else if (event.key === 'Home') index = 0;
          else index = tabs.length - 1;
          const next = tabs[index];
          if (next) next.click();
          return;
        }
        const testTab = event.target.closest?.('.tabs [data-action="test-tab"]');
        if (testTab) {
          event.preventDefault();
          const tabs = $$('.tabs [data-action="test-tab"]');
          let index = tabs.indexOf(testTab);
          if (event.key === 'ArrowRight') index = (index + 1) % tabs.length;
          else if (event.key === 'ArrowLeft') index = (index - 1 + tabs.length) % tabs.length;
          else if (event.key === 'Home') index = 0;
          else index = tabs.length - 1;
          const next = tabs[index];
          if (next) next.click();
          return;
        }
      }
      if (event.key === 'Escape') {
        if ($('#overlay').classList.contains('open')) { closeOverlay(); return; }
        if ($('#shell').classList.contains('mobile-nav-open')) { setMobileNav(false); return; }
        closeDropdowns();
      }
      if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('[data-action][tabindex="0"]')) {
        event.preventDefault();
        event.target.click();
      }
    });

    document.addEventListener('click', (event) => {
      if (!event.target.closest('.search-wrap')) $('#search-results')?.classList.remove('open');
      if (!event.target.closest('.notif-wrap')) $('#notif-dropdown')?.classList.remove('open');
      if (!event.target.closest('.avatar-wrap')) $('#avatar-menu')?.classList.remove('open');
    });

    window.addEventListener('message', (event) => {
      if (event.data?.type === 'preview-activity') resetPreviewIdle();
    });

    document.addEventListener('click', (event) => {
      if (state.preview.status === 'running' && event.target.closest?.('.preview-page')) resetPreviewIdle();
    });

    window.addEventListener('beforeunload', (event) => {
      if (!docEditDirty()) return;
      event.preventDefault();
      event.returnValue = '';
    });

    window.addEventListener('hashchange', () => {
      const next = location.hash || '#/projects';
      if (state.docLeaveApproved) {
        state.docLeaveApproved = false;
        state.route = next;
        render();
        return;
      }
      if (guardDocNavigation(next)) {
        if (location.hash !== state.route) history.replaceState(null, '', state.route);
        return;
      }
      state.route = next;
      render();
    });
  }

  function rerenderPreserve(id) {
    const el = document.getElementById(id);
    const start = el ? el.selectionStart : null;
    const end = el ? el.selectionEnd : null;
    renderMain();
    const next = document.getElementById(id);
    if (next) {
      next.focus();
      try { next.setSelectionRange(start, end); } catch (error) { /* noop */ }
    }
  }

  function moveNav(id, direction) {
    const index = state.navConfig.findIndex((item) => item.id === id);
    const next = index + direction;
    if (index < 0 || next < 0 || next >= state.navConfig.length) return;
    const [item] = state.navConfig.splice(index, 1);
    state.navConfig.splice(next, 0, item);
    renderTopbar();
    openConfigDrawer();
  }

  function handleSearchResult(type, id, route) {
    const input = $('#global-search');
    if (input) input.value = '';
    $('#search-results').classList.remove('open');
    if (type === 'project') {
      state.projectId = id;
      const project = projectById(id);
      state.iterationId = project?.iterationId || state.iterationId;
      navigate('#/requirements');
    } else if (type === 'requirement') {
      const req = requirementById(id);
      if (req) { state.projectId = req.projectId; state.iterationId = req.iterationId; state.pendingReqId = req.id; }
      navigate('#/requirements');
    } else if (type === 'task') {
      const task = taskById(id);
      if (task) openTaskPage(task.id);
    } else if (type === 'app') {
      const app = appById(id);
      if (app) { state.projectId = app.projectId; state.pendingAppId = app.id; }
      navigate('#/runtime');
    } else {
      navigate(route || '#/projects');
    }
  }

  function switchProject(id) {
    const project = projectById(id);
    if (!project) return;
    if (docEditDirty()) {
      state.pendingProjectSwitch = id;
      openDocDiscardModal('#/projects');
      return;
    }
    state.projectId = id;
    state.iterationId = project.iterationId;
    state.reqTab = 'list';
    resetRequirementFilters();
    resetDefectFilters();
    resetKnowledgeFilters();
    resetApiFilters();
    resetTestState();
    state.pipelineRunFilter = 'all';
    state.membersPage = 1;
    closeOverlay();
    const meta = ROUTES[state.route];
    toast(`已切换到 ${project.name}。`, 'info');
    if (meta && meta.sidebar === 'project') render();
    else navigate('#/projects');
  }

  function openProject(id) {
    const project = projectById(id);
    if (!project) return;
    state.projectId = id;
    state.iterationId = project.iterationId;
    state.reqTab = 'list';
    resetRequirementFilters();
    resetDefectFilters();
    resetKnowledgeFilters();
    resetApiFilters();
    resetTestState();
    state.membersPage = 1;
    navigate('#/requirements');
  }

  function openReleaseProject(id) {
    const project = projectById(id);
    if (!project) return;
    const iterationCount = ITERATIONS.filter((item) => item.projectId === id).length;
    const requirementCount = REQUIREMENTS.filter((item) => item.projectId === id).length;
    const defectCount = DEFECTS.filter((item) => item.projectId === id).length;
    const repoCount = REPOS.filter((item) => item.projectId === id).length;
    openPanel({
      title: '释放项目', sub: `${esc(project.name)} · ${esc(project.code)}`, variant: 'modal',
      body: `<div class="release-note"><b>释放后项目将被删除，且无法恢复。</b><br>将同时清理 ${iterationCount} 个迭代、${requirementCount} 条需求、${defectCount} 条缺陷、${repoCount} 个代码仓，以及关联的 Agent 任务、应用、流水线与发布排期。</div>`,
      footer: `<button class="btn btn-outline" type="button" data-action="close-overlay">取消</button><button class="btn btn-danger" type="button" data-action="confirm-release-project" data-id="${project.id}">确认释放</button>`
    });
  }

  function removeProjectData(project) {
    const projectId = project.id;
    const requirementIds = new Set(REQUIREMENTS.filter((item) => item.projectId === projectId).map((item) => item.id));
    const appIds = new Set(APPS.filter((item) => item.projectId === projectId).map((item) => item.id));
    const repoIds = new Set(REPOS.filter((item) => item.projectId === projectId).map((item) => item.id));
    const iterationIds = new Set(ITERATIONS.filter((item) => item.projectId === projectId).map((item) => item.id));
    const purge = (list, predicate) => {
      for (let index = list.length - 1; index >= 0; index -= 1) {
        if (predicate(list[index])) list.splice(index, 1);
      }
    };
    purge(PROJECTS, (item) => item.id === projectId);
    purge(ITERATIONS, (item) => item.projectId === projectId);
    purge(REQUIREMENTS, (item) => item.projectId === projectId);
    purge(DEFECTS, (item) => item.projectId === projectId);
    REQUIREMENTS.forEach((item) => { if (iterationIds.has(item.deferredTo)) item.deferredTo = 'backlog'; });
    purge(REQUIREMENT_COMMENTS, (item) => requirementIds.has(item.requirementId));
    purge(REQUIREMENT_HISTORY, (item) => requirementIds.has(item.requirementId));
    purge(TASKS, (item) => item.projectId === projectId);
    purge(RELEASES, (item) => item.projectId === projectId);
    purge(APPS, (item) => item.projectId === projectId);
    purge(PIPELINES, (item) => item.projectId === projectId || appIds.has(item.serviceId) || appIds.has(item.appId));
    purge(APPLICATIONS, (item) => item.projectId === projectId);
    Object.keys(SERVICE_META).forEach((serviceId) => { if (appIds.has(serviceId)) delete SERVICE_META[serviceId]; });
    delete PROJECT_APPROVERS[projectId];
    purge(ALERTS, (item) => item.projectId === projectId);
    purge(REPOS, (item) => item.projectId === projectId);
    repoIds.forEach((repoId) => {
      delete REPO_BRANCHES[repoId];
      delete REPO_FILES[repoId];
    });
    purge(DOCS, (item) => item.projectId === projectId);
    purge(MRS, (item) => item.projectId === projectId);
    purge(API_ENDPOINTS, (item) => item.projectId === projectId);
    purge(API_CHANGES, (item) => item.projectId === projectId);
    purge(API_SERVICE_CONTRACTS, (item) => item.projectId === projectId);
    purge(QUOTAS, (item) => item.projectId === projectId);
    USERS.forEach((user) => removeUserFromProjectList(user, project.name));
  }

  function confirmReleaseProject(id) {
    const project = projectById(id);
    if (!project) return;
    const { name, code } = project;
    const wasCurrent = state.projectId === id;
    removeProjectData(project);
    if (state.obsProject === id) state.obsProject = 'all';
    if (wasCurrent) {
      const next = PROJECTS[0];
      state.projectId = next ? next.id : null;
      state.iterationId = next ? next.iterationId : null;
      resetRequirementFilters();
      resetDefectFilters();
      resetKnowledgeFilters();
      resetApiFilters();
      state.membersPage = 1;
    }
    closeOverlay();
    render();
    audit('释放项目', `project:${code}`, '成功', { before: { name, code } });
    toast(`项目 ${name} 已释放。`, 'success', '项目已释放');
  }

  function approveTask(id) {
    const task = taskById(id);
    if (!task) return;
    const before = task.status;
    clearTaskTimers();
    task.status = '成功';
    task.progress = 100;
    task.updated = nowTime();
    if (task._events) {
      task._events.push({ type: 'system', time: nowTime(), content: '人工确认通过，任务完成。' });
      task._visibleEvents = task._events.length;
    }
    closeOverlay();
    renderMain();
    toast(`${task.id} 已通过审批，MR 可进入合并流程。`, 'success', '任务已通过');
    audit('审批 Agent 任务', task.id, '成功', { before: { status: before }, after: { status: '成功' } });
  }

  function rejectTask(id) {
    const task = taskById(id);
    if (!task) return;
    const before = task.status;
    clearTaskTimers();
    task.status = '待修改';
    task.updated = nowTime();
    if (task._events) {
      task._events.push({ type: 'system', time: nowTime(), content: '人工要求修改，任务退回 Agent 继续处理。' });
      task._visibleEvents = task._events.length;
    }
    closeOverlay();
    renderMain();
    toast(`${task.id} 已退回修改。`, 'warning', '已退回');
    audit('退回 Agent 任务', task.id, '成功', { before: { status: before }, after: { status: '待修改' } });
  }

  function openCancelTask(id) {
    const task = taskById(id);
    if (!task) return;
    openPanel({
      title: '中止任务', sub: `${task.id} · ${task.title}`, variant: 'modal',
      body: `<div class="release-note"><b>中止会停止 Agent worker、销毁沙箱并撤销任务令牌。</b><br>该操作会写审计，是否继续？</div>`,
      footer: `<button class="btn btn-outline" type="button" data-action="close-overlay">取消</button><button class="btn btn-danger" type="button" data-action="confirm-cancel-task" data-id="${task.id}">确认中止</button>`
    });
  }

  function confirmCancelTask(id) {
    const task = taskById(id);
    if (!task) return;
    task.status = '已取消';
    task.updated = nowTime();
    closeOverlay();
    renderMain();
    toast('任务已中止，沙箱与令牌已清理。', 'warning', '任务已取消');
    audit('中止 Agent 任务', task.id, '成功', { after: { status: '已取消' } });
  }

  function retryTask(id) {
    const task = taskById(id);
    if (!task) return;
    task.status = '运行中';
    task.progress = 12;
    task.updated = nowTime();
    markPreviewStaleForTask(task.id);
    closeOverlay();
    renderMain();
    toast('任务已重新入队。', 'info', '重试中');
    setTimeout(() => {
      task.status = '成功';
      task.progress = 100;
      task.summary = '重试完成：权限已补充，诊断结论已生成。';
      task.updated = nowTime();
      if (state.route === '#/agents') renderMain();
    }, 1800);
  }

  function openLineComposer(data) {
    state.mrLineComposer = {
      path: data.path,
      side: data.side || 'new',
      line: Number(data.line) || 0,
      sha: data.sha || '',
      code: data.text || '',
      draft: ''
    };
    renderMain();
    setTimeout(() => document.querySelector('#mr-line-input')?.focus(), 0);
  }

  async function submitLineComment() {
    const composer = state.mrLineComposer;
    const input = document.querySelector('#mr-line-input');
    const body = input ? input.value.trim() : '';
    if (!composer) return;
    if (!body) { toast('请输入行评论内容。', 'warning'); if (input) input.focus(); return; }
    const info = repoRouteInfo();
    if (!info?.mrNumber) return;
    try {
      await mockBff.addLineComment(info.repoId, `!${info.mrNumber}`, { ...composer, body });
      state.mrLineComposer = null;
      state.mrTab = 'files';
      await refreshCurrentMr({ refresh: true });
      toast('行评论已写入 Gitea review（演示）。', 'success', '评论已添加');
      audit('评论合并请求行', `${info.repoId}#${composer.path}:${composer.line}`, '成功', { after: { content: body, side: composer.side } });
    } catch (error) {
      showMockBffError(error, '行评论失败');
    }
  }

  function openRequestChanges(id) {
    const mr = getCurrentMr(id);
    if (!mr) return;
    openPanel({
      title: '请求修改',
      sub: `${mr.id} · ${mr.title}`,
      variant: 'modal',
      body: `<form id="mr-request-form" data-form="mr-request-changes" data-id="${mr.id}">
        <div class="field"><label for="mr-request-body">修改说明 <span class="req">*</span></label><textarea id="mr-request-body" name="body" class="textarea" rows="4" maxlength="1000" required placeholder="说明需要修改的内容、原因或验收点…"></textarea><div class="form-hint">提交后 MR 状态变为“待修改”，合并被阻断；撤回修改请求或 Agent 修复后可重新批准。</div></div>
      </form>`,
      footer: `<button class="btn btn-outline" type="button" data-action="close-overlay">取消</button><button class="btn btn-danger" type="submit" form="mr-request-form">提交修改请求</button>`
    });
  }

  async function submitMrRequestChanges(form) {
    const data = new FormData(form);
    const body = String(data.get('body') || '').trim();
    const mr = getCurrentMr(String(form.dataset.id || ''));
    if (!mr) return;
    if (!body) { toast('请填写修改说明。', 'warning'); return; }
    try {
      await mockBff.submitReview(mr.repoId, mr.id, { event: 'REQUEST_CHANGES', body });
      closeOverlay();
      state.mrTab = 'discussion';
      await refreshCurrentMr({ refresh: true });
      toast('已提交修改请求，合并被阻断。', 'warning', '请求修改');
      audit('请求修改合并请求', mr.id, '成功', { after: { status: '待修改' } });
    } catch (error) {
      showMockBffError(error, '提交修改请求失败');
    }
  }

  async function dismissCurrentChanges(id) {
    const mr = getCurrentMr(id);
    if (!mr) return;
    try {
      await mockBff.dismissChanges(mr.repoId, mr.id);
      state.mrTab = 'discussion';
      await refreshCurrentMr({ refresh: true });
      toast('已撤回修改请求。', 'success', '已撤回');
      audit('撤回修改请求', mr.id, '成功');
    } catch (error) {
      showMockBffError(error, '撤回失败');
    }
  }

  function openMergeDialog(id) {
    const mr = getCurrentMr(id);
    if (!mr) return;
    const readiness = mockBff.readiness(mr);
    const blockers = readiness.blockers.map((blocker) => `<li class="mr-blocker"><b>${esc(blocker.label)}</b>${blocker.detail ? `<span>${esc(blocker.detail)}</span>` : ''}</li>`).join('');
    openPanel({
      title: '合并 MR',
      sub: `${mr.id} · ${mr.title}`,
      variant: 'modal',
      body: `<form id="mr-merge-form" data-form="mr-merge" data-id="${mr.id}">
        <div class="mr-merge-readiness ${readiness.ready ? 'ready' : 'blocked'}"><div class="mr-merge-readiness-head">${readiness.ready ? '检查通过，可以合并' : '暂不可合并'}</div>${blockers ? `<ul class="mr-blockers">${blockers}</ul>` : '<p class="form-hint">审批、流水线与冲突检查均通过。</p>'}</div>
        <div class="field-row">
          <div class="field"><label for="mr-merge-method">合并方式</label><select id="mr-merge-method" name="method" class="select"><option value="squash">Squash（推荐）</option><option value="merge">Merge commit</option><option value="rebase">Rebase</option></select></div>
          <div class="field"><label for="mr-merge-message">合并说明</label><input id="mr-merge-message" name="message" class="input" maxlength="200" placeholder="可选，写入合并提交说明"></div>
        </div>
        <label class="check-row"><input type="checkbox" name="deleteBranch" checked> 合并后删除源分支 <code>${esc(mr.source)}</code></label>
        <div class="form-hint">合并以当前用户身份写回 Gitea；Agent bot 不能合并。</div>
      </form>`,
      footer: `<button class="btn btn-outline" type="button" data-action="close-overlay">取消</button><button class="btn btn-primary" type="submit" form="mr-merge-form" ${readiness.ready ? '' : 'disabled'}>${icon('check', 14)} 确认合并</button>`
    });
  }

  async function submitMrMerge(form) {
    const data = new FormData(form);
    const mr = getCurrentMr(String(form.dataset.id || ''));
    if (!mr) return;
    try {
      await mockBff.mergeMr(mr.repoId, mr.id, {
        method: String(data.get('method') || 'squash'),
        deleteBranch: data.get('deleteBranch') === 'on',
        message: String(data.get('message') || '').trim()
      });
      closeOverlay();
      state.mrTab = 'overview';
      await refreshCurrentMr({ refresh: true });
      toast(`${mr.id} 已合并。`, 'success', '合并完成');
      audit('合并合并请求', mr.id, '成功', { after: { status: '已合并', method: data.get('method') } });
    } catch (error) {
      if (error.code === 'MERGE_BLOCKED' && Array.isArray(error.details)) {
        toast(error.details.map((item) => item.label).join('；'), 'warning', '合并被阻断');
      } else {
        showMockBffError(error, '合并失败');
      }
    }
  }

  async function approveMr(id) {
    const mr = getCurrentMr(id);
    if (!mr) return;
    try {
      await mockBff.submitReview(mr.repoId, mr.id, { event: 'APPROVED' });
      state.mrTab = 'discussion';
      await refreshCurrentMr({ refresh: true });
      toast(`${mr.id} 已批准，等待合并。`, 'success', 'MR 已批准');
      audit('批准合并请求', mr.id, '成功', { after: { status: '已批准' } });
    } catch (error) {
      showMockBffError(error, '批准失败');
    }
  }

  function rebuildIndex() {
    toast('RAG 增量索引已触发，预计 2 分钟完成。', 'info', '索引中');
    toast('文档索引任务已提交（演示）。', 'info');
  }

  function appendPipelineEvent(run, type, text) {
    const time = nowTime();
    run.events.push({ time, type, text });
    run.logs += `\n[${time}] ${text}`;
  }

  function renderPipelineActivity() {
    if (state.route === '#/pipelines' || state.route.startsWith('#/pipelines/')) renderMain();
  }

  function schedulePipelineStep(run, delay, callback) {
    if (state.pipelineTimers[run.id]) clearTimeout(state.pipelineTimers[run.id]);
    const timer = setTimeout(() => {
      if (state.pipelineTimers[run.id] !== timer) return;
      delete state.pipelineTimers[run.id];
      if (!pipelineRunById(run.id)) return;
      callback();
      renderPipelineActivity();
    }, delay);
    state.pipelineTimers[run.id] = timer;
  }

  function setPipelineStage(run, name, status, duration = null) {
    const stage = run.stages.find((item) => item.name === name);
    if (!stage) return;
    stage.status = status;
    if (duration) stage.duration = duration;
    else if (status === '运行中' && (!stage.duration || stage.duration === '—')) stage.duration = '0m 05s';
  }

  function releaseCandidates(release) {
    if (!release) return [];
    const serviceIds = [...new Set((release.requirementIds || []).flatMap((requirementId) => {
      const requirement = requirementById(requirementId);
      return requirement?.projectId === release.projectId ? (requirement.apps || []) : [];
    }))];
    return serviceIds.map((serviceId) => {
      const service = serviceById(serviceId);
      const meta = serviceMeta(serviceId);
      if (!service || !meta || service.projectId !== release.projectId) return null;
      const verifiedRun = meta.testVerifiedDigest ? PIPELINES.find((run) => run.serviceId === serviceId && run.type === 'test' && run.status === '成功' && run.artifactDigest === meta.testVerifiedDigest && run.testVerification?.status === '有效') : null;
      const verified = !!verifiedRun;
      const hasProd = !!service.envs.prod;
      const changed = !!meta.changedSinceProd;
      const eligible = changed && verified && hasProd;
      const reason = !changed ? '无代码变更' : !verified ? '等待 test 验证' : !hasProd ? '未配置 prod 环境' : '';
      return { serviceId, service, meta, changed, verified, hasProd, eligible, reason, verifiedDigest: meta.testVerifiedDigest, candidateVersion: meta.candidateVersion, commit: verifiedRun?.commit || 'main', previousDigest: service.envs.prod?.digest || null, previousVersion: service.envs.prod?.version || null };
    }).filter(Boolean);
  }

  function prodEligibility(serviceId, releaseId, expectedDigest = null) {
    const service = serviceById(serviceId);
    const meta = serviceMeta(serviceId);
    const release = releaseById(releaseId);
    const reasons = [];
    if (!service || !meta) return { ok: false, reasons: ['服务不存在或已释放'] };
    if (!release || release.projectId !== service.projectId) return { ok: false, reasons: ['发布排期不存在或不属于当前项目'] };
    if (!meta.changedSinceProd) reasons.push('自上次 prod 后无代码变更，无需发布');
    if (releaseStatus(release) !== '进行中') reasons.push('当前不在发布窗口内');
    const candidate = releaseCandidates(release).find((item) => item.serviceId === serviceId);
    if (!candidate) reasons.push('服务不在本次发布候选清单中');
    else {
      if (!candidate.changed) reasons.push('自上次 prod 后无代码变更，无需发布');
      if (!candidate.verified) reasons.push('没有有效的 test 验证');
      if (!candidate.hasProd) reasons.push('服务未配置 prod 环境');
    }
    if (expectedDigest && expectedDigest !== meta.testVerifiedDigest) reasons.push('候选 digest 已变化，需要重新发起与审批');
    if (PIPELINES.some((run) => run.serviceId === serviceId && run.type === 'prod' && ['部署中', '验证中'].includes(run.status))) reasons.push('该服务已有进行中的 prod 部署');
    return { ok: reasons.length === 0, reasons, candidate, release };
  }

  function canDeployTest(projectId) {
    const project = projectById(projectId);
    const member = project?.members.find((item) => item.userId === 'u-1');
    return project?.owner === '张明' || ['Owner', 'Maintainer'].includes(member?.role);
  }

  function deployTestRun(id) {
    const run = pipelineRunById(id);
    if (!run || run.type !== 'test' || run.status !== '等待部署') { toast('当前运行不可部署测试环境。', 'warning'); return; }
    if (!canDeployTest(run.projectId)) { toast('只有项目 Maintainer 或 Owner 可以部署 test。', 'warning'); return; }
    if (!run.artifactDigest) { toast('镜像尚未推送到 Harbor，不能部署 test。', 'warning'); return; }
    if (state.pipelineTimers[run.id] || projectPipelines(run.projectId).some((item) => item.serviceId === run.serviceId && item.type === 'test' && ['部署中', '验证中'].includes(item.status))) { toast('该服务已有进行中的 test 部署。', 'info'); return; }
    const service = serviceById(run.serviceId);
    run.previousDigest = service.envs.test?.digest || null;
    run.previousVersion = service.envs.test?.version || null;
    run.status = '部署中';
    setPipelineStage(run, '等待部署', '成功');
    setPipelineStage(run, '迁移', '运行中');
    appendPipelineEvent(run, '部署', '张明手动确认，开始执行迁移并滚动部署 test。');
    audit('部署测试环境', run.id, '成功', { serviceId: run.serviceId, digest: run.artifactDigest });
    renderMain();
    schedulePipelineStep(run, 600, () => {
      setPipelineStage(run, '迁移', '成功', '18s');
      setPipelineStage(run, '部署 test', '运行中');
      appendPipelineEvent(run, '迁移', '迁移完成，开始滚动更新 test namespace。');
      schedulePipelineStep(run, 900, () => {
        run.status = '验证中';
        setPipelineStage(run, '部署 test', '成功', '28s');
        setPipelineStage(run, '验证', '运行中');
        appendPipelineEvent(run, '验证', '滚动更新完成，开始健康检查、冒烟与 E2E。');
        schedulePipelineStep(run, 950, () => {
        run.status = '成功';
        run.duration = '3m 42s';
        ['等待部署', '迁移', '部署 test', '验证', '登记'].forEach((name) => setPipelineStage(run, name, '成功', name === '验证' ? '42s' : '12s'));
        run.testVerification = { status: '有效', verifiedAt: '2026-10-24 10:30', expiresAt: '2026-10-31 10:30', smoke: '通过', e2e: '通过' };
        if (service.envs.test) {
          service.envs.test.digest = run.artifactDigest;
          service.envs.test.version = run.candidateVersion;
          service.envs.test.lastDeploy = `2026-10-24 ${nowTime()}`;
        }
        const meta = serviceMeta(run.serviceId);
        meta.testVerifiedDigest = run.artifactDigest;
        meta.candidateVersion = run.candidateVersion;
        PIPELINES.filter((item) => item.serviceId === run.serviceId && item.type === 'test' && item.id !== run.id && item.status === '成功' && item.artifactDigest !== run.artifactDigest).forEach((item) => {
          item.status = '已被替代';
          if (item.testVerification) item.testVerification.status = '已被替代';
        });
        appendPipelineEvent(run, '完成', '冒烟与 E2E 通过，test 验证已登记，可用于发布候选。');
        toast(`${run.serviceId} 已部署 test 并验证通过。`, 'success', 'Test 验证有效');
        });
      });
    });
  }

  function approveProdRun(id) {
    const run = pipelineRunById(id);
    if (!run || run.type !== 'prod' || run.status !== '等待审批' || !run.approval) { toast('当前运行不在等待审批状态。', 'warning'); return; }
    if (!(PROJECT_APPROVERS[run.projectId] || []).includes('u-1')) { toast('需要生产审批人角色。', 'warning'); return; }
    const eligibility = prodEligibility(run.serviceId, run.releaseId, run.artifactDigest);
    if (!eligibility.ok) { toast(eligibility.reasons.join('；'), 'warning'); return; }
    run.approval.status = '已批准';
    run.approval.approver = '张明';
    run.approval.decidedAt = `2026-10-24 ${nowTime()}`;
    run.approval.digest = run.artifactDigest;
    run.approval.releaseId = run.releaseId;
    run.status = '已批准';
    setPipelineStage(run, '等待审批', '成功');
    appendPipelineEvent(run, '审批', `张明以生产审批人角色批准 ${run.artifactDigest}；允许发起人自审。`);
    audit('审批 Prod 流水线', run.id, '成功', { serviceId: run.serviceId, digest: run.artifactDigest, releaseId: run.releaseId, role: '生产审批人', approver: '张明' });
    renderMain();
    toast('审批已通过，可开始滚动发布。', 'success', '生产审批通过');
  }

  function deployProdRun(id) {
    const run = pipelineRunById(id);
    if (!run || run.type !== 'prod' || run.status !== '已批准' || run.approval?.status !== '已批准') { toast('请先完成生产审批。', 'warning'); return; }
    if (run.approval.digest !== run.artifactDigest || run.approval.releaseId !== run.releaseId) { toast('审批绑定的 digest 或发布排期已变化。', 'warning'); return; }
    const eligibility = prodEligibility(run.serviceId, run.releaseId, run.artifactDigest);
    if (!eligibility.ok) { toast(eligibility.reasons.join('；'), 'warning'); return; }
    run.status = '部署中';
    setPipelineStage(run, '迁移', '运行中');
    appendPipelineEvent(run, '部署', '开始执行 prod 迁移，随后由 Helm 滚动更新，maxSurge 25%，maxUnavailable 0。');
    audit('部署 Prod 流水线', run.id, '成功', { serviceId: run.serviceId, digest: run.artifactDigest, strategy: '滚动更新' });
    renderMain();
    schedulePipelineStep(run, 650, () => {
      setPipelineStage(run, '迁移', '成功', '22s');
      setPipelineStage(run, '部署 prod', '运行中');
      appendPipelineEvent(run, '迁移', 'prod 迁移完成，开始 Helm 滚动更新。');
      schedulePipelineStep(run, 900, () => {
        run.status = '验证中';
        setPipelineStage(run, '部署 prod', '成功', '1m 08s');
        setPipelineStage(run, '验证', '运行中');
        appendPipelineEvent(run, '验证', 'readiness 已通过，执行冒烟并进入观察窗口。');
        schedulePipelineStep(run, 900, () => {
        setPipelineStage(run, '验证', '成功', '32s');
        setPipelineStage(run, '观察窗口', '运行中');
        appendPipelineEvent(run, '观察', '开始 10 分钟观察窗口。');
        schedulePipelineStep(run, 950, () => {
        const service = serviceById(run.serviceId);
        const meta = serviceMeta(run.serviceId);
        run.status = '成功';
        run.duration = '6m 24s';
        ['迁移', '部署 prod', '验证', '观察窗口', '完成'].forEach((name) => setPipelineStage(run, name, '成功', name === '观察窗口' ? '10m' : '32s'));
        if (service?.envs.prod) {
          service.envs.prod.version = run.candidateVersion;
          service.envs.prod.digest = run.artifactDigest;
          service.envs.prod.lastDeploy = `2026-10-24 ${nowTime()}`;
        }
        meta.changedSinceProd = false;
        meta.candidateVersion = null;
        appendPipelineEvent(run, '完成', '观察窗口指标正常，服务独立发布成功，其他服务版本不变。');
        toast(`${run.serviceId} 已完成 prod 滚动发布。`, 'success', '服务发布成功');
        });
      });
      });
    });
  }

  function rollbackPipelineDeployment(id) {
    const run = pipelineRunById(id);
    if (!run || run.type !== 'prod' || run.status !== '成功' || !run.previousDigest) { toast('当前运行不可回滚。', 'warning'); return; }
    const service = serviceById(run.serviceId);
    if (service?.envs.prod) {
      service.envs.prod.digest = run.previousDigest;
      service.envs.prod.version = run.previousVersion;
      service.envs.prod.lastDeploy = `2026-10-24 ${nowTime()}`;
    }
    const meta = serviceMeta(run.serviceId);
    meta.changedSinceProd = run.previousDigest !== run.artifactDigest;
    meta.candidateVersion = run.candidateVersion;
    run.status = '已回滚';
    setPipelineStage(run, '完成', '已跳过');
    appendPipelineEvent(run, '回滚', `已恢复上一 prod digest ${run.previousDigest}，数据库不做回滚。`);
    audit('回滚 Prod 部署', run.id, '成功', { serviceId: run.serviceId, from: run.artifactDigest, to: run.previousDigest });
    renderMain();
    toast(`${run.serviceId} 已回滚到 ${run.previousVersion}。`, 'warning', '已回滚');
  }

  function rerunPipeline(id) {
    const source = pipelineRunById(id);
    if (!source) return;
    const run = makePipelineRun({
      ...source,
      id: `RUN-${++state.pipelineSeq}`,
      status: source.type === 'prod' ? '等待审批' : source.type === 'test' ? '构建中' : '运行中',
      time: nowTime(), duration: '0m 0s', triggeredBy: '张明', triggerType: '人工重跑',
      agentTaskId: null, failureSummary: null, failureSignature: null, rerunOf: source.id,
      testVerification: null,
      artifactDigest: source.type === 'prod' ? source.artifactDigest : null,
      approval: source.type === 'prod' ? { status: '待审批', requiredRole: '生产审批人', initiator: '张明', approver: null, requestedAt: `2026-10-24 ${nowTime()}`, expiresAt: '2026-10-24 12:30' } : null,
      stages: pipelineSeedStages(source.type, Object.fromEntries(PIPELINE_STAGE_NAMES[source.type].map((name, index) => [name, index === 0 ? '运行中' : '等待中']))),
      events: [{ time: nowTime(), type: '重跑', text: `从 ${source.id} 创建新运行，保留原 commit 与 digest。` }],
      logs: `[${nowTime()}] rerun from ${source.id}`
    });
    PIPELINES.unshift(run);
    closeOverlay();
    audit('重跑流水线', run.id, '成功', { source: source.id, type: run.type });
    navigate(`#/pipelines/runs/${run.id}`);
    toast('已创建新的运行记录。', 'info', '流水线重跑');
    if (run.type === 'prod') return;
    schedulePipelineStep(run, 1500, () => {
      if (run.type === 'mr') {
        run.status = '成功';
        run.stages = pipelineSeedStages('mr');
        appendPipelineEvent(run, '完成', 'MR 检查通过，等待人工审核合入集成分支。');
      } else {
        run.status = '等待部署';
        run.stages = pipelineSeedStages('test', { '等待部署': '等待中', '迁移': '等待中', '部署 test': '等待中', '验证': '等待中', '登记': '等待中' });
        run.artifactDigest = source.artifactDigest || `sha256:rerun-${run.id.toLowerCase()}`;
        appendPipelineEvent(run, '制品', '镜像构建完成并推送 Harbor，等待手动部署 test。');
      }
    });
  }

  function simulatePipelineFailure(id) {
    const run = pipelineRunById(id);
    if (!run || run.type !== 'mr') { toast('当前仅支持演示 MR 流水线失败。', 'warning'); return; }
    if (run.status !== '失败') {
      const failedIndex = Math.max(0, run.stages.findIndex((stage) => stage.status === '运行中'));
      const failedStage = run.stages[failedIndex] || run.stages[0];
      run.stages.forEach((stage, index) => {
        if (index < failedIndex) stage.status = '成功';
        else if (index === failedIndex) stage.status = '失败';
        else stage.status = '已跳过';
      });
      failedStage.duration = '18s';
      run.status = '失败';
      run.failureSummary = `${failedStage.name}阶段单元或集成测试失败，MR 检查未通过；不会进入合并门禁。`;
      run.failureSignature = [run.serviceId, run.id, failedStage.name, 'demo-test-failure'].join(':');
      appendPipelineEvent(run, '失败', `${failedStage.name}阶段健康检查超时，已触发 Agent 排查。`);
    }
    const task = createPipelineRepairTask(run);
    renderMain();
    if (task) toast(`${task.id} 已自动创建，正在排查 ${run.id}。`, 'info', 'Agent 流水线修复');
  }

  function createPipelineRepairTask(run) {
    if (!run.failureSignature) return null;
    const active = TASKS.find((task) => task.type === '流水线修复' && task.failureSignature === run.failureSignature && ['排队中', '运行中', '待确认', '待审批'].includes(task.status));
    if (active) {
      toast(`相同失败特征已有进行中的修复任务 ${active.id}。`, 'info', '未重复创建');
      return null;
    }
    const meta = serviceMeta(run.serviceId);
    if (!meta?.autoRepair) {
      toast('该项目或服务已关闭自动修复，仅保留诊断建议。', 'info');
      return null;
    }
    const previousAttempts = TASKS.filter((task) => task.failureSignature === run.failureSignature).length;
    if (previousAttempts >= 2) {
      toast(`${run.failureSignature} 已自动修复 2 次，停止自动触发并升级人工处理。`, 'warning', '停止自动修复');
      return null;
    }
    const failedStage = run.stages.find((stage) => stage.status === '失败')?.name || '未知阶段';
    const task = {
      id: `T-${++state.taskSeq}`, title: `流水线修复 · ${run.serviceId} ${failedStage}失败`, agent: 'Coding', type: '流水线修复',
      projectId: run.projectId, requirementId: null, owner: meta.owner, status: '排队中', progress: 0, started: nowTime(), duration: '0m 0s', tokens: '0', steps: 0, updated: nowTime(),
      summary: `监测到 ${run.id} 在「${failedStage}」阶段失败：${run.failureSummary} 正在读取日志与最近成功运行，定位根因后会在 MR 源分支提交修复。`,
      pipelineRunId: run.id, stageName: failedStage, failureSignature: run.failureSignature, attempt: previousAttempts + 1, linkedMrId: run.mrId || null,
      tools: [{ name: '读取失败阶段日志', status: '排队中', meta: run.id }, { name: '对比最近成功运行', status: '等待中', meta: run.serviceId }, { name: '沙箱复现', status: '等待中', meta: '未开始' }],
      logs: `[${nowTime()}] pipeline failure event received\n[${nowTime()}] run=${run.id} stage=${failedStage}\n[${nowTime()}] waiting for coding agent`, diff: null
    };
    TASKS.unshift(task);
    run.agentTaskId = task.id;
    appendPipelineEvent(run, 'Agent', `已自动创建 ${task.id} 流水线修复任务（第 ${task.attempt} 次尝试）。`);
    audit('自动创建流水线修复任务', task.id, '成功', { pipelineRunId: run.id, serviceId: run.serviceId, stageName: failedStage, failureSignature: run.failureSignature });
    schedulePipelineStep(run, 900, () => {
      const current = taskById(task.id);
      if (!current || !['排队中', '运行中'].includes(current.status)) return;
      current.status = '运行中';
      current.progress = 48;
      current.duration = '1m 06s';
      current.tokens = '5.8k';
      current.steps = 5;
      current.updated = nowTime();
      current.summary = `根因定位：${failedStage}阶段启动顺序与依赖就绪探针不一致，导致健康检查超时。正在沙箱补充重试与就绪配置。`;
      current.tools = [{ name: '读取失败阶段日志', status: '成功', meta: run.id }, { name: '对比最近成功运行', status: '成功', meta: '发现启动顺序差异' }, { name: '沙箱复现', status: '运行中', meta: '健康检查超时已复现' }];
      current.logs += `\n[${nowTime()}] read failure logs\n[${nowTime()}] root cause candidate found\n[${nowTime()}] reproduce in sandbox`;
      renderPipelineActivity();
      if (state.route === `#/tasks/${task.id}`) renderMain();
      schedulePipelineStep(run, 1200, () => {
      const current = taskById(task.id);
      if (!current || !['排队中', '运行中'].includes(current.status)) return;
      current.status = '待确认';
      current.progress = 100;
      current.duration = '2m 18s';
      current.tokens = '9.4k';
      current.steps = 9;
      current.updated = nowTime();
      current.linkedMrId = run.mrId || current.linkedMrId;
      current.summary = `已定位并修复 ${failedStage}阶段的启动顺序问题，修复提交已推送到 MR 源分支 ${run.mrId || ''} 并触发重跑。Agent 未合并、未部署、未审批。`;
      current.tools = [{ name: '读取失败阶段日志', status: '成功', meta: run.id }, { name: '沙箱复现', status: '成功', meta: '超时已复现' }, { name: '提交修复', status: '成功', meta: `${run.mrId || '修复分支'} · 重跑已触发` }];
      current.logs += `\n[${nowTime()}] patch applied\n[${nowTime()}] push source branch ${run.mrId || ''}\n[${nowTime()}] waiting for human review`;
      audit('流水线修复待确认', task.id, '成功', { pipelineRunId: run.id, linkedMr: run.mrId });
      renderPipelineActivity();
      if (state.route === `#/tasks/${task.id}`) renderMain();
    });
    });
    return task;
  }

  function resolveAlert(id) {
    const alert = ALERTS.find((item) => item.id === id);
    if (!alert) return;
    alert.status = '已处理';
    closeOverlay();
    renderMain();
    toast(`${alert.id} 已标记为已处理。`, 'success');
    audit('处理告警', alert.id, '成功', { after: { status: '已处理' } });
  }

  function createOpsTask(alertId) {
    const alert = ALERTS.find((item) => item.id === alertId);
    if (!alert) return;
    const task = {
      id: `T-${++state.taskSeq}`,
      title: `运维诊断 · ${alert.title}`,
      agent: '运维诊断',
      type: '运维诊断',
      projectId: alert.projectId,
      requirementId: null,
      status: '排队中',
      progress: 0,
      started: '—',
      duration: '—',
      tokens: '0',
      steps: 0,
      updated: nowTime(),
      summary: `由告警 ${alert.id} 生成的诊断任务，等待 Agent worker。`,
      tools: [],
      logs: `[${nowTime()}] task created from alert ${alert.id}\n[${nowTime()}] waiting for agent worker`,
      diff: null
    };
    TASKS.unshift(task);
    closeOverlay();
    toast('诊断任务已创建并进入队列。', 'success', '已创建');
    audit('生成运维诊断任务', task.id, '成功', { alert: alert.id });
    state.projectId = alert.projectId;
    navigate('#/agents');
    renderMain();
  }

  function toggleCapability(id, field) {
    const cap = capabilityById(id);
    if (!cap) return;
    cap[field] = !cap[field];
    state.policyVersion += 1;
    audit(field === 'rest' ? '切换能力 REST' : '切换能力 MCP', `cap:${cap.tool}`, '成功', { before: { [field]: !cap[field] }, after: { [field]: cap[field] }, policyVersion: state.policyVersion });
    toast(`${cap.name} · ${field.toUpperCase()} 已${cap[field] ? '开启' : '关闭'}；策略版本 v${state.policyVersion}，30 秒内生效。`, cap[field] ? 'success' : 'warning');
    render();
  }

  function copySchema(id) {
    const cap = capabilityById(id);
    if (!cap) return;
    const text = JSON.stringify(cap.schema, null, 2);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => toast('Schema 已复制。', 'success')).catch(() => toast('浏览器未授权剪贴板，请手动复制。', 'warning'));
    } else {
      toast('浏览器不支持剪贴板，请手动复制。', 'warning');
    }
  }

  function toggleUser(id) {
    const user = USERS.find((item) => item.id === id);
    if (!user) return;
    user.status = user.status === '活跃' ? '已禁用' : '活跃';
    audit(user.status === '活跃' ? '启用用户' : '禁用用户', `user:${user.username}`, '成功', { after: { status: user.status } });
    toast(`${user.name} 已${user.status === '活跃' ? '启用' : '禁用'}。`, 'info');
    renderMain();
  }

  function openProfileDrawer() {
    closeDropdowns();
    openPanel({
      title: '个人设置', sub: '平台虚拟账号 · 张明', variant: 'modal',
      body: `<div class="field-row"><div class="field"><label>姓名</label><input class="input" value="张明"></div><div class="field"><label>用户名</label><input class="input" value="zhangming" disabled></div></div>
        <div class="field"><label>邮箱</label><input class="input" value="zhangming@example.com"></div>
        <div class="field"><label>项目角色</label><input class="input" value="项目 Owner · 订单中心" disabled></div>
        <div class="form-hint">管理员、平台运维与 prod 审批人强制 MFA；当前账号 MFA 已启用。</div>
        <div class="btn-row" style="justify-content:flex-end;margin-top:18px;"><button class="btn btn-outline" type="button" data-action="close-overlay">取消</button><button class="btn btn-primary" type="button" data-action="toast" data-msg="个人设置已保存（演示）">保存</button></div>`
    });
  }

  /* ---------------- form submissions ---------------- */
  function addUserToProjectList(user, projectName) {
    if (!user || user.role === '平台管理员' || user.projects.includes('全部项目')) return;
    if (!user.projects.includes(projectName)) user.projects.push(projectName);
  }

  function removeUserFromProjectList(user, projectName) {
    if (!user || user.projects.includes('全部项目')) return;
    user.projects = user.projects.filter((name) => name !== projectName);
  }

  function submitProject(form) {
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const code = String(data.get('code') || '').trim().toUpperCase();
    const owner = String(data.get('owner') || '张明');
    const desc = String(data.get('desc') || '').trim();
    const iterationName = String(data.get('iterationName') || '').trim();
    if (!name) { toast('请填写项目名称。', 'warning'); return; }
    if (!/^[A-Z][A-Z0-9-]{1,15}$/.test(code)) { toast('项目标识需以字母开头，2–16 位大写字母、数字或连字符。', 'warning'); return; }
    if (PROJECTS.some((project) => project.code === code)) { toast(`项目标识 ${code} 已被占用，请更换。`, 'warning'); return; }

    const palette = ['#175cd3', '#0e9384', '#4e5ba6', '#0e7090', '#107569', '#b54708'];
    const color = palette[PROJECTS.length % palette.length];
    const projectId = `p-${++state.projectSeq}`;
    const iterationId = `it-${++state.iterationSeq}`;
    const versionMatch = iterationName.match(/v?\d+(?:\.\d+)*/i);
    const version = versionMatch ? `v${versionMatch[0].replace(/^v/i, '')}` : 'v1.0';
    const createdAt = nowDate();
    const ownerUser = USERS.find((user) => user.name === owner);
    const project = {
      id: projectId, name, code, owner, status: '规划中', iterationId, health: 100, color,
      desc: desc || '待补充项目描述。', createdAt,
      members: [{ userId: ownerUser?.id || 'u-1', role: 'Owner', joinedAt: createdAt }]
    };
    const iteration = {
      id: iterationId, name: iterationName || `v1.0 ${name}`, version, projectId,
      status: '规划中', start: createdAt, end: dateAfter(14), owner, goal: '完成项目首个迭代交付'
    };
    PROJECTS.unshift(project);
    ITERATIONS.unshift(iteration);
    addUserToProjectList(ownerUser, name);
    PROJECT_APPROVERS[projectId] = ['u-1'];
    audit('创建项目', `project:${code}`, '成功', { after: { name, code, owner, iterationId, prodApprover: '张明' } });

    state.projectId = projectId;
    state.iterationId = iterationId;
    state.reqTab = 'list';
    resetRequirementFilters();
    resetDefectFilters();
    resetKnowledgeFilters();
    resetApiFilters();
    state.pipelineRunFilter = 'all';
    state.membersPage = 1;
    closeOverlay();
    if (location.hash === '#/projects') render();
    else location.hash = '#/projects';
    toast(`项目 ${name} 已创建，首个迭代 ${iteration.name} 已初始化。`, 'success', '项目已创建');
  }

  function submitMember(form) {
    const project = currentProject();
    const data = new FormData(form);
    const userId = String(data.get('userId') || '');
    const role = String(data.get('role') || '');
    const user = userById(userId);
    if (!user) { toast('请选择平台用户。', 'warning'); return; }
    if (!PROJECT_ROLES.includes(role)) { toast('请选择有效的项目角色。', 'warning'); return; }
    if (project.members.some((member) => member.userId === userId)) { toast(`${user.name} 已在项目中。`, 'warning'); return; }
    project.members.push({ userId, role, joinedAt: nowDate() });
    addUserToProjectList(user, project.name);
    state.membersPage = 1;
    audit('添加项目成员', `${project.id}/${userId}`, '成功', { projectId: project.id, project: project.name, member: user.name, after: { role } });
    closeOverlay();
    renderMain();
    toast(`${user.name} 已加入 ${project.name}，项目角色为 ${role}。`, 'success', '成员已添加');
  }

  function changeMemberRole(userId, role) {
    const project = currentProject();
    const member = project.members.find((item) => item.userId === userId);
    if (!member || member.role === 'Owner') return;
    if (!PROJECT_ROLES.includes(role) || member.role === role) return;
    const user = userById(userId);
    const before = member.role;
    member.role = role;
    audit('调整成员角色', `${project.id}/${userId}`, '成功', {
      projectId: project.id, project: project.name, member: user?.name || userId,
      before: { role: before }, after: { role }
    });
    renderMain();
    toast(`${user?.name || userId} 的项目角色已从 ${before} 调整为 ${role}。`, 'info', '角色已更新');
  }

  function confirmRemoveMember(userId) {
    const project = currentProject();
    const member = project.members.find((item) => item.userId === userId);
    const user = userById(userId);
    if (!member || !user || member.role === 'Owner') return;
    project.members = project.members.filter((item) => item.userId !== userId);
    removeUserFromProjectList(user, project.name);
    audit('移除项目成员', `${project.id}/${userId}`, '成功', {
      projectId: project.id, project: project.name, member: user.name, before: { role: member.role }
    });
    closeOverlay();
    renderMain();
    toast(`${user.name} 已从 ${project.name} 移除。`, 'success', '成员已移除');
  }

  function submitDefect(form) {
    const data = new FormData(form);
    const title = String(data.get('title') || '').trim();
    const severity = String(data.get('severity') || '严重');
    const priority = String(data.get('priority') || 'P1');
    const owner = String(data.get('owner') || '').trim();
    const requirementId = String(data.get('requirementId') || '');
    const desc = String(data.get('desc') || '').trim();
    const project = currentProject();
    const iteration = currentIteration();
    if (!title) { toast('请填写缺陷标题。', 'warning'); return; }
    if (!['致命', '严重', '一般', '轻微'].includes(severity)) { toast('请选择有效的严重程度。', 'warning'); return; }
    if (!['P0', 'P1', 'P2', 'P3'].includes(priority)) { toast('请选择有效的优先级。', 'warning'); return; }
    if (!owner) { toast('请选择责任人。', 'warning'); return; }
    if (!desc) { toast('请填写缺陷描述或复现步骤。', 'warning'); return; }
    if (requirementId) {
      const req = requirementById(requirementId);
      if (!req || req.projectId !== project.id) { toast('关联需求不属于当前项目。', 'warning'); return; }
    }
    const defect = {
      id: `BUG-${++state.defectSeq}`, title, projectId: project.id, iterationId: iteration.id,
      requirementId: requirementId || null, severity, priority, status: '待处理', owner, reporter: '张明',
      updated: nowTime(), createdAt: `${nowDate()} ${nowTime()}`, taskId: null, desc
    };
    DEFECTS.unshift(defect);
    audit('创建缺陷', defect.id, '成功', { after: { title, severity, priority, owner, requirementId: defect.requirementId } });
    closeOverlay();
    state.projectId = project.id;
    state.iterationId = iteration.id;
    state.reqTab = 'defects';
    resetDefectFilters();
    navigate('#/requirements');
    renderMain();
    toast(`${defect.id} 已创建，等待分派处理。`, 'success', '缺陷已创建');
  }

  function saveDefectEdit(form) {
    const data = new FormData(form);
    const id = String(data.get('id') || '');
    const defect = defectById(id);
    if (!defect) return;
    const title = String(data.get('title') || '').trim();
    const desc = String(data.get('desc') || '').trim();
    const status = String(data.get('status') || '');
    const severity = String(data.get('severity') || '');
    const priority = String(data.get('priority') || '');
    const owner = String(data.get('owner') || '').trim();
    const requirementId = String(data.get('requirementId') || '');
    if (!title) { toast('请填写缺陷标题。', 'warning'); return; }
    if (!desc) { toast('请填写缺陷描述或复现步骤。', 'warning'); return; }
    if (!['待处理', '处理中', '待验证', '已关闭'].includes(status)) { toast('请选择有效的缺陷状态。', 'warning'); return; }
    if (!['致命', '严重', '一般', '轻微'].includes(severity)) { toast('请选择有效的严重程度。', 'warning'); return; }
    if (!['P0', 'P1', 'P2', 'P3'].includes(priority)) { toast('请选择有效的优先级。', 'warning'); return; }
    if (!owner) { toast('请选择责任人。', 'warning'); return; }
    if (requirementId) {
      const req = requirementById(requirementId);
      if (!req || req.projectId !== defect.projectId) { toast('关联需求不属于当前项目。', 'warning'); return; }
    }
    const before = { title: defect.title, desc: defect.desc, status: defect.status, severity: defect.severity, priority: defect.priority, owner: defect.owner, requirementId: defect.requirementId };
    const after = { title, desc, status, severity, priority, owner, requirementId: requirementId || null };
    if (Object.keys(after).every((key) => after[key] === before[key])) {
      toast('没有需要保存的修改。', 'info');
      return;
    }
    Object.assign(defect, after, { updated: nowTime() });
    const linkedTask = defect.taskId ? taskById(defect.taskId) : null;
    if (linkedTask) {
      linkedTask.requirementId = after.requirementId;
      linkedTask.owner = owner;
    }
    audit('更新缺陷', defect.id, '成功', { before, after });
    renderMain();
    openDefectDrawer(defect.id);
    toast(`${defect.id} 已更新。`, 'success', '缺陷已更新');
  }

  function assignDefectAgent(id) {
    const defect = defectById(id);
    if (!defect) return;
    if (defect.taskId && taskById(defect.taskId)) { closeOverlay(); openTaskPage(defect.taskId); return; }
    const time = nowTime();
    const task = {
      id: `T-${++state.taskSeq}`, title: `缺陷修复 · ${defect.title}`, agent: 'Coding', type: '缺陷修复',
      projectId: defect.projectId, requirementId: defect.requirementId || null, defectId: defect.id,
      owner: defect.owner, status: '排队中', progress: 0, started: '—', duration: '—', tokens: '0', steps: 0, updated: time,
      summary: `缺陷 ${defect.id}：${defect.desc}`, tools: [],
      logs: `[${time}] task created from defect ${defect.id}\n[${time}] waiting for agent worker`, diff: null
    };
    TASKS.unshift(task);
    defect.taskId = task.id;
    if (defect.status !== '处理中') defect.status = '处理中';
    defect.updated = nowTime();
    audit('创建缺陷修复任务', task.id, '成功', { defectId: defect.id, projectId: defect.projectId, agent: 'Coding' });
    renderMain();
    openDefectDrawer(defect.id);
    toast(`${task.id} 已创建并进入 Agent 队列。`, 'success', '已交给 Agent 修复');
  }

  function submitRequirement(form) {
    const data = new FormData(form);
    const title = String(data.get('title') || '').trim();
    const projectId = String(data.get('projectId') || '');
    const iterationId = String(data.get('iterationId') || '');
    const priority = String(data.get('priority') || 'P2');
    const desc = String(data.get('desc') || '').trim();
    const acceptance = String(data.get('acceptance') || '').trim();
    if (!title || !acceptance) { toast('请填写需求标题与验收标准。', 'warning'); return; }
    const iteration = iterationById(iterationId);
    if (!iteration || iteration.projectId !== projectId) { toast('迭代与项目不匹配，请重新选择。', 'error'); return; }
    const reqId = `RQ-${++state.reqSeq}`;
    const req = {
      id: reqId, title, projectId, iterationId, status: '分析', priority,
      owner: '张明', apps: [], updated: nowTime(), ready: false, desc: desc || '待补充需求描述。', acceptance,
      acceptanceCriteria: splitAcceptanceText(acceptance).map((text, index) => ({ id: `AC-${reqId.replace(/^RQ-/, '')}-${index + 1}`, text, order: index + 1 })),
      taskId: null
    };
    REQUIREMENTS.unshift(req);
    addRequirementHistory(req, '创建需求', [
      { label: '初始状态', after: '分析' },
      { label: '优先级', after: priority },
      { label: '所属迭代', after: iteration.name }
    ]);
    audit('创建需求', req.id, '成功', { after: { title, iterationId, priority } });
    closeOverlay();
    state.projectId = projectId;
    state.iterationId = iterationId;
    state.reqTab = 'list';
    resetRequirementFilters();
    resetDefectFilters();
    navigate('#/requirements');
    renderMain();
    toast(`${req.id} 已创建，等待需求分析。`, 'success', '需求已创建');
  }

  function submitDefer(form) {
    const data = new FormData(form);
    const id = String(data.get('id') || '');
    const target = String(data.get('target') || 'backlog');
    const reason = String(data.get('reason') || '').trim();
    const req = requirementById(id);
    if (!req) return;
    req.ready = false;
    req.deferredTo = target;
    req.updated = nowTime();
    addRequirementHistory(req, '延期需求', [
      { label: '延期目标', after: target === 'backlog' ? 'Backlog' : (iterationById(target)?.name || target) },
      ...(reason ? [{ label: '延期原因', after: reason }] : [])
    ]);
    audit('延期需求', req.id, '成功', { reason, target });
    closeOverlay();
    renderMain();
    toast(`${req.id} 已延期至 ${target === 'backlog' ? 'Backlog' : iterationById(target)?.name || target}。`, 'success', '需求已延期');
  }

  function applyRequirementRelease(req, releaseId) {
    const target = releaseId ? releaseById(releaseId) : null;
    RELEASES.forEach((release) => {
      release.requirementIds = (release.requirementIds || []).filter((id) => id !== req.id);
    });
    if (target) target.requirementIds.push(req.id);
    return target;
  }

  function setRequirementRelease(reqId, releaseId) {
    const req = requirementById(reqId);
    if (!req) return;
    const target = releaseId ? releaseById(releaseId) : null;
    if (releaseId && (!target || target.iterationId !== req.iterationId)) { toast('请选择当前迭代的发布。', 'warning'); renderMain(); return; }
    const before = requirementRelease(req.id)?.id || '';
    if (before === (target?.id || '')) return;
    applyRequirementRelease(req, releaseId);
    audit('更新需求发布关联', req.id, '成功', { before, after: target?.id || '' });
    renderMain();
    toast(target ? `${req.id} 已关联发布 ${target.name}。` : `${req.id} 已解除发布关联。`, 'success', '发布关联已更新');
  }

  async function addMrComment(id) {
    const mr = getCurrentMr(id);
    if (!mr) return;
    const input = document.querySelector('#mr-comment-input');
    const content = input ? input.value.trim() : '';
    if (!content) { toast('请输入评论内容。', 'warning'); if (input) input.focus(); return; }
    try {
      await mockBff.postComment(mr.repoId, mr.id, content);
      state.mrTab = 'discussion';
      await refreshCurrentMr({ refresh: true });
      toast('评论已写入 Gitea（演示）。', 'success', '评论已添加');
      audit('评论合并请求', mr.id, '成功', { after: { content } });
      setTimeout(() => { const box = document.querySelector('#mr-conversation'); if (box) box.scrollIntoView({ behavior: 'smooth', block: 'end' }); }, 0);
    } catch (error) {
      showMockBffError(error, '评论失败');
    }
  }

  function submitRelease(form) {
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const startAt = String(data.get('startAt') || '');
    const endAt = String(data.get('endAt') || '');
    const requirementIds = data.getAll('requirements').map(String);
    if (!name) { toast('请填写发布名称。', 'warning'); return; }
    if (!startAt || !endAt) { toast('请选择开始和结束时间。', 'warning'); return; }
    if (new Date(endAt).getTime() <= new Date(startAt).getTime()) { toast('结束时间必须晚于开始时间。', 'warning'); return; }
    const iteration = currentIteration();
    const allowed = new Set(iterationRequirements(iteration.id).filter((req) => !req.deferredTo).map((req) => req.id));
    if (!requirementIds.length || requirementIds.some((id) => !allowed.has(id))) { toast('请至少选择一个当前迭代的未延期需求。', 'warning'); return; }
    if (requirementIds.some((id) => requirementRelease(id))) { toast('所选需求已关联其他发布，请刷新后重试。', 'warning'); return; }
    const release = {
      id: `REL-${++state.releaseSeq}`,
      name,
      iterationId: iteration.id,
      projectId: iteration.projectId,
      startAt,
      endAt,
      requirementIds,
      createdBy: '张明',
      createdAt: formatDateTime(DEMO_NOW)
    };
    RELEASES.push(release);
    audit('创建发布', release.id, '成功', { name, startAt, endAt, requirementIds });
    closeOverlay();
    state.reqTab = 'plan';
    renderMain();
    toast(`${release.name} 已创建，状态：${releaseStatus(release)}。`, 'success', '发布已创建');
  }

  function submitTask(form) {
    const data = new FormData(form);
    const agent = String(data.get('agent') || '需求分析');
    const projectId = String(data.get('projectId') || state.projectId);
    const requirementId = String(data.get('requirementId') || '');
    const prompt = String(data.get('prompt') || '').trim();
    if (!prompt) { toast('请填写任务说明。', 'warning'); return; }
    const req = requirementId ? requirementById(requirementId) : null;
    const title = `${agent} · ${prompt.slice(0, 24)}${prompt.length > 24 ? '…' : ''}`;
    const task = {
      id: `T-${++state.taskSeq}`, title, agent, type: agent, projectId, requirementId: requirementId || null,
      status: '排队中', progress: 0, started: '—', duration: '—', tokens: '0', steps: 0, updated: nowTime(),
      summary: prompt, tools: [], logs: `[${nowTime()}] task created\n[${nowTime()}] waiting for agent worker`, diff: null
    };
    TASKS.unshift(task);
    audit('创建 Agent 任务', task.id, '成功', { agent, projectId });
    closeOverlay();
    state.projectId = projectId;
    navigate('#/agents');
    renderMain();
    toast(`${task.id} 已进入队列。`, 'success', '任务已创建');
    setTimeout(() => {
      task.status = '运行中';
      task.progress = 26;
      task.started = nowTime();
      task.duration = '0m 12s';
      task.updated = nowTime();
      task.logs += `\n[${nowTime()}] task leased by agent-worker\n[${nowTime()}] running ${agent} graph`;
      if (state.route === '#/agents') renderMain();
    }, 1600);
  }

  function submitPipeline(form) {
    const data = new FormData(form);
    const serviceId = String(data.get('serviceId') || '');
    const service = serviceById(serviceId);
    const branch = String(data.get('branch') || '').trim();
    const mrId = String(data.get('mrId') || '').trim();
    if (!service || service.projectId !== state.projectId) { toast('请选择当前项目的服务。', 'warning'); return; }
    if (!branch) { toast('请填写源分支。', 'warning'); return; }
    if (!mrId) { toast('请填写关联 MR。', 'warning'); return; }
    const sequence = ++state.pipelineSeq;
    const commit = `c${String(sequence).slice(-4)}a1`;
    const run = makePipelineRun({
      id: `RUN-${sequence}`, projectId: service.projectId, serviceId, type: 'mr', branch, commit, mrId,
      status: '运行中', triggerType: 'MR 提交', time: nowTime(), duration: '0m 0s', candidateVersion: serviceMeta(serviceId)?.candidateVersion,
      stages: pipelineSeedStages('mr', { '准备': '成功', '代码检查': '运行中', '构建与测试': '等待中', '安全扫描': '等待中', '报告': '等待中' }),
      events: [{ time: nowTime(), type: '触发', text: `${mrId} 提交更新，开始 MR 检查。` }]
    });
    PIPELINES.unshift(run);
    closeOverlay();
    audit('触发 MR 流水线', run.id, '成功', { serviceId, branch, mrId });
    navigate(`#/pipelines/runs/${run.id}`);
    toast(`${run.id} 已开始 MR 检查。`, 'info', 'MR 流水线运行中');
    schedulePipelineStep(run, 800, () => {
      run.status = '运行中';
      ['准备', '代码检查'].forEach((name) => setPipelineStage(run, name, '成功'));
      setPipelineStage(run, '构建与测试', '运行中');
      appendPipelineEvent(run, '检查', '代码检查通过，开始构建、单元测试与集成测试。');
      schedulePipelineStep(run, 1100, () => {
        run.status = '成功';
        run.duration = '2m 56s';
        run.stages = pipelineSeedStages('mr');
        appendPipelineEvent(run, '完成', 'MR 检查通过，等待人工审核合入集成分支。');
      });
    });
  }

  function submitProdRun(form) {
    const data = new FormData(form);
    const serviceId = String(data.get('serviceId') || '');
    const releaseId = String(data.get('releaseId') || '');
    const service = serviceById(serviceId);
    const meta = serviceMeta(serviceId);
    const eligibility = prodEligibility(serviceId, releaseId, meta?.testVerifiedDigest);
    if (!eligibility.ok) { toast(eligibility.reasons.join('；'), 'warning'); return; }
    const candidate = eligibility.candidate;
    const run = makePipelineRun({
      id: `RUN-${++state.pipelineSeq}`, projectId: service.projectId, serviceId, type: 'prod', branch: 'main', commit: candidate.commit, status: '等待审批', triggerType: '人工发起', time: nowTime(), duration: '—',
      releaseId, artifactDigest: candidate.verifiedDigest, candidateVersion: candidate.candidateVersion,
      previousDigest: candidate.previousDigest, previousVersion: candidate.previousVersion,
      stages: pipelineSeedStages('prod', { '等待审批': '等待中', '迁移': '等待中', '部署 prod': '等待中', '验证': '等待中', '观察窗口': '等待中', '完成': '等待中' }),
      approval: { status: '待审批', requiredRole: '生产审批人', initiator: '张明', approver: null, requestedAt: `2026-10-24 ${nowTime()}`, expiresAt: '2026-10-24 12:30' },
      events: [{ time: nowTime(), type: '发起', text: `张明关联 ${releaseId} 发起 prod 晋升。` }, { time: nowTime(), type: '预检', text: '发布窗口、服务候选、test 验证与 Harbor digest 校验通过。' }]
    });
    PIPELINES.unshift(run);
    closeOverlay();
    audit('发起 Prod 流水线', run.id, '成功', { serviceId, releaseId, digest: run.artifactDigest });
    navigate(`#/pipelines/runs/${run.id}`);
    toast(`${run.id} 已创建，等待生产审批人审批。`, 'success', 'Prod 流水线已发起');
  }

  function submitDocEdit(form) {
    const doc = docById(form.dataset.id);
    if (!doc) return;
    const data = new FormData(form);
    const title = String(data.get('title') || '').trim();
    const type = String(data.get('type') || '');
    const requirementId = String(data.get('requirementId') || '');
    const content = String(data.get('content') || '');
    if (!title) { toast('请填写文档标题。', 'warning'); return; }
    if (requirementId && !REQUIREMENTS.some((item) => item.id === requirementId && item.projectId === doc.projectId)) { toast('关联需求不属于当前项目。', 'warning'); return; }
    if (state.docSaveTimers[doc.id]) { toast('文档正在保存，请稍候。', 'info'); return; }
    doc.title = title;
    doc.type = docTypeOptions.includes(type) ? type : doc.type;
    doc.requirementId = requirementId || null;
    doc.content = content;
    doc.updated = nowTime();
    doc.updatedBy = '张明';
    doc.status = '索引中';
    state.docBaseline = { title: doc.title, type: doc.type, requirementId: doc.requirementId || '', content: doc.content };
    audit('更新文档', doc.id, '成功', { after: { title: doc.title, type: doc.type, requirementId: doc.requirementId } });
    const timerId = setTimeout(() => {
      if (state.docSaveTimers[doc.id] !== timerId) return;
      delete state.docSaveTimers[doc.id];
      const target = docById(doc.id);
      if (!target) return;
      target.status = '已索引';
      if (state.route === `#/knowledge/${doc.id}`) renderMain();
    }, 1200);
    state.docSaveTimers[doc.id] = timerId;
    navigate(`#/knowledge/${doc.id}`, { force: true });
    toast('文档已保存，正在重新索引。', 'success', '文档已保存');
  }

  function restoreDocEditContext() {
    const context = state.docContext;
    if (context) {
      state.projectId = context.projectId;
      state.iterationId = context.iterationId;
      state.reqTab = context.reqTab;
      state.taskReturn = context.taskReturn;
    }
    state.pendingReqId = null;
    state.pendingTaskId = null;
    state.pendingAppId = null;
  }

  function docEditDirty() {
    const info = docRouteInfo();
    if (!info || !info.edit) return false;
    const form = $('#doc-edit-form');
    const doc = info ? docById(info.docId) : null;
    if (!form || !doc) return false;
    const data = new FormData(form);
    const baseline = state.docBaseline || {};
    return String(data.get('title') || '') !== (baseline.title || '') ||
      String(data.get('type') || '') !== (baseline.type || '') ||
      String(data.get('requirementId') || '') !== (baseline.requirementId || '') ||
      String(data.get('content') || '') !== (baseline.content || '');
  }

  function openDocDiscardModal(targetRoute) {
    const info = docRouteInfo();
    const doc = info ? docById(info.docId) : null;
    state.pendingDocRoute = targetRoute;
    openPanel({
      title: '放弃修改？', sub: `${esc(doc?.id || '')} · 未保存的修改将丢失`, variant: 'modal',
      body: '<div class="release-note"><b>当前文档有未保存的修改。</b><br>放弃后内容会恢复到最近一次保存的版本。</div>',
      footer: `<button class="btn btn-outline" type="button" data-action="continue-doc-edit">继续编辑</button><button class="btn btn-danger" type="button" data-action="confirm-doc-discard" data-id="${esc(doc?.id || '')}">放弃修改</button>`
    });
  }

  function guardDocNavigation(route) {
    if (!docEditDirty()) return false;
    if (state.pendingDocRoute) {
      state.pendingDocRoute = route;
      return true;
    }
    openDocDiscardModal(route);
    return true;
  }

  function cancelDocEdit(id) {
    const doc = docById(id);
    if (!doc) return;
    const target = `#/knowledge/${id}`;
    if (!docEditDirty()) { navigate(target, { force: true }); return; }
    openDocDiscardModal(target);
  }

  function submitMcpTest(form) {
    const data = new FormData(form);
    const cap = capabilityById(String(data.get('tool') || ''));
    const raw = String(data.get('args') || '').trim();
    const box = $('#mcp-response');
    const status = $('#mcp-response-status');
    if (!cap) { box.innerHTML = '<div class="empty-table">请选择 MCP 工具。</div>'; return; }
    if (!cap.mcp) {
      status.className = 'mcp-status error';
      status.textContent = 'MCP 已关闭';
      box.innerHTML = `<div class="gate-item bad"><span class="gate-icon">${icon('alert', 12)}</span><div><b>该能力未启用 MCP</b><small>${esc(cap.name)} 的 MCP 开关为关闭；REST 契约不受影响。</small></div></div>`;
      return;
    }
    let args;
    try { args = JSON.parse(raw); } catch (error) {
      status.className = 'mcp-status error';
      status.textContent = 'JSON 错误';
      box.innerHTML = `<div class="gate-item bad"><span class="gate-icon">${icon('alert', 12)}</span><div><b>参数不是合法 JSON</b><small>${esc(error.message)}</small></div></div>`;
      return;
    }
    status.className = 'mcp-status idle';
    status.innerHTML = `<span class="mcp-spinner"></span> 处理中`;
    box.innerHTML = '<div class="empty-table"><span class="mcp-spinner" style="display:inline-block;vertical-align:middle;margin-right:6px;"></span> 正在校验 Schema 与权限...</div>';
    setTimeout(() => {
      status.className = 'mcp-status';
      status.textContent = '200 OK';
      const response = {
        ok: true,
        tool: cap.tool,
        policy_version: `v${state.policyVersion}`,
        latency_ms: 86,
        dry_run: true,
        request: args,
        result: cap.response
      };
      box.innerHTML = `<div class="schema-block"><div class="schema-block-head">${icon('check', 13)} 响应 · ${esc(cap.tool)}</div><pre>${esc(JSON.stringify(response, null, 2))}</pre></div>`;
      audit('MCP 测试', `cap:${cap.tool}`, '成功', { dry_run: true, policyVersion: state.policyVersion });
      toast('MCP 测试通过（dry-run），未产生真实副作用。', 'success', '测试通过');
    }, 700);
  }

  function submitUser(form) {
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const username = String(data.get('username') || '').trim();
    const role = String(data.get('role') || 'Developer');
    const project = String(data.get('project') || '');
    if (!name || !username) { toast('请填写姓名与用户名。', 'warning'); return; }
    USERS.push({ id: `u-${++state.userSeq}`, name, username, role, projects: [project], mfa: role === '平台管理员' ? '已启用' : '未启用', status: '活跃', lastLogin: '—', color: '#175cd3', email: `${username}@example.com` });
    audit('创建用户', `user:${username}`, '成功', { role, project });
    closeOverlay();
    renderMain();
    toast(`用户 ${name} 已创建。`, 'success');
  }

  /* ---------------- router ---------------- */
  function setMobileNav(open) {
    const shell = $('#shell');
    if (!shell) return;
    shell.classList.toggle('mobile-nav-open', open);
    const toggle = $('.mobile-nav-toggle');
    if (toggle) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? '关闭项目导航' : '打开项目导航');
    }
  }

  function navigate(route, options = {}) {
    setMobileNav(false);
    closeDropdowns();
    if (!options.force && route !== state.route && guardDocNavigation(route)) return;
    closeOverlay();
    if (location.hash === route) {
      state.docLeaveApproved = false;
      render();
    } else location.hash = route;
  }

  function init() {
    if (!location.hash) location.hash = '#/projects';
    state.route = location.hash;
    bindEvents();
    renderTopbar();
    renderSidebar();
    renderMain();
    renderNotifications();
    renderAvatarMenu();
  }

  init();
})();
