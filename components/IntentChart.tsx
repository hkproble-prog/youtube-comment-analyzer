'use client';

import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Comment } from '@/lib/types';

const INTENT_CONFIG = {
  praise: { label: '칭찬', color: '#10B981', emoji: '🙌' },
  question: { label: '질문', color: '#38BDF8', emoji: '❓' },
  criticism: { label: '비판', color: '#EF4444', emoji: '⚡' },
  suggestion: { label: '제안', color: '#F59E0B', emoji: '💡' },
  experience: { label: '경험공유', color: '#A78BFA', emoji: '📖' },
};

export default function IntentChart({ comments }: { comments: Comment[] }) {
  const counts: Record<string, number> = {};
  for (const c of comments) {
    if (c.intent) counts[c.intent] = (counts[c.intent] || 0) + 1;
  }

  const total = Object.values(counts).reduce((s, v) => s + v, 0) || 1;

  const data = Object.entries(counts)
    .filter(([, v]) => v > 0)
    .map(([key, value]) => ({
      name: INTENT_CONFIG[key as keyof typeof INTENT_CONFIG]?.label ?? key,
      value,
      pct: Math.round((value / total) * 100),
      color: INTENT_CONFIG[key as keyof typeof INTENT_CONFIG]?.color ?? '#6B7280',
      emoji: INTENT_CONFIG[key as keyof typeof INTENT_CONFIG]?.emoji ?? '•',
    }))
    .sort((a, b) => b.value - a.value);

  return (
    <div className="card p-5 h-full">
      <h3 className="text-sm font-semibold mb-1" style={{ color: 'var(--text-secondary)' }}>
        시청자 의도 분류
      </h3>
      <p className="text-xs mb-4" style={{ color: 'var(--text-muted)' }}>
        댓글 작성 의도별 분포
      </p>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            outerRadius={85}
            paddingAngle={3}
            dataKey="value"
            strokeWidth={0}
          >
            {data.map((entry, i) => (
              <Cell key={i} fill={entry.color} fillOpacity={0.85} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: 8,
              color: 'var(--text-primary)',
            }}
            formatter={(value, name) => [
              `${value}개 (${Math.round((Number(value) / total) * 100)}%)`,
              name,
            ]}
          />
          <Legend
            iconType="circle"
            iconSize={8}
            formatter={(value) => (
              <span style={{ color: 'var(--text-secondary)', fontSize: 11 }}>{value}</span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>

      <div className="grid grid-cols-2 gap-2 mt-1">
        {data.map((d) => (
          <div key={d.name} className="flex items-center justify-between px-2 py-1 rounded"
            style={{ background: 'rgba(255,255,255,0.03)' }}>
            <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              {d.emoji} {d.name}
            </span>
            <span className="mono text-xs font-bold" style={{ color: d.color }}>
              {d.pct}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
