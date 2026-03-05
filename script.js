(() => {
  const MODELS = [
    { name: 'GPT-3.5 Turbo',        limit: 4096 },
    { name: 'GPT-3.5 Turbo 16K',    limit: 16384 },
    { name: 'GPT-4 Turbo',          limit: 128000 },
    { name: 'GPT-4o',               limit: 128000 },
    { name: 'GPT-4o mini',          limit: 128000 },
    { name: 'Claude Haiku 4.5',     limit: 200000 },
    { name: 'Claude Sonnet 4.6',    limit: 200000 },
    { name: 'Claude Opus 4.6',      limit: 200000 },
    { name: 'Gemini 1.5 Flash',     limit: 1000000 },
    { name: 'Gemini 1.5 Pro',       limit: 1000000 },
  ];

  const textarea  = document.getElementById('inputText');
  const tokenEl   = document.getElementById('tokenCount');
  const charEl    = document.getElementById('charCount');
  const wordEl    = document.getElementById('wordCount');
  const lineEl    = document.getElementById('lineCount');
  const barsEl    = document.getElementById('modelBars');

  function estimateTokens(text) {
    // ~4 chars per token is a solid heuristic for English prose
    return Math.max(0, Math.round(text.length / 4));
  }

  function fmtNum(n) {
    return n >= 1000000
      ? (n / 1000000).toFixed(1) + 'M'
      : n >= 1000
        ? (n / 1000).toFixed(0) + 'K'
        : String(n);
  }

  function barClass(pct) {
    if (pct >= 90) return 'error';
    if (pct >= 70) return 'warn';
    return 'ok';
  }

  function render() {
    const text   = textarea.value;
    const tokens = estimateTokens(text);

    charEl.textContent  = text.length.toLocaleString() + ' chars';
    wordEl.textContent  = (text.trim() ? text.trim().split(/\s+/).length : 0).toLocaleString() + ' words';
    lineEl.textContent  = (text ? text.split('\n').length : 0).toLocaleString() + ' lines';
    tokenEl.textContent = tokens.toLocaleString();

    barsEl.innerHTML = MODELS.map(m => {
      const pct    = Math.min(100, (tokens / m.limit) * 100);
      const cls    = barClass(pct);
      const pctTxt = pct < 0.1 ? '<0.1%' : pct.toFixed(1) + '%';
      return `
        <div class="model-row">
          <span class="model-name">${m.name}</span>
          <div class="bar-wrap">
            <div class="bar-fill ${cls}" style="width:${pct}%"></div>
          </div>
          <span class="model-limit">${fmtNum(m.limit)}</span>
          <span class="pct">${pctTxt}</span>
        </div>`;
    }).join('');
  }

  textarea.addEventListener('input', render);
  render();
})();
