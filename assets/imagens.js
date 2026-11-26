/* Corpo Belo — recarrega automaticamente fotos que falharam (erro 503 / lentidão do site de hospedagem). */
(function () {
  var MAX = 8;
  function esperar(tentativa) { return Math.min(1500 * tentativa * tentativa, 20000) + Math.random() * 1000; }
  document.addEventListener('error', function (e) {
    var img = e.target;
    if (!img || img.tagName !== 'IMG') return;
    var base = img.getAttribute('data-src-original') || img.getAttribute('src');
    if (!base || base.indexOf('data:') === 0) return;
    if (!img.getAttribute('data-src-original')) img.setAttribute('data-src-original', base);
    var n = (+img.getAttribute('data-tentativa') || 0) + 1;
    img.setAttribute('data-tentativa', n);
    if (n > MAX) return;
    setTimeout(function () {
      var sep = base.indexOf('?') > -1 ? '&' : '?';
      img.src = base + sep + 'r=' + n;
    }, esperar(n));
  }, true);
  document.addEventListener('load', function (e) {
    var img = e.target;
    if (img && img.tagName === 'IMG' && img.style.visibility === 'hidden') img.style.visibility = '';
  }, true);
})();
