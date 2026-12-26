/* PWA: service worker registration + install prompt */
(function () {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("/sw.js").catch(function () {});
    });
  }
  var deferred = null;
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    deferred = e;
    if (document.getElementById("pwa-install-btn")) return;
    var btn = document.createElement("button");
    btn.id = "pwa-install-btn";
    btn.type = "button";
    btn.textContent = "📲 অ্যাপ ইনস্টল করুন";
    btn.setAttribute("aria-label", "Install Business Growth With Reza app");
    btn.style.cssText = "position:fixed;right:16px;bottom:16px;z-index:9999;background:#c9a227;color:#0b1f3a;border:none;border-radius:999px;padding:12px 20px;font-weight:700;font-size:15px;box-shadow:0 8px 24px rgba(0,0,0,.35);cursor:pointer";
    btn.addEventListener("click", function () {
      btn.remove();
      if (deferred) { deferred.prompt(); deferred = null; }
    });
    document.body.appendChild(btn);
    setTimeout(function () { if (btn.parentNode) btn.remove(); }, 30000);
  });
  window.addEventListener("appinstalled", function () {
    var b = document.getElementById("pwa-install-btn");
    if (b) b.remove();
  });
})();
