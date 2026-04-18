import Anthropic from '@anthropic-ai/sdk';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  try {
    const { userPrompt, systemPrompt } = req.body;
    if (!userPrompt) return res.status(400).json({ error: 'userPrompt 필요' });

    const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

    const msg = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1000,
      system: systemPrompt || '',
      messages: [{ role: 'user', content: userPrompt }]
    });

    const result = msg.content.filter(c => c.type === 'text').map(c => c.text).join('\n');
    res.json({ result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
