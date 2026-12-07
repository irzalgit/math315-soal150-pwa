(function (window, document) {
  'use strict';

  var deferredPrompt = null;

  function setupInstallButton() {
    var banner = document.getElementById('pwaInstallBanner');
    var btn = document.getElementById('pwaInstallBtn');
    if (!banner || !btn) return;

    btn.addEventListener('click', async function () {
      if (!deferredPrompt) return;
      btn.disabled = true;
      try {
        deferredPrompt.prompt();
        await deferredPrompt.userChoice;
      } catch (e) {
        console.warn('PWA install prompt error:', e);
      } finally {
        deferredPrompt = null;
        banner.hidden = true;
        btn.disabled = false;
      }
    });
  }

  window.addEventListener('beforeinstallprompt', function (event) {
    event.preventDefault();
    deferredPrompt = event;
    var banner = document.getElementById('pwaInstallBanner');
    if (banner) banner.hidden = false;
  });

  window.addEventListener('appinstalled', function () {
    deferredPrompt = null;
    var banner = document.getElementById('pwaInstallBanner');
    if (banner) banner.hidden = true;
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupInstallButton);
  } else {
    setupInstallButton();
  }

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(function (err) {
        console.warn('Registrasi Service Worker gagal:', err);
      });
    });
  }
})(window, document);
