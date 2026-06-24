'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { Topic } from '@/lib/types';

const SENTIMENT_COLORS = {
  positive: '#10B981',
  negative: '#EF4444',
  neutral: '#6B7280',
};

export default function TopicsChart({ topics }: { topics: Topic[] }) {
  const data = [...topics]
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);

  return (
    <div className="card p-5 h-full">
      <h3 className="text-sm font-semibold mb-1" style={{ color: 'var(--text-secondary)' }}>
        주요 토픽
      </h3>
      <p className="text-xs mb-4" style={{ color: 'var(--text-muted)' }}>
        AI가 추출한 상위 10개 주제 (색상: 감성)
      </p>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 0, right: 16, left: 8, bottom: 0 }}
          barSize={14}
        >
          <XAxis
            type="number"
            tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            type="category"
            dataKey="name"
            tick={{ fill: 'var(--text-secondary)', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            width={90}
          />
          <Tooltip
            contentStyle={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: 8,
              color: 'var(--text-primary)',
            }}
            formatter={(value) => [`${value}회`, '언급']}
          />
          <Bar dataKey="count" radius={[0, 4, 4, 0]}>
            {data.map((entry, i) => (
              <Cell
                key={i}
                fill={SENTIMENT_COLORS[entry.sentiment] || SENTIMENT_COLORS.neutral}
                fillOpacity={0.85}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      <div className="flex gap-4 mt-2">
        {(['positive', 'neutral', 'negative'] as const).map((s) => (
          <div key={s} className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full" style={{ background: SENTIMENT_COLORS[s] }} />
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {s === 'positive' ? '긍정' : s === 'negative' ? '부정' : '중립'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
