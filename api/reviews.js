// Função serverless: avaliações do Google do PCB em tempo real.
// Lê nota e total do perfil no Google (Places Details) usando a chave
// guardada na variável de ambiente GOOGLE_PLACES_API_KEY da Vercel.
// A chave nunca fica escrita aqui nem aparece no site: a chamada ao Google
// acontece no servidor. Se a chave não estiver configurada ou o Google
// falhar, devolve ok:false e o site usa o número salvo em /data/reviews.json.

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
      'https://maps.googleapis.com/maps/api/place/details/json' +
      '?place_id=' + PLACE_ID +
      '&fields=rating,user_ratings_total' +
      '&language=pt-BR' +
      '&key=' + key;
    const r = await fetch(url, { redirect: 'follow' });
    const d = await r.json();
    if (d.status !== 'OK' || !d.result) {
      res.status(200).send(JSON.stringify({ ok: false, reason: d.status || 'erro' }));
      return;
    }
    const total = d.result.user_ratings_total;
    const ratingNum = d.result.rating;
    const rating =
      typeof ratingNum === 'number' ? ratingNum.toFixed(1).replace('.', ',') : null;
    res.status(200).send(JSON.stringify({ ok: true, total: total, rating: rating }));
  } catch (e) {
    res.status(200).send(JSON.stringify({ ok: false, reason: 'excecao' }));
  }
};
