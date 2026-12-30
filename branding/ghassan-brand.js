/* GHASSAN WEBKIT compatibility helper.
   One initial pass and a narrowly-scoped observer; never scan the full page. */
(function () {
  function cleanBrand() {
    var nodes = document.querySelectorAll('#ghassan-brand');
    for (var i = 0; i < nodes.length; i++) nodes[i].remove();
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
    var chain = document.getElementById('exploitChainLabel');
    if (chain && window.MutationObserver) {
      var observer = new MutationObserver(updateCompatibility);
      observer.observe(chain, { childList: true, characterData: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();