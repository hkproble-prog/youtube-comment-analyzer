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
import { Keyword } from '@/lib/types';

const SENTIMENT_COLORS = {
  positive: '#10B981',
  negative: '#EF4444',
  neutral: '#6B7280',
};

export default function KeywordsChart({ keywords }: { keywords: Keyword[] }) {
  const data = [...keywords]
    .sort((a, b) => b.count - a.count)
    .slice(0, 18);

  return (
    <div className="card p-5">
      <h3 className="text-sm font-semibold mb-1" style={{ color: 'var(--text-secondary)' }}>
        키워드 빈도
      </h3>
      <p className="text-xs mb-4" style={{ color: 'var(--text-muted)' }}>
        댓글에서 가장 많이 등장한 상위 18개 키워드 (색상: 감성)
      </p>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 0, right: 16, left: 4, bottom: 0 }}
          barSize={12}
        >
          <XAxis
            type="number"
            tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            type="category"
            dataKey="word"
            tick={{ fill: 'var(--text-secondary)', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            width={80}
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
                fillOpacity={0.8}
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
