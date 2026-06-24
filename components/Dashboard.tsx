'use client';

import { AnalysisResult } from '@/lib/types';
import VideoInfoCard from './VideoInfoCard';
import MetricCards from './MetricCards';
import SentimentChart from './SentimentChart';
import TopicsChart from './TopicsChart';
import SentimentTrend from './SentimentTrend';
import IntentChart from './IntentChart';
import LengthHistogram from './LengthHistogram';
import KeywordsChart from './KeywordsChart';
import InsightsPanel from './InsightsPanel';
import TopComments from './TopComments';

export default function Dashboard({
  result,
  onReset,
}: {
  result: AnalysisResult;
  onReset: () => void;
}) {
  return (
    <div className="min-h-screen px-4 py-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
            댓글 분석 대시보드
          </h1>
          <p className="text-sm mt-0.5" style={{ color: 'var(--text-muted)' }}>
            {result.metrics.totalComments}개 댓글 분석 완료
          </p>
        </div>
        <button
          onClick={onReset}
          className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
          style={{
            background: 'rgba(6,182,212,0.1)',
            border: '1px solid rgba(6,182,212,0.3)',
            color: 'var(--cyan)',
          }}
        >
          ← 새 영상 분석
        </button>
      </div>

      <div className="flex flex-col gap-4">
        {/* Video info */}
        <VideoInfoCard video={result.videoInfo} />

        {/* 8 metric cards */}
        <MetricCards metrics={result.metrics} />

        {/* Row: Sentiment donut + Topics bar */}
        <div className="grid md:grid-cols-2 gap-4">
          <SentimentChart metrics={result.metrics} />
          <TopicsChart topics={result.topics} />
        </div>

        {/* Full-width trend */}
        {result.sentimentTrend.length > 0 && (
          <SentimentTrend trend={result.sentimentTrend} />
        )}

        {/* Row: Intent pie + Keywords bar */}
        <div className="grid md:grid-cols-2 gap-4">
          <IntentChart comments={result.comments} />
          <KeywordsChart keywords={result.keywords} />
        </div>

        {/* Length histogram */}
        <LengthHistogram comments={result.comments} />

        {/* AI Insights */}
        <InsightsPanel
          insights={result.insights}
          improvements={result.improvements}
          contentIdeas={result.contentIdeas}
          summary={result.summary}
        />

        {/* Top comments */}
        <TopComments comments={result.comments} />
      </div>

      <p className="text-center text-xs mt-8 mb-4" style={{ color: 'var(--text-muted)' }}>
        분석 결과는 AI 모델에 의해 생성되었으며 참고용으로만 활용하세요.
      </p>
    </div>
  );
}
