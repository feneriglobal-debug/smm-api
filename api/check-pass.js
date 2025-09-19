export default async function handler(req, res) {
  // CORS – tylko Twoja strona
  res.setHeader('Access-Control-Allow-Origin', 'https://narzedzia-smm.feneriglobal.com');
  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Method not allowed' });

  try {
    const PREMIUM_PASS = process.env.PREMIUM_PASS || 'smm2025';

    // Bezpieczny odczyt body
    let payload = {};
    if (req.body && typeof req.body === 'object') {
      payload = req.body;
    } else {
      const chunks = [];
      for await (const c of req) chunks.push(c);
      try { payload = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'); } catch (_) {}
    }

    const pass = (payload.pass || '').toString();

    if (!pass) return res.status(400).json({ ok: false, error: 'Password required' });

    const ok = pass === PREMIUM_PASS;
    if (!ok) return res.status(401).json({ ok: false });

    return res.status(200).json({ ok: true });
  } catch (err) {
    return res.status(500).json({ ok: false, error: 'Server error' });
  }
}
