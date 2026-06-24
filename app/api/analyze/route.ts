import { NextRequest, NextResponse } from 'next/server';
import { extractVideoId, fetchVideoInfo, fetchComments } from '@/lib/youtube';
import { analyzeComments, buildSentimentTrend } from '@/lib/openai';
import { AnalysisResult, Metrics } from '@/lib/types';

export async function POST(req: NextRequest) {
  try {
    const { videoUrl } = await req.json();

    if (!videoUrl) {
      return NextResponse.json({ error: 'YouTube URL을 입력해주세요.' }, { status: 400 });
    }

    const videoId = extractVideoId(videoUrl);
    if (!videoId) {
      return NextResponse.json({ error: '올바른 YouTube URL이 아닙니다.' }, { status: 400 });
    }

    const youtubeKey = process.env.YOUTUBE_API_KEY;
    const openaiKey = process.env.OPENAI_API_KEY;

    if (!youtubeKey || !openaiKey) {
      return NextResponse.json({ error: 'API 키가 설정되지 않았습니다.' }, { status: 500 });
    }

    const [videoInfo, rawComments] = await Promise.all([
      fetchVideoInfo(videoId, youtubeKey),
      fetchComments(videoId, youtubeKey, 300),
    ]);

    if (!rawComments.length) {
      return NextResponse.json({ error: '댓글이 없거나 댓글 기능이 비활성화된 영상입니다.' }, { status: 400 });
    }

    const analysis = await analyzeComments(rawComments, videoInfo.title, openaiKey);

    const sentimentMap = new Map(analysis.sentiments.map((s) => [s.id, s]));
    const intentMap = new Map(analysis.intents.map((i) => [i.id, i]));

    const comments = rawComments.map((c) => ({
      ...c,
      sentiment: sentimentMap.get(c.id)?.label,
      sentimentScore: sentimentMap.get(c.id)?.score,
      intent: intentMap.get(c.id)?.type,
    }));

    const positiveCount = comments.filter((c) => c.sentiment === 'positive').length;
    const negativeCount = comments.filter((c) => c.sentiment === 'negative').length;
    const neutralCount = comments.filter((c) => c.sentiment === 'neutral').length;
    const questionCount = comments.filter((c) => c.intent === 'question').length;
    const requestKeywords = ['다음', '파트2', 'part 2', '2편', '후속', '다음편', '더 보고', '시리즈'];
    const requestCount = comments.filter((c) =>
      requestKeywords.some((kw) => c.text.toLowerCase().includes(kw))
    ).length;
    const totalLikes = comments.reduce((sum, c) => sum + c.likeCount, 0);

    const metrics: Metrics = {
      totalComments: comments.length,
      positiveRate: Math.round((positiveCount / comments.length) * 100),
      negativeRate: Math.round((negativeCount / comments.length) * 100),
      neutralRate: Math.round((neutralCount / comments.length) * 100),
      overallScore: analysis.overallScore,
      avgLikes: Math.round((totalLikes / comments.length) * 10) / 10,
      questionRate: Math.round((questionCount / comments.length) * 100),
      engagementIndex:
        Math.round(
          (((videoInfo.likeCount + videoInfo.commentCount) / (videoInfo.viewCount || 1)) * 100) * 100
        ) / 100,
      requestRate: Math.round((requestCount / comments.length) * 100),
    };

    const sentimentTrend = buildSentimentTrend(comments, analysis.sentiments);

    const result: AnalysisResult = {
      videoInfo,
      comments,
      overallScore: analysis.overallScore,
      topics: analysis.topics || [],
      keywords: analysis.keywords || [],
      insights: analysis.insights || [],
      improvements: analysis.improvements || [],
      contentIdeas: analysis.contentIdeas || [],
      summary: analysis.summary || '',
      metrics,
      sentimentTrend,
    };

    return NextResponse.json(result);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : '분석 중 오류가 발생했습니다.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
