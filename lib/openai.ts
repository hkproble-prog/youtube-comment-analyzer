import OpenAI from 'openai';
import { Comment, Topic, Keyword, SentimentPoint } from './types';

interface RawComment {
  id: string;
  text: string;
  likes: number;
}

interface OpenAIAnalysis {
  overallScore: number;
  sentiments: { id: string; label: 'positive' | 'negative' | 'neutral'; score: number }[];
  intents: { id: string; type: 'praise' | 'question' | 'criticism' | 'suggestion' | 'experience' }[];
  topics: Topic[];
  keywords: Keyword[];
  insights: string[];
  improvements: string[];
  contentIdeas: string[];
  summary: string;
}

export async function analyzeComments(
  comments: Comment[],
  videoTitle: string,
  apiKey: string
): Promise<OpenAIAnalysis> {
  const client = new OpenAI({ apiKey });

  const sample: RawComment[] = comments.slice(0, 150).map((c) => ({
    id: c.id,
    text: c.text.substring(0, 400),
    likes: c.likeCount,
  }));

  const prompt = `당신은 유튜브 댓글 분석 전문가입니다. 유튜브 영상 "${videoTitle}"의 댓글 ${sample.length}개를 분석해주세요.

반드시 아래 JSON 구조로만 응답하세요:
{
  "overallScore": <시청자 종합 만족도 0-100>,
  "sentiments": [{"id": "댓글ID", "label": "positive|negative|neutral", "score": <0-100>}],
  "intents": [{"id": "댓글ID", "type": "praise|question|criticism|suggestion|experience"}],
  "topics": [{"name": "주제명(한국어)", "count": <언급횟수>, "sentiment": "positive|negative|neutral"}],
  "keywords": [{"word": "키워드(한국어)", "count": <언급횟수>, "sentiment": "positive|negative|neutral"}],
  "insights": ["핵심발견1", "핵심발견2", "핵심발견3", "핵심발견4", "핵심발견5"],
  "improvements": ["개선제안1", "개선제안2", "개선제안3"],
  "contentIdeas": ["콘텐츠아이디어1", "콘텐츠아이디어2", "콘텐츠아이디어3"],
  "summary": "전체 댓글 반응 요약 (2-3문장)"
}

분석 규칙:
- sentiments와 intents는 제공된 모든 댓글에 대해 분석 (배열 길이 = 댓글 수)
- topics는 8-10개 주요 주제 추출
- keywords는 상위 20개 키워드 추출
- insights는 크리에이터가 반드시 알아야 할 핵심 발견 5가지
- improvements는 영상/채널 개선을 위한 구체적 제안 3가지
- contentIdeas는 시청자 댓글 기반 다음 영상 아이디어 3가지
- 모든 텍스트 응답은 한국어로 작성
- 댓글이 외국어여도 한국어로 분석 결과 작성

댓글 데이터:
${JSON.stringify(sample)}`;

  const response = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }],
    response_format: { type: 'json_object' },
    temperature: 0.3,
  });

  const result = JSON.parse(response.choices[0].message.content || '{}') as OpenAIAnalysis;
  return result;
}

export function buildSentimentTrend(
  comments: Comment[],
  sentiments: { id: string; label: 'positive' | 'negative' | 'neutral'; score: number }[]
): SentimentPoint[] {
  const sentimentMap = new Map(sentiments.map((s) => [s.id, s]));
  const scored = comments
    .map((c, i) => {
      const s = sentimentMap.get(c.id);
      if (!s) return null;
      const score = s.label === 'positive' ? s.score : s.label === 'negative' ? -s.score : 0;
      return { index: i + 1, score, label: s.label };
    })
    .filter(Boolean) as SentimentPoint[];

  // smooth with a rolling window of 10
  const window = 10;
  return scored.map((point, i) => {
    const start = Math.max(0, i - Math.floor(window / 2));
    const end = Math.min(scored.length, start + window);
    const slice = scored.slice(start, end);
    const avg = slice.reduce((sum, p) => sum + p.score, 0) / slice.length;
    return { ...point, score: Math.round(avg) };
  });
}
