// Cloudflare Web Analytics: anonymous visit counts, no cookies.
// Paste the token from Cloudflare (Web Analytics ▸ studio.surbeeapp.com ▸ "Manage site" snippet) between the quotes.
// While it is empty, nothing is loaded and nothing is counted.
(function () {
  var TOKEN = "";
  if (!TOKEN || location.hostname !== "studio.surbeeapp.com") return;
  var s = document.createElement("script");
  s.defer = true;
  s.src = "https://static.cloudflareinsights.com/beacon.min.js";
  s.setAttribute("data-cf-beacon", JSON.stringify({ token: TOKEN }));
  document.head.appendChild(s);
})();
