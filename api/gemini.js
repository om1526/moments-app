const MAX_REQUEST_BYTES = 3 * 1024 * 1024;
const MAX_OUTPUT_TOKENS = 8192;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: { message: 'Only POST requests are supported.' } });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      error: { message: 'AI is not configured. Set GEMINI_API_KEY in the Vercel project environment variables.' },
    });
  }

  const body = req.body;
  if (!body || typeof body !== 'object' || Array.isArray(body) ||
    !body.request || typeof body.request !== 'object' || Array.isArray(body.request) ||
    !Array.isArray(body.request.contents) || body.request.contents.length === 0) {
    return res.status(400).json({ error: { message: 'The Gemini request is invalid.' } });
  }

  const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
  if (!/^gemini-[a-zA-Z0-9._-]{1,80}$/.test(model)) {
    return res.status(500).json({ error: { message: 'GEMINI_MODEL is not configured correctly.' } });
  }

  const requestSize = Buffer.byteLength(JSON.stringify(body.request), 'utf8');
  if (requestSize > MAX_REQUEST_BYTES) {
    return res.status(413).json({ error: { message: 'Attachments are too large for this request. Keep them under 2 MB total.' } });
  }

  const requestedTokens = Number(body.request.generationConfig && body.request.generationConfig.maxOutputTokens);
  const maxOutputTokens = Number.isFinite(requestedTokens) && requestedTokens > 0
    ? Math.min(Math.floor(requestedTokens), MAX_OUTPUT_TOKENS)
    : MAX_OUTPUT_TOKENS;
  const requestBody = {
    ...body.request,
    generationConfig: {
      ...body.request.generationConfig,
      maxOutputTokens,
    },
  };
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

  let upstream;
  try {
    upstream = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(requestBody),
    });
  } catch (error) {
    console.error('Gemini upstream request failed:', error);
    return res.status(502).json({ error: { message: 'Could not reach Google Gemini. Try again shortly.' } });
  }

  const responseText = await upstream.text();
  res.status(upstream.status);
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  return res.send(responseText);
}
