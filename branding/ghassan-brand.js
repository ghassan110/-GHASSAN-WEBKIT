/* GHASSAN WEBKIT branding only; exploit routines are not modified. */
(function () {
  function addBrand() {
    var tag = document.getElementById('ghassan-brand');
    if (!tag) {
      tag = document.createElement('div');
      tag.id = 'ghassan-brand';
      document.body.appendChild(tag);
    }
    tag.textContent = 'GHASSAN WEBKIT';
    tag.setAttribute('aria-label', 'GHASSAN WEBKIT');
  }

  function updateCompatibilityColors() {
    var box = document.querySelector('.compatibilityMessage');
    if (!box) return;
    var text = box.textContent.toLowerCase();
    var unsupported = /not on a ps4|unsupported|not supported|not compatible|غير مدعوم|غير متوافق|غير مدعومه|غير مدعومة|linux|android|windows|macos|ios|unknown platform|playstation 5/.test(text);
    box.querySelectorAll('p').forEach(function (line) {
      line.classList.toggle('status-unsupported', unsupported);
    });
  }

  function init() {
    addBrand();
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
