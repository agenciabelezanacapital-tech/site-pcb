/* Avaliações do Google em tempo real: lê /data/reviews.json (fonte única,
   sincronizada com o Google) e atualiza o número exibido em todas as páginas.
   Se falhar, mantém o número que já está no HTML (fallback). */
(function () {
  try {
    fetch('/data/reviews.json', { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d) return;
        if (d.total != null) {
          document.querySelectorAll('[data-reviews-total]').forEach(function (el) {
            el.textContent = d.total;
          });
        }
        if (d.rating) {
          document.querySelectorAll('[data-reviews-rating]').forEach(function (el) {
            el.textContent = d.rating;
          });
        }
      })
      .catch(function () {});
  } catch (e) {}
})();
