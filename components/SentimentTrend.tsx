'use client';

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
} from 'recharts';
import { SentimentPoint } from '@/lib/types';

export default function SentimentTrend({ trend }: { trend: SentimentPoint[] }) {
  const step = Math.max(1, Math.floor(trend.length / 8));
  const ticks = trend
    .filter((_, i) => i % step === 0)
    .map((p) => p.index);

  return (
    <div className="card p-5">
      <h3 className="text-sm font-semibold mb-1" style={{ color: 'var(--text-secondary)' }}>
        감성 트렌드
      </h3>
      <p className="text-xs mb-4" style={{ color: 'var(--text-muted)' }}>
        댓글 순서에 따른 감성 변화 흐름 (양수: 긍정, 음수: 부정)
      </p>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={trend} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="gradPos" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gradNeg" x1="0" y1="1" x2="0" y2="0">
              <stop offset="5%" stopColor="#EF4444" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="index"
            ticks={ticks}
            tick={{ fill: 'var(--text-muted)', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            label={{ value: '댓글 순서', position: 'insideBottom', fill: 'var(--text-muted)', fontSize: 10, dy: 12 }}
          />
          <YAxis
            domain={[-100, 100]}
            tick={{ fill: 'var(--text-muted)', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: 8,
              color: 'var(--text-primary)',
              fontSize: 12,
            }}
            formatter={(value) => [
              `${Number(value) > 0 ? '+' : ''}${value}`,
              '감성 점수',
            ]}
            labelFormatter={(label) => `${label}번째 댓글`}
          />
          <ReferenceLine y={0} stroke="var(--border-bright)" strokeDasharray="4 4" />
          <Area
            type="monotone"
            dataKey="score"
            stroke="#06B6D4"
            strokeWidth={2}
            fill="url(#gradPos)"
            dot={false}
            activeDot={{ r: 4, fill: 'var(--cyan)' }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
