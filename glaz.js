// Glaz Studios — shared behaviour for Our work, About, FAQ and Booking:
// the year in the footer and a solid top bar after a little scroll. No page transitions.
(() => {
  document.querySelectorAll('[data-yr]').forEach((el) => { el.textContent = new Date().getFullYear(); });
  const nav = document.getElementById('nav'); if (!nav) return;
  const set = () => nav.classList.toggle('solid', scrollY > 30);
  addEventListener('scroll', set, { passive: true }); set();
})();
