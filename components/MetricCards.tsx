'use client';

import { Metrics } from '@/lib/types';

interface MetricConfig {
  key: keyof Metrics;
  label: string;
  suffix?: string;
  icon: string;
  color: string;
  description: string;
}

const METRICS: MetricConfig[] = [
  {
    key: 'totalComments',
    label: '분석 댓글',
    suffix: '개',
    icon: '💬',
    color: 'var(--cyan)',
    description: 'AI가 분석한 총 댓글 수',
  },
  {
    key: 'positiveRate',
    label: '긍정 반응률',
    suffix: '%',
    icon: '😊',
    color: 'var(--positive)',
    description: '긍정적 감성 댓글 비율',
  },
  {
    key: 'negativeRate',
    label: '부정 반응률',
    suffix: '%',
    icon: '😞',
    color: 'var(--negative)',
    description: '부정적 감성 댓글 비율',
  },
  {
    key: 'overallScore',
    label: '만족도 점수',
    suffix: '점',
    icon: '⭐',
    color: 'var(--warning)',
    description: 'AI 산출 종합 만족도 (0-100)',
  },
  {
    key: 'avgLikes',
    label: '평균 좋아요',
    suffix: '개',
    icon: '👍',
    color: '#A78BFA',
    description: '댓글당 평균 좋아요 수',
  },
  {
    key: 'questionRate',
    label: '질문 비율',
    suffix: '%',
    icon: '❓',
    color: '#38BDF8',
    description: '질문/궁금증 표현 댓글 비율',
  },
  {
    key: 'engagementIndex',
    label: '참여 지수',
    suffix: '%',
    icon: '📈',
    color: '#FB923C',
    description: '(좋아요+댓글) / 조회수 × 100',
  },
  {
    key: 'requestRate',
    label: '후속 요청률',
    suffix: '%',
    icon: '🔔',
    color: '#F472B6',
    description: '다음 영상 요청 댓글 비율',
  },
];

export default function MetricCards({ metrics }: { metrics: Metrics }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
      {METRICS.map((m) => {
        const raw = metrics[m.key];
        const value = typeof raw === 'number' ? raw : 0;
        return (
          <div
            key={m.key}
            className="card p-4 flex flex-col gap-1 animate-fade-in-up"
            style={{ borderTopColor: m.color, borderTopWidth: 2 }}
          >
            <div className="flex items-center justify-between">
              <span className="text-lg">{m.icon}</span>
              <span
                className="mono text-xl font-bold"
                style={{ color: m.color }}
              >
                {value.toLocaleString()}
                <span className="text-xs font-normal ml-0.5">{m.suffix}</span>
              </span>
            </div>
            <p className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
              {m.label}
            </p>
            <p className="text-xs leading-tight" style={{ color: 'var(--text-muted)' }}>
              {m.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}
