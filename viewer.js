// Glaz Studios — full-screen view of one photo or film (Home wall and Our work).
// Photos show whole; films play with sound and controls. Arrows, swipe and Esc work.
let box = null, list = [], at = 0, sx = null;

function build() {
  box = document.createElement('div');
  box.className = 'vw'; box.hidden = true;
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Photo');
  box.innerHTML = `<div class="vw-in"></div>
    <button class="vw-x" type="button" aria-label="Close">CLOSE</button>
    <button class="vw-p" type="button" aria-label="Previous">‹</button>
    <button class="vw-n" type="button" aria-label="Next">›</button>
    <span class="vw-c"></span>`;
  const css = document.createElement('style');
  css.textContent = `
  .vw { position: fixed; inset: 0; z-index: 200; background: #000; display: flex; align-items: center; justify-content: center; }
  .vw[hidden] { display: none; }
  .vw-in { position: absolute; inset: calc(64px + env(safe-area-inset-top)) 0 calc(64px + env(safe-area-inset-bottom)); display: flex; align-items: center; justify-content: center; }
  .vw-in img, .vw-in video { max-width: 100%; max-height: 100%; width: auto; height: auto; object-fit: contain; }
  .vw button { position: absolute; background: none; border: 0; color: #F1EBDF; cursor: pointer; font: 500 12px/1 'Barlow Condensed', sans-serif; letter-spacing: .26em; padding: 14px; }
  .vw-x { top: calc(10px + env(safe-area-inset-top)); right: 10px; }
  .vw-p, .vw-n { top: 50%; transform: translateY(-50%); font: 300 44px/1 'Cormorant Garamond', serif !important; letter-spacing: 0 !important; padding: 20px 16px !important; opacity: .7; }
  .vw-p { left: 4px; } .vw-n { right: 4px; } .vw-p:hover, .vw-n:hover { opacity: 1; }
  .vw-c { position: absolute; bottom: calc(22px + env(safe-area-inset-bottom)); left: 0; right: 0; text-align: center; font: 500 11px/1 'Barlow Condensed', sans-serif; letter-spacing: .26em; color: #8A847B; }
  .vw button:focus { outline: none; } .vw button:focus-visible { outline: 1px solid #E8DCC2; }
  @media (hover: none) { .vw-p, .vw-n { display: none; } }`;
  document.head.appendChild(css);
  document.body.appendChild(box);
  box.querySelector('.vw-x').addEventListener('click', close);
  box.querySelector('.vw-p').addEventListener('click', () => show(at - 1));
  box.querySelector('.vw-n').addEventListener('click', () => show(at + 1));
  box.addEventListener('click', (e) => { if (e.target === box || e.target.classList.contains('vw-in')) close(); });
  box.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', (e) => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 50) show(at + (dx < 0 ? 1 : -1)); });
  addEventListener('keydown', (e) => {
    if (box.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(at - 1);
    if (e.key === 'ArrowRight') show(at + 1);
  });
}

function show(i) {
  if (!list.length) return;
  at = (i + list.length) % list.length;
  const it = list[at], inn = box.querySelector('.vw-in');
  inn.querySelector('video')?.pause();
  if (it.video) {
    inn.innerHTML = '<video controls playsinline autoplay></video>';
    const v = inn.firstChild; if (it.poster) v.poster = it.poster; v.src = it.full || it.video; v.play().catch(() => {});
  } else {
    inn.innerHTML = '<img alt="A wedding by Glaz Studios">';
    inn.firstChild.src = it.src; if (it.bw) inn.firstChild.style.filter = 'grayscale(1) contrast(1.04)';
  }
  box.querySelector('.vw-c').textContent = list.length > 1 ? `${String(at + 1).padStart(2, '0')} / ${String(list.length).padStart(2, '0')}` : '';
}

export function open(items, i) {
  if (!box) build();
  list = items; box.hidden = false; document.documentElement.style.overflow = 'hidden';
  show(i);
}
export function close() {
  if (!box) return;
  box.querySelector('.vw-in video')?.pause();
  box.querySelector('.vw-in').innerHTML = '';
  box.hidden = true; document.documentElement.style.overflow = '';
}
