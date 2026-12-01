// Função serverless: avaliações do Google do PCB em tempo real.
// Usa a Places API (New) para ler nota e total do perfil no Google, com a
// chave guardada na variável de ambiente GOOGLE_PLACES_API_KEY da Vercel.
// A chave nunca aparece no site: a chamada ao Google acontece no servidor.
// Se a chave não estiver configurada ou o Google falhar, devolve ok:false
// e o site usa o número salvo em /data/reviews.json.

const PLACE_ID = 'ChIJe8d9Ss4zWpMROr4LkHDxkhQ'; // PCB Advogados Associados

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  const key = process.env.GOOGLE_PLACES_API_KEY;
  if (!key) {
    res.status(200).send(JSON.stringify({ ok: false, reason: 'sem_chave' }));
    return;
  }

  try {
    const url =
      'https://places.googleapis.com/v1/places/' + PLACE_ID + '?languageCode=pt-BR';
    const r = await fetch(url, {
      headers: {
        'X-Goog-Api-Key': key,
        'X-Goog-FieldMask': 'rating,userRatingCount',
      },
    });
    const d = await r.json();
    if (!r.ok || d.userRatingCount == null) {
      const reason = (d && d.error && d.error.status) || 'erro';
      const detail = (d && d.error && d.error.message) || null;
      res.status(200).send(JSON.stringify({ ok: false, reason: reason, detail: detail }));
      return;
    }
    const total = d.userRatingCount;
    const ratingNum = d.rating;
    const rating =
      typeof ratingNum === 'number' ? ratingNum.toFixed(1).replace('.', ',') : null;
    res.status(200).send(JSON.stringify({ ok: true, total: total, rating: rating }));
  } catch (e) {
    res.status(200).send(JSON.stringify({ ok: false, reason: 'excecao' }));
  }
};
