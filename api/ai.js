import Anthropic from '@anthropic-ai/sdk';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  try {
    const { type, text } = req.body;
    const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

    let prompt;
    if (type === 'clean') {
      prompt = `다음은 유튜브 자동 생성 자막입니다. 음성 인식 오류, 오타, 띄어쓰기를 자연스럽게 교정하고 적절히 문장부호와 줄바꿈을 넣어 읽기 편하게 만들어주세요. 내용은 절대 바꾸지 말고 원문 그대로 유지하세요. 교정된 텍스트만 출력하고 설명은 하지 마세요.\n\n${text.slice(0, 10000)}`;
    } else if (type === 'analyze') {
      prompt = `다음 유튜브 영상의 대본을 크리에이터 교육용으로 분석해주세요. "왜 이 영상이 떡상했을지" 다른 크리에이터가 배울 수 있게 정리해주세요.

다음 형식으로 작성:

🎯 한 줄 요약
(영상 핵심 한 문장)

🔥 떡상 요인 분석

1) 훅 (초반 15초)
- 어떻게 시청자를 잡았는지
- 구체적 문장 인용

2) 스토리 구조
- 어떤 흐름으로 전개 (기승전결/문제-해결/리스트 등)

3) 감정 트리거
- 어떤 감정을 자극 (호기심/공감/놀람/유용성 등)

4) 언어·화법 특징
- 말투, 표현, 시청자와의 거리감

💡 훔쳐갈 포인트 3~5개
(실제로 따라할 수 있는 구체적 기법과 적용 방법)

⚠️ 주의할 점
(이 영상만의 특수 조건, 일반화하기 어려운 부분)

[대본]
${text.slice(0, 12000)}`;
    } else {
      return res.status(400).json({ error: 'type 필요' });
    }

    const msg = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 4000,
      messages: [{ role: 'user', content: prompt }]
    });

    res.json({ result: msg.content[0].text });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
