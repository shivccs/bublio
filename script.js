// script.js

// Year in footer
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ---------- TRUE PIE (slices + labels + lightweight hover sync) ---------- */
const pie = document.getElementById('pie');
const legend = document.getElementById('legend');

const TOKE = [
  { key:'presale',  label:'50% Presale',             pct:50, color:getCSS('--pink'),   expl:'Bootstraps community ownership via initial distribution.' },
  { key:'supply',   label:'20% Supply',              pct:20, color:getCSS('--accent'), expl:'Provides liquidity and keeps the ecosystem stable.' },
  { key:'kols',     label:'10% KOLs',                pct:10, color:getCSS('--yellow'), expl:'Rewards strategic partners who drive awareness.' },
  { key:'rewards',  label:'10% Rewards & Marketing', pct:10, color:getCSS('--sky'),    expl:'Funds in-game rewards and growth campaigns.' },
  { key:'team',     label:'10% Team',                pct:10, color:'#9aa1ff',          expl:'Vested for long-term alignment of core contributors.' },
];

if (pie && legend) {
  const CX = 100, CY = 100, R = 95;     // full pie
  let start = -90;                       // 12 o’clock

  TOKE.forEach(d => {
    const end = start + (d.pct / 100) * 360;

    // Slice
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', pieSlicePath(CX, CY, R, start, end));
    path.setAttribute('fill', d.color);
    path.setAttribute('class', 'pie-slice');
    path.dataset.key = d.key;
    pie.appendChild(path);

    // Label (skip tiny)
    if (d.pct >= 8) {
      const mid = (start + end) / 2;
      const p = polar(CX, CY, R * 0.62, mid);
      const txt = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      txt.setAttribute('x', p.x);
      txt.setAttribute('y', p.y);
      txt.setAttribute('class', 'pie-label');
      txt.textContent = `${d.pct}%`;
      pie.appendChild(txt);
    }

    // Hover/focus -> highlight slice + legend
    path.addEventListener('mouseenter', () => setActive(d.key, true));
    path.addEventListener('mouseleave', () => setActive(d.key, false));
    path.addEventListener('focus',     () => setActive(d.key, true));
    path.addEventListener('blur',      () => setActive(d.key, false));

    start = end;
  });

  // Legend sync
  [...legend.querySelectorAll('li')].forEach(li => {
    const key = li.dataset.key;
    li.addEventListener('mouseenter', () => setActive(key, true));
    li.addEventListener('mouseleave', () => setActive(key, false));
    li.addEventListener('focus',      () => setActive(key, true));
    li.addEventListener('blur',       () => setActive(key, false));
    li.addEventListener('click',      () => setActive(key, true)); // keep highlighted while mouse is over
  });
}

function setActive(key, on) {
  // slice
  const slice = pie?.querySelector(`.pie-slice[data-key="${key}"]`);
  if (slice) slice.classList.toggle('focus', on);
  // legend
  if (legend) {
    [...legend.children].forEach(li =>
      li.classList.toggle('active', on && li.dataset.key === key)
    );
  }
}

// Build a clockwise wedge from startAngle->endAngle (degrees)
function pieSlicePath(cx, cy, r, startAngle, endAngle) {
  const a0 = startAngle * Math.PI / 180;
  const a1 = endAngle   * Math.PI / 180;
  const x0 = cx + r * Math.cos(a0 - Math.PI/2);
  const y0 = cy + r * Math.sin(a0 - Math.PI/2);
  const x1 = cx + r * Math.cos(a1 - Math.PI/2);
  const y1 = cy + r * Math.sin(a1 - Math.PI/2);
  const largeArc = (endAngle - startAngle) > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${x0} ${y0} A ${r} ${r} 0 ${largeArc} 1 ${x1} ${y1} Z`;
}

function polar(cx, cy, r, deg) {
  const rad = (deg - 90) * Math.PI/180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function getCSS(v) {
  return getComputedStyle(document.documentElement).getPropertyValue(v).trim();
}


(function(){
  const box = document.querySelector('.hero-visual');
  if(!box) return;
  const setH = () => box.style.setProperty('--h', box.offsetHeight + 'px');
  window.addEventListener('load', setH);
  window.addEventListener('resize', setH);
  setH();
})();


// Back to Top logic
(function(){
  const btn = document.getElementById('backToTop');
  if(!btn) return;

  const SHOW_AT = 400; // px scrolled before showing
  const onScroll = () => {
    if (window.scrollY > SHOW_AT) {
      btn.classList.add('show');
    } else {
      btn.classList.remove('show');
    }
  };

  // Smooth scroll to top; respects prefers-reduced-motion via CSS
  const toTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  btn.addEventListener('click', toTop);
  btn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { toTop(e); }
  });

  // Initial state
  onScroll();
})();
