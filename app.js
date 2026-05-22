/* ============================================================
   FastAPI + PostgreSQL · Con Pestañas · app.js
   ============================================================ */

// ── SIDEBAR (móvil) ──────────────────────────────────────────
const sidebar   = document.getElementById('sidebar');
const hamburger = document.getElementById('hamburger');
const overlay   = document.getElementById('overlay');

hamburger.addEventListener('click', () => {
  sidebar.classList.toggle('open');
  overlay.classList.toggle('open');
});
overlay.addEventListener('click', () => {
  sidebar.classList.remove('open');
  overlay.classList.remove('open');
});

// ── SISTEMA DE PESTAÑAS ──────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.tab-bar').forEach(bar => {
    const week = bar.dataset.week;
    bar.querySelectorAll('.tab-btn').forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        // Desactivar todos los botones de este tab-bar
        bar.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Determinar el tab a mostrar
        const tabName = btn.dataset.tab || (idx === 0 ? 'be' : 'fe');
        const tabId   = `tab-${week}-${tabName}`;

        // Ocultar todos los tab-content de esta semana
        const contenidos = document.querySelectorAll(
          `[id^="tab-${week}-"]`
        );
        contenidos.forEach(c => c.classList.remove('active'));

        // Mostrar el seleccionado
        const target = document.getElementById(tabId);
        if (target) target.classList.add('active');
      });
    });
  });
});

// ── NAV ACTIVO + PROGRESO ────────────────────────────────────
const sections    = document.querySelectorAll('.week-section');
const navItems    = document.querySelectorAll('.nav-item');
const progressBar = document.getElementById('progressBar');
const progressTxt = document.getElementById('progressText');
const TOTAL       = navItems.length;

function updateNav() {
  let current = 0;
  sections.forEach((sec, i) => {
    if (sec.getBoundingClientRect().top <= window.innerHeight * 0.45) current = i;
  });
  navItems.forEach((item, i) => item.classList.toggle('active', i === current));
  const pct = Math.round(((current + 1) / TOTAL) * 100);
  progressBar.style.width = pct + '%';
  progressTxt.textContent = 'Semana ' + (current + 1) + ' de ' + TOTAL;
}

window.addEventListener('scroll', updateNav, { passive: true });
updateNav();

navItems.forEach(item => {
  item.addEventListener('click', () => {
    sidebar.classList.remove('open');
    overlay.classList.remove('open');
  });
});

// ── COPY CODE ────────────────────────────────────────────────
function copyCode(btn) {
  const pre  = btn.closest('.code-block').querySelector('pre');
  const text = pre.innerText || pre.textContent;
  navigator.clipboard.writeText(text).then(() => {
    const orig = btn.textContent;
    btn.textContent = '✓ Copiado';
    btn.classList.add('copied');
    setTimeout(() => { btn.textContent = orig; btn.classList.remove('copied'); }, 2000);
  }).catch(() => {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(ta); ta.select();
    document.execCommand('copy'); document.body.removeChild(ta);
    btn.textContent = '✓ Copiado'; btn.classList.add('copied');
    setTimeout(() => { btn.textContent = 'Copiar'; btn.classList.remove('copied'); }, 2000);
  });
}

// ── AÑO FOOTER ───────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const el = document.getElementById('footer-year');
  if (el) el.textContent = new Date().getFullYear();
});
if (document.readyState !== 'loading') {
  const el = document.getElementById('footer-year');
  if (el) el.textContent = new Date().getFullYear();
}
