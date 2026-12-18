export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Metode tidak diizinkan' });
  }

  const { url } = req.body || {};

  if (!url) {
    return res.status(400).json({ error: 'Tautan video wajib diisi' });
  }

  if (!process.env.RAPIDAPI_KEY) {
    return res.status(500).json({ error: 'RAPIDAPI_KEY belum terbaca di pengaturan Vercel' });
  }

  try {
    const response = await fetch('https://rapidapi.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-rapidapi-key': process.env.RAPIDAPI_KEY,
        'x-rapidapi-host': 'https://rapidapi.com'
      },
      body: JSON.stringify({ url })
    });

    const text = await response.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch (e) {
      return res.status(502).json({ error: 'Respons API tidak valid: ' + text.slice(0, 100) });
    }

    if (!response.ok) {
      return res.status(response.status).json({ error: data.message || 'Gagal dari RapidAPI (' + response.status + ')' });
    }

    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ error: 'Detail error server: ' + error.message });
  }
}
