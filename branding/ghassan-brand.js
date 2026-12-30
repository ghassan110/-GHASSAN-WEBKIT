/* GHASSAN WEBKIT branding only; exploit routines are not modified. */
(function () {
  function removeBrand() {
    var tag = document.getElementById('ghassan-brand');
    if (tag) tag.remove();
  }

  function updateCompatibilityColors() {
    var box = document.querySelector('.compatibilityMessage');
    if (!box) return;
    var chain = document.getElementById('exploitChainLabel');
    if (chain) {
      var value = chain.textContent.trim();
      chain.hidden = !value || value === '-';
    }
    var text = box.textContent.toLowerCase();
    var unsupported = /not on a ps4|unsupported|not supported|not compatible|غير مدعوم|غير متوافق|غير مدعومه|غير مدعومة|linux|android|windows|macos|ios|unknown platform|playstation 5/.test(text);
    box.querySelectorAll('p').forEach(function (line) {
      line.classList.toggle('status-unsupported', unsupported);
    });
  }

  function init() {
    removeBrand();
    updateCompatibilityColors();
    var box = document.querySelector('.compatibilityMessage');
    if (box && !box.dataset.gwStatusWatch) {
      box.dataset.gwStatusWatch = '1';
      new MutationObserver(updateCompatibilityColors).observe(box, {
        childList: true, subtree: true, characterData: true
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
