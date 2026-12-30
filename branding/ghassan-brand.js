/* GHASSAN WEBKIT branding only; does not alter exploit routines. */
(function () {
  function addBrand() {
    if (document.getElementById('ghassan-brand')) return;
    var tag = document.createElement('div');
    tag.id = 'ghassan-brand';
    tag.textContent = 'GHASSAN WEBKIT';
    tag.setAttribute('aria-label', 'GHASSAN WEBKIT');
    document.body.appendChild(tag);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addBrand);
  else addBrand();
})();