export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Metode tidak diizinkan' });
  }

  const { url } = req.body;

  if (!url) {
    return res.status(400).json({ error: 'Tautan video wajib diisi' });
  }

  try {
    const response = await fetch('https://rapidapi.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-rapidapi-key': process.env.RAPIDAPI_KEY,
        'x-rapidapi-host': 'social-download-all-in-one.p.rapidapi.com'
      },
      body: JSON.stringify({ url: url })
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({ error: data.message || 'Gagal memproses video dari API' });
    }

    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ error: 'Terjadi kesalahan pada server' });
  }
}
