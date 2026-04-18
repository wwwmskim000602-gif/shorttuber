import { YoutubeTranscript } from 'youtube-transcript';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  try {
    const { url } = req.body;
    const patterns = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
      /^([a-zA-Z0-9_-]{11})$/
    ];
    let videoId = null;
    for (const p of patterns) {
      const m = url.match(p);
      if (m) { videoId = m[1]; break; }
    }
    if (!videoId) return res.status(400).json({ error: '올바른 유튜브 링크가 아닙니다' });

    let transcript = null;
    for (const lang of ['ko', 'en']) {
      try {
        const t = await YoutubeTranscript.fetchTranscript(videoId, { lang });
        if (t && t.length > 0) { transcript = t; break; }
      } catch (e) { continue; }
    }
    if (!transcript) {
      try { transcript = await YoutubeTranscript.fetchTranscript(videoId); } catch (e) {}
    }
    if (!transcript || transcript.length === 0) {
      return res.status(404).json({ error: '이 영상에는 자막이 없습니다' });
    }

    let title = '';
    let thumbnail = `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`;
    try {
      const r = await fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`);
      const info = await r.json();
      title = info.title || '';
      thumbnail = info.thumbnail_url || thumbnail;
    } catch (e) {}

    const fullText = transcript.map(t => t.text).join(' ');
    res.json({ videoId, transcript: fullText, title, thumbnail });
  } catch (err) {
    res.status(500).json({ error: '자막 추출 실패: ' + err.message });
  }
}
