'use client';

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Comment } from '@/lib/types';

const BUCKETS = [
  { label: '1–20자', min: 1, max: 20, color: '#38BDF8', desc: '단순 반응' },
  { label: '21–50자', min: 21, max: 50, color: '#06B6D4', desc: '짧은 의견' },
  { label: '51–100자', min: 51, max: 100, color: '#A78BFA', desc: '중간 참여' },
  { label: '101–200자', min: 101, max: 200, color: '#F59E0B', desc: '깊은 참여' },
  { label: '200자+', min: 201, max: Infinity, color: '#10B981', desc: '심층 의견' },
];

export default function LengthHistogram({ comments }: { comments: Comment[] }) {
  const data = BUCKETS.map((b) => ({
    ...b,
    count: comments.filter((c) => {
      const len = c.text.replace(/<[^>]+>/g, '').length;
      return len >= b.min && len <= b.max;
    }).length,
  }));

  const maxCount = Math.max(...data.map((d) => d.count), 1);

  return (
    <div className="card p-5">
      <h3 className="text-sm font-semibold mb-1" style={{ color: 'var(--text-secondary)' }}>
        댓글 길이 분포
      </h3>
      <p className="text-xs mb-4" style={{ color: 'var(--text-muted)' }}>
        댓글 길이별 분포 — 긴 댓글일수록 깊은 참여를 의미합니다
      </p>
      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={data} margin={{ top: 4, right: 8, left: -20, bottom: 0 }} barSize={36}>
          <XAxis
            dataKey="label"
            tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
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
            }}
            formatter={(value) => [`${value}개`, '댓글 수']}
          />
          <Bar dataKey="count" radius={[4, 4, 0, 0]}>
            {data.map((entry, i) => (
              <Cell key={i} fill={entry.color} fillOpacity={0.8} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      <div className="grid grid-cols-5 gap-1 mt-2">
        {data.map((d) => (
          <div key={d.label} className="text-center">
            <div className="mono text-sm font-bold" style={{ color: d.color }}>
              {Math.round((d.count / (comments.length || 1)) * 100)}%
            </div>
            <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{d.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
