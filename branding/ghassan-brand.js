/* GHASSAN WEBKIT visual cleanup; exploit routines are not modified. */
(function () {
  function cleanBrand() {
    document.querySelectorAll('#ghassan-brand').forEach(function (el) { el.remove(); });
    // One-time cleanup only: never scan the whole page during exploit activity.
    document.querySelectorAll('body *').forEach(function (el) {
      if (el.children.length === 0 && el.textContent.trim() === 'GHASSAN WEBKIT' &&
          el.getBoundingClientRect().bottom > window.innerHeight - 90) {
        el.remove();
      }
    });
  }

  function updateCompatibility() {
    var box = document.querySelector('#initial-screen .compatibilityMessage');
    var fw = document.getElementById('PS4FW');
    var chain = document.getElementById('exploitChainLabel');
    if (!box || !chain) return;
    var value = chain.textContent.trim();
    var empty = !value || value === '-';
    chain.hidden = empty;
    if (empty) {
      box.classList.add('gw-single-status');
      chain.style.display = 'none';
      if (fw) {
        fw.style.width = '100%';
        fw.style.gridColumn = '1 / -1';
      }
    } else {
      box.classList.remove('gw-single-status');
      chain.style.removeProperty('display');
      if (fw) {
        fw.style.removeProperty('width');
        fw.style.removeProperty('grid-column');
      }
    }
    var unsupported = /not on a ps4|unsupported|not supported|not compatible|غير مدعوم|غير متوافق|linux|android|windows|macos|ios|unknown platform|playstation 5/i.test(
      (fw ? fw.textContent : '') + ' ' + value
    );
    [fw, chain].forEach(function (line) {
      if (line) line.classList.toggle('status-unsupported', unsupported);
    });
  }

  function init() {
    cleanBrand();
    updateCompatibility();

    // Watch only the two status labels, not the entire document.
    var targets = [
      document.getElementById('PS4FW'),
      document.getElementById('exploitChainLabel')
    ].filter(Boolean);

    if (targets.length && window.MutationObserver) {
      var observer = new MutationObserver(updateCompatibility);
      targets.forEach(function (target) {
        observer.observe(target, { childList: true, characterData: true, subtree: true });
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
