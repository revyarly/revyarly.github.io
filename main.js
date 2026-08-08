(function () {
  const root = document.documentElement;
  const toggle = document.getElementById("theme-toggle");
  const menuBtn = document.getElementById("menu-toggle");
  const nav = document.getElementById("nav-links");
  const funFactsBtn = document.getElementById("fun-facts-toggle");
  const funFacts = document.getElementById("fun-facts");

  const savedTheme = localStorage.getItem("theme");
  if (savedTheme) {
    root.setAttribute("data-theme", savedTheme);
  } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    root.setAttribute("data-theme", "dark");
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
    });
  }

  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      nav.classList.toggle("open");
    });
  }

  if (funFactsBtn && funFacts) {
    funFactsBtn.addEventListener("click", function () {
      const expanded = funFactsBtn.getAttribute("aria-expanded") === "true";
      funFactsBtn.setAttribute("aria-expanded", String(!expanded));
      funFacts.classList.toggle("open", !expanded);
    });
  }
})();
