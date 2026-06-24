'use client';

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { Metrics } from '@/lib/types';

const COLORS = {
  positive: '#10B981',
  negative: '#EF4444',
  neutral: '#6B7280',
};

export default function SentimentChart({ metrics }: { metrics: Metrics }) {
  const data = [
    { name: '긍정', value: metrics.positiveRate, color: COLORS.positive },
    { name: '중립', value: metrics.neutralRate, color: COLORS.neutral },
    { name: '부정', value: metrics.negativeRate, color: COLORS.negative },
  ].filter((d) => d.value > 0);

  const score = metrics.overallScore;
  const scoreColor =
    score >= 70 ? COLORS.positive : score >= 40 ? '#F59E0B' : COLORS.negative;

  return (
    <div className="card p-5 h-full">
      <h3 className="text-sm font-semibold mb-1" style={{ color: 'var(--text-secondary)' }}>
        감성 분포
      </h3>
      <p className="text-xs mb-4" style={{ color: 'var(--text-muted)' }}>
        전체 댓글의 긍정/중립/부정 비율
      </p>

      <div className="relative">
        <ResponsiveContainer width="100%" height={240}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={70}
              outerRadius={100}
              paddingAngle={3}
              dataKey="value"
              strokeWidth={0}
            >
              {data.map((entry, index) => (
                <Cell key={index} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: 8,
                color: 'var(--text-primary)',
              }}
              formatter={(value) => [`${value}%`, '']}
            />
            <Legend
              iconType="circle"
              iconSize={8}
              formatter={(value) => (
                <span style={{ color: 'var(--text-secondary)', fontSize: 12 }}>{value}</span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>

        {/* Center score */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 flex flex-col items-center"
          style={{ marginTop: -36 }}
        >
          <span
            className="mono text-3xl font-bold"
            style={{ color: scoreColor }}
          >
            {score}
          </span>
          <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
            만족도
          </span>
        </div>
      </div>
    </div>
  );
}
