(function () {
  var root = document.documentElement;
  var KEY = "wooutfit-theme";

  function savedTheme() {
    try {
      var value = localStorage.getItem(KEY);
      return value === "dark" || value === "light" ? value : null;
    } catch (error) {
      return null;
    }
  }

  function saveTheme(value) {
    try {
      localStorage.setItem(KEY, value);
    } catch (error) {}
  }

  var initial = savedTheme();
  if (initial) root.setAttribute("data-theme", initial);

  var media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function currentTheme() {
    var explicit = root.getAttribute("data-theme");
    if (explicit === "dark" || explicit === "light") return explicit;
    return media && media.matches ? "dark" : "light";
  }

  function syncLabel(toggle) {
    var label = currentTheme() === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro";
    toggle.setAttribute("aria-label", label);
    toggle.setAttribute("title", label);
  }

  function init() {
    var toggle = document.getElementById("theme-toggle");
    if (!toggle) return;

    toggle.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      saveTheme(next);
      syncLabel(toggle);
    });

    if (media) {
      if (media.addEventListener) media.addEventListener("change", function () { syncLabel(toggle); });
      else if (media.addListener) media.addListener(function () { syncLabel(toggle); });
    }

    syncLabel(toggle);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
