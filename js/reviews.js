/* Avaliações do Google em tempo real.
   1º tenta a função /api/reviews (puxa nota e total direto do Google).
   Se falhar ou a chave ainda não estiver configurada, usa o número salvo
   em /data/reviews.json (fallback). Em qualquer caso, nunca quebra: mantém
   o número que já está no HTML. */
(function () {
  function apply(d) {
    if (!d) return false;
    var total = d.total;
    if (total == null) return false;
    document.querySelectorAll('[data-reviews-total]').forEach(function (el) {
      el.textContent = total;
    });
    if (d.rating) {
      document.querySelectorAll('[data-reviews-rating]').forEach(function (el) {
        el.textContent = d.rating;
      });
    }
    return true;
  }

  function fallback() {
    fetch('/data/reviews.json', { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(apply)
      .catch(function () {});
  }

  try {
    fetch('/api/reviews', { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (d && d.ok && apply(d)) return;
        fallback();
      })
      .catch(fallback);
  } catch (e) {
    try { fallback(); } catch (_) {}
  }
})();
