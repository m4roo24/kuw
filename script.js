(() => {
  "use strict";

  // 20 January 2027 at 00:00 in Iraq (UTC+3) = 19 January 2027 at 21:00 UTC.
  const releaseAt = new Date("2027-01-19T21:00:00.000Z").getTime();
  const byId = (id) => document.getElementById(id);
  const ids = ["days", "hours", "minutes", "seconds"];
  let countdownTimer;

  function updateCountdown() {
    const remaining = releaseAt - Date.now();
    if (remaining <= 0) {
      const values = ["000", "00", "00", "00"];
      ids.forEach((id, index) => {
        const node = byId(id);
        if (node) node.textContent = values[index];
      });
      const status = byId("status");
      if (status) status.textContent = "TARGET RELEASE MOMENT REACHED — CHECK OFFICIAL CHANNELS";
      if (countdownTimer) window.clearInterval(countdownTimer);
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
      if (node) node.textContent = String(values[index]).padStart(index === 0 ? 3 : 2, "0");
    });
  }

  updateCountdown();
  countdownTimer = window.setInterval(updateCountdown, 1000);

  const year = byId("year");
  if (year) year.textContent = String(new Date().getFullYear());

  const menuButton = byId("menu-toggle");
  const nav = byId("main-nav");
  function closeMenu() {
    if (!menuButton || !nav) return;
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    nav.classList.remove("open");
    document.body.classList.remove("menu-open");
  }
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const willOpen = menuButton.getAttribute("aria-expanded") !== "true";
      menuButton.setAttribute("aria-expanded", String(willOpen));
      menuButton.setAttribute("aria-label", willOpen ? "Close navigation" : "Open navigation");
      nav.classList.toggle("open", willOpen);
      document.body.classList.toggle("menu-open", willOpen);
    });
    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) closeMenu();
    });
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealItems = document.querySelectorAll(
    ".pillar-card, .world-copy, .roadmap-step, .countdown-panel, .faq-list details, .community-content"
  );
  if ("IntersectionObserver" in window && !reduceMotion) {
    revealItems.forEach((item) => item.setAttribute("data-reveal", ""));
    document.body.classList.add("reveal-ready");
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  }
})();