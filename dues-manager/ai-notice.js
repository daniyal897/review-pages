/**
 * ai-notice.js — Drop-in AI Notice floating toggle
 * Usage: <script src="ai-notice.js" data-page="My Page"></script>
 */
(function () {
  var script  = document.currentScript;
  var pageName  = (script && script.getAttribute('data-page'))  || 'Untitled Page';

  /* ── Inject CSS ─────────────────────────────────────────────────── */
  var style = document.createElement('style');
  style.textContent = [
    '.ai_notice__toggle{position:fixed;bottom:24px;right:24px;z-index:9999;display:inline-flex;align-items:center;gap:8px;padding:12px 22px 12px 16px;background:#fba000;border:none;border-radius:999px;font-family:inherit;font-size:14px;font-weight:700;color:#212529;box-shadow:0 4px 18px rgba(251,160,0,.55),0 2px 6px rgba(0,0,0,.15);cursor:pointer;transition:background .15s,box-shadow .15s,transform .12s;}',
    '.ai_notice__toggle:hover{background:#e09000;box-shadow:0 6px 22px rgba(251,160,0,.65),0 2px 8px rgba(0,0,0,.18);transform:translateY(-2px);}',
    '.ai_notice__toggle svg{flex-shrink:0;}',
    '.ai_notice{position:fixed;bottom:76px;right:24px;z-index:9998;width:520px;max-width:calc(100vw - 48px);background:#fdf7cf;border:2px solid #fba000;overflow:hidden;max-height:0;opacity:0;pointer-events:none;transition:max-height .35s ease,opacity .28s ease;}',
    '.ai_notice.ai_notice--open{max-height:500px;opacity:1;pointer-events:auto;}',
    '.ai_notice__inner{display:flex;gap:14px;padding:22px 20px;align-items:flex-start;}',
    '.ai_notice__icon{font-size:28px;flex-shrink:0;margin-top:2px;}',
    '.ai_notice__body{flex:1;min-width:0;}',
    '.ai_notice__title{margin-bottom:8px;line-height:1.4;font-size:16px;font-weight:700;color:#212529;}',
    '.ai_notice__desc{line-height:1.65;margin-bottom:16px;font-size:13.5px;color:#515b7a;}',
    '.ai_notice__meta{display:flex;flex-direction:column;gap:10px;}',
    '.ai_notice__meta_row{background:rgba(251,160,0,.16);border:1.5px solid rgba(251,160,0,.5);padding:12px 16px;border-radius:8px;}',
    '.ai_notice__meta_label{text-transform:uppercase;letter-spacing:.07em;color:#7a5500;margin-bottom:5px;font-size:11.5px;font-weight:700;}',
    '.ai_notice__meta_value{font-size:15px;font-weight:600;color:#212529;}',
    '.ai_notice__close{flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;background:#fba000;border:none;border-radius:50%;color:#212529;padding:0;margin-left:4px;cursor:pointer;transition:background .15s,transform .1s;}',
    '.ai_notice__close:hover{background:#e09000;transform:scale(1.1);}'
  ].join('');
  document.head.appendChild(style);

  /* ── Build HTML ─────────────────────────────────────────────────── */
  var container = document.createElement('div');
  container.innerHTML = [
    '<button id="ai_notice__toggle" class="ai_notice__toggle"',
    '  onclick="var p=document.getElementById(\'ai_notice\'),o=p.classList.toggle(\'ai_notice--open\');this.setAttribute(\'aria-expanded\',o)"',
    '  aria-expanded="false" aria-controls="ai_notice" title="AI Notice">',
    '  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">',
    '    <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>',
    '  </svg>',
    '  AI Notice',
    '</button>',

    '<div id="ai_notice" class="ai_notice" role="region" aria-label="AI Notice">',
    '  <div class="ai_notice__inner">',
    '    <div class="ai_notice__icon" aria-hidden="true">⚠️</div>',
    '    <div class="ai_notice__body">',
    '      <p class="ai_notice__title">AI-Generated HTML — Requires CSS Alignment</p>',
    '      <p class="ai_notice__desc">This page was built with AI assistance and has not yet been aligned with the official HAR CSS design system. Review and update styles before production use.</p>',
    '      <div class="ai_notice__meta">',
    '        <div class="ai_notice__meta_row">',
    '          <div class="ai_notice__meta_label">Page Name</div>',
    '          <div class="ai_notice__meta_value">' + pageName + '</div>',
    '        </div>',
    '      </div>',
    '    </div>',
    '    <button class="ai_notice__close" aria-label="Close AI notice"',
    '      onclick="document.getElementById(\'ai_notice\').classList.remove(\'ai_notice--open\');document.getElementById(\'ai_notice__toggle\').setAttribute(\'aria-expanded\',\'false\')">',
    '      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" aria-hidden="true">',
    '        <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    '      </svg>',
    '    </button>',
    '  </div>',
    '</div>'
  ].join('\n');

  /* ── Mount when DOM is ready ────────────────────────────────────── */
  function mount() {
    document.body.appendChild(container);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
