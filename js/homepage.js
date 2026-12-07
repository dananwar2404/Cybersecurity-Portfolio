/* Docsify re-renders the page on route changes; initialize each new homepage. */
(function () {
  'use strict';
  let roleTimer;
  const roles = ['Security Operations & Detection Engineering', 'Cloud Security & Identity Management', 'AI Security & Threat Analysis', 'Digital Forensics & Incident Response'];
  function init() {
    clearInterval(roleTimer);
    const home = document.querySelector('.portfolio-home');
    if (!home) return;
    const role = home.querySelector('[data-role]');
    let i = 0;
    if (role && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      roleTimer = setInterval(function () {
        if (!role.isConnected) { clearInterval(roleTimer); return; }
        if (document.hidden) return;
        role.classList.remove('ph-switch');
        role.textContent = roles[++i % roles.length];
        void role.offsetWidth;
        role.classList.add('ph-switch');
      }, 3800);
    }
    const buttons = home.querySelectorAll('[data-filter]');
    const cards = home.querySelectorAll('[data-category]');
    buttons.forEach(function (button) {
      button.onclick = function () {
        buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
        cards.forEach(card => { card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter; });
      };
    });
  }
  window.$docsify = window.$docsify || {};
  window.$docsify.plugins = (window.$docsify.plugins || []).concat(function (hook) {
    hook.beforeEach(function (markdown) { clearInterval(roleTimer); return markdown; });
    hook.doneEach(init);
  });
})();
