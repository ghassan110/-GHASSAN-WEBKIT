/* GHASSAN WEBKIT branding only; does not alter exploit routines. */
(function () {
  function addBrand() {
    if (document.getElementById('ghassan-brand')) return;
    var tag = document.createElement('div');
    tag.id = 'ghassan-brand';
    tag.textContent = 'GHASSAN WEBKIT  •  PRO MAX';
    tag.setAttribute('aria-label', 'GHASSAN WEBKIT');
    document.body.appendChild(tag);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addBrand);
  else addBrand();
})();
  function updateCompatibilityStatus() {
    var box = document.querySelector('.compatibilityMessage');
    if (!box) return;
    var textValue = box.textContent.toLowerCase();
    var unsupported = /not supported|unsupported|not compatible|غير مدعوم|غير متوافق|غير مدعومه|غير مدعومة/.test(textValue);
    box.querySelectorAll('p').forEach(function (line) {
      line.classList.toggle('status-unsupported', unsupported);
    });
  }
  function watchCompatibilityStatus() {
    var box = document.querySelector('.compatibilityMessage');
    if (!box || box.dataset.gwWatching) return;
    box.dataset.gwWatching = '1';
    new MutationObserver(updateCompatibilityStatus).observe(box, {childList:true, subtree:true, characterData:true});
    updateCompatibilityStatus();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watchCompatibilityStatus);
  else watchCompatibilityStatus();
