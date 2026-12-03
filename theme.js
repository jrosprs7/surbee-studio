// Light / dark page: the ☀ / 🌙 button, otherwise the system setting.
// Same storage key as the Nerdy PDF page, so a visitor's choice carries over between the pages.
(function () {
  var btn = document.getElementById("theme-btn");
  var root = document.documentElement;
  var mq = matchMedia("(prefers-color-scheme: dark)");
  var isDark = function () { return root.getAttribute("data-theme") === "ink-dark"; };
  var show = function () {
    btn.textContent = isDark() ? "🌙" : "☀";
    btn.title = isDark() ? "Switch to the light page" : "Switch to the dark page";
    btn.setAttribute("aria-label", btn.title);
  };
  btn.addEventListener("click", function () {
    var t = isDark() ? "ink" : "ink-dark";
    root.setAttribute("data-theme", t);
    try { localStorage.setItem("nerdy-site-theme", t); } catch (e) {}
    show();
  });
  mq.addEventListener("change", function () {
    var saved = null;
    try { saved = localStorage.getItem("nerdy-site-theme"); } catch (e) {}
    if (!saved) { root.setAttribute("data-theme", mq.matches ? "ink-dark" : "ink"); show(); }
  });
  show();
})();
