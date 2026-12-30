// Release moment: 20 January 2027 at 00:00 in Iraq (UTC+3).
(() => {
  const releaseAt = new Date('2027-01-19T21:00:00.000Z').getTime();
  const ids = ['days', 'hours', 'minutes', 'seconds'];
  const byId = (id) => document.getElementById(id);

  function tick() {
    const remaining = releaseAt - Date.now();
    if (remaining <= 0) {
      ids.forEach((id) => { const node = byId(id); if (node) node.textContent = id === 'days' ? '000' : '00'; });
      const status = byId('status');
      if (status) status.textContent = 'RELEASE DAY — OFFICIAL DOWNLOAD DETAILS COMING SOON';
      return;
    }

    const values = [
      Math.floor(remaining / 86400000),
      Math.floor(remaining / 3600000) % 24,
      Math.floor(remaining / 60000) % 60,
      Math.floor(remaining / 1000) % 60
    ];

    ids.forEach((id, index) => {
      const node = byId(id);
      if (node) node.textContent = String(values[index]).padStart(index === 0 ? 3 : 2, '0');
    });
  }

  tick();
  window.setInterval(tick, 1000);

  const year = byId('year');
  if (year) year.textContent = String(new Date().getFullYear());

  // Reveal sections as they enter the viewport, while keeping content visible
  // for browsers without IntersectionObserver or when reduced motion is enabled.
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.body.classList.add('js-ready');
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
  }
})();