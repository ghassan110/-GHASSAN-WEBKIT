/* GHASSAN WEBKIT visual cleanup; exploit routines are not modified. */
(function () {
  function cleanBrand() {
    document.querySelectorAll('#ghassan-brand').forEach(function (el) { el.remove(); });
    // Also remove a late-injected copy if the page adds it after startup.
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
    var observer = new MutationObserver(function () {
      cleanBrand();
      updateCompatibility();
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();