// MAKII house ads: a small banner promoting MAKII itself (mobile versions, download page, website).
// No ad network, no tracking, no network request. Shown only on the menu and game-over screens,
// never while playing; it can be closed (hidden for 24 h). Links open in the normal browser via the main process.
const { ipcRenderer } = require('electron');

const TEXT = {
  en: { mobileT: 'MAKII on your phone', mobileS: 'Take the lemur everywhere. Free.', shareT: 'Share MAKII with friends', shareS: 'Windows · Mac · Linux. Free.', shareB: 'Download page', webT: 'The MAKII website', webS: 'News, tips and more', webB: 'Visit', close: 'Close', ad: 'MAKII' },
  fr: { mobileT: 'MAKII sur ton téléphone', mobileS: 'Emporte le maki partout. Gratuit.', shareT: 'Fais découvrir MAKII', shareS: 'Windows · Mac · Linux. Gratuit.', shareB: 'Page de téléchargement', webT: 'Le site de MAKII', webS: 'Nouveautés, astuces et plus', webB: 'Visiter', close: 'Fermer', ad: 'MAKII' },
  it: { mobileT: 'MAKII sul telefono', mobileS: 'Porta il lemure ovunque. Gratis.', shareT: 'Condividi MAKII', shareS: 'Windows · Mac · Linux. Gratis.', shareB: 'Pagina di download', webT: 'Il sito di MAKII', webS: 'Novità, consigli e altro', webB: 'Visita', close: 'Chiudi', ad: 'MAKII' },
  mg: { mobileT: 'MAKII amin\'ny findainao', mobileS: 'Ento na aiza na aiza ny maki. Maimaim-poana.', shareT: 'Zarao amin\'ny namanao MAKII', shareS: 'Windows · Mac · Linux. Maimaim-poana.', shareB: 'Pejy fakana', webT: 'Ny tranokalan\'i MAKII', webS: 'Vaovao sy torohevitra', webB: 'Tsidiho', close: 'Hidio', ad: 'MAKII' },
};
const HIDE_KEY = 'makii_ad_closed_until';
const ROTATE_MS = 15000;

window.addEventListener('DOMContentLoaded', async () => {
  let links;
  try { links = await ipcRenderer.invoke('makii-ads'); } catch { return; }
  const slides = [];
  if (links.playStore || links.appStore) slides.push('mobile');
  if (links.download) slides.push('share');
  if (links.website) slides.push('web');
  if (!slides.length) return;

  const style = document.createElement('style');
  style.textContent = `
    #makiiAd{position:fixed;right:16px;top:16px;transform:translateY(-12px);z-index:50;width:390px;
      height:60px;box-sizing:border-box;display:flex;align-items:center;gap:12px;padding:8px 38px 8px 10px;border-radius:14px;
      background:rgba(28,14,42,.88);border:1px solid rgba(255,210,122,.25);box-shadow:0 6px 20px rgba(0,0,0,.35);color:#fff3dc;
      font:13px/1.25 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;opacity:0;pointer-events:none;transition:opacity .35s,transform .35s;user-select:none}
    #makiiAd.on{opacity:1;transform:none;pointer-events:auto}
    #makiiAd img{width:42px;height:42px;border-radius:10px;flex:none}
    #makiiAd .t{flex:1;min-width:0}#makiiAd b{display:block;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    #makiiAd small{opacity:.75;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block}
    #makiiAd .k{position:absolute;top:3px;left:10px;font-size:9px;letter-spacing:.08em;opacity:.45;text-transform:uppercase}
    #makiiAd button.go{flex:none;border:0;border-radius:9px;padding:7px 11px;background:#f39a3f;color:#2b1840;font-weight:700;font-size:12px;cursor:pointer}
    #makiiAd button.go:hover{background:#ffd27a}
    #makiiAd button.x{position:absolute;top:4px;right:6px;width:26px;height:26px;border:0;border-radius:50%;background:transparent;color:#fff3dc;opacity:.6;font-size:16px;cursor:pointer}
    #makiiAd button.x:hover{opacity:1;background:rgba(255,255,255,.1)}`;
  document.head.appendChild(style);

  const ad = document.createElement('div');
  ad.id = 'makiiAd';
  ad.setAttribute('role', 'complementary');
  document.body.appendChild(ad);

  const icon = (document.querySelector('link[rel="icon"]') || {}).href || '';
  const lang = () => TEXT[(document.documentElement.lang || 'en').slice(0, 2)] || TEXT.en;
  let index = 0;
  let shownKey = '';

  function button(label, key) {
    const b = document.createElement('button');
    b.className = 'go'; b.textContent = label;
    b.addEventListener('click', (e) => { e.stopPropagation(); ipcRenderer.send('makii-open', key); });
    return b;
  }
  function render() {
    const t = lang(); const kind = slides[index % slides.length];
    const key = kind + document.documentElement.lang;
    if (key === shownKey) return; shownKey = key;
    ad.textContent = '';
    const k = document.createElement('span'); k.className = 'k'; k.textContent = t.ad; ad.appendChild(k);
    if (icon) { const img = document.createElement('img'); img.src = icon; img.alt = ''; ad.appendChild(img); }
    const box = document.createElement('div'); box.className = 't';
    const title = document.createElement('b'); const sub = document.createElement('small');
    box.append(title, sub); ad.appendChild(box);
    if (kind === 'mobile') {
      title.textContent = t.mobileT; sub.textContent = t.mobileS;
      if (links.playStore) ad.appendChild(button('Google Play', 'playStore'));
      if (links.appStore) ad.appendChild(button('App Store', 'appStore'));
    } else if (kind === 'share') {
      title.textContent = t.shareT; sub.textContent = t.shareS; ad.appendChild(button(t.shareB, 'download'));
    } else {
      title.textContent = t.webT; sub.textContent = t.webS; ad.appendChild(button(t.webB, 'website'));
    }
    const x = document.createElement('button'); x.className = 'x'; x.textContent = '×'; x.title = t.close; x.setAttribute('aria-label', t.close);
    x.addEventListener('click', (e) => {
      e.stopPropagation();
      try { localStorage.setItem(HIDE_KEY, String(Date.now() + 24 * 3600 * 1000)); } catch { /* ignore */ }
      update();
    });
    ad.appendChild(x);
  }

  const visible = (id) => { const el = document.getElementById(id); return !!el && !el.classList.contains('hidden'); };
  function allowed() {
    let until = 0; try { until = Number(localStorage.getItem(HIDE_KEY)) || 0; } catch { /* ignore */ }
    if (Date.now() < until) return false;
    if (visible('places')) return false;                  // place picker open: keep the screen clear
    const id = visible('over') ? 'over' : visible('menu') ? 'menu' : '';
    if (!id) return false;                                // never during play, "ready" or pause
    // only where it covers nothing: beside the game's panel, else not at all
    const panel = document.querySelector('#' + id + ' .panel');
    const right = panel ? panel.getBoundingClientRect().right : window.innerWidth / 2 + 240;
    return window.innerWidth - right >= 390 + 32;
  }
  function update() {
    const on = allowed();
    if (on) render();
    ad.classList.toggle('on', on);
  }

  new MutationObserver(update).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['class', 'lang'] });
  new MutationObserver(update).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  window.addEventListener('resize', update);
  setInterval(() => { if (ad.classList.contains('on') && slides.length > 1) { index++; render(); } }, ROTATE_MS);
  update();
});
