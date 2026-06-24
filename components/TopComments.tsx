'use client';

import { Comment } from '@/lib/types';

const INTENT_LABELS = {
  praise: { label: '칭찬', color: '#10B981' },
  question: { label: '질문', color: '#38BDF8' },
  criticism: { label: '비판', color: '#EF4444' },
  suggestion: { label: '제안', color: '#F59E0B' },
  experience: { label: '경험', color: '#A78BFA' },
};

export default function TopComments({ comments }: { comments: Comment[] }) {
  const top = [...comments]
    .sort((a, b) => b.likeCount - a.likeCount)
    .slice(0, 5);

  return (
    <div className="card p-5">
      <h3 className="text-sm font-semibold mb-1" style={{ color: 'var(--text-secondary)' }}>
        좋아요 TOP 5 댓글
      </h3>
      <p className="text-xs mb-4" style={{ color: 'var(--text-muted)' }}>
        가장 많은 공감을 받은 댓글 — 시청자 대표 의견
      </p>
      <div className="flex flex-col gap-3">
        {top.map((c, i) => (
          <div
            key={c.id}
            className="flex gap-3 p-3 rounded-lg"
            style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)' }}
          >
            <div
              className="mono text-lg font-bold flex-shrink-0 w-7 text-center"
              style={{ color: i === 0 ? '#F59E0B' : 'var(--text-muted)' }}
            >
              {i + 1}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                  {c.authorName}
                </span>
                {c.sentiment && (
                  <span
                    className={`badge-${c.sentiment} text-xs px-1.5 py-0.5 rounded-full font-medium`}
                  >
                    {c.sentiment === 'positive' ? '긍정' : c.sentiment === 'negative' ? '부정' : '중립'}
                  </span>
                )}
                {c.intent && INTENT_LABELS[c.intent] && (
                  <span
                    className="text-xs px-1.5 py-0.5 rounded-full font-medium"
                    style={{
                      color: INTENT_LABELS[c.intent].color,
                      background: `${INTENT_LABELS[c.intent].color}20`,
                      border: `1px solid ${INTENT_LABELS[c.intent].color}40`,
                    }}
                  >
                    {INTENT_LABELS[c.intent].label}
                  </span>
                )}
              </div>
              <p className="text-sm leading-relaxed line-clamp-3"
                style={{ color: 'var(--text-primary)' }}
                dangerouslySetInnerHTML={{ __html: c.text }}
              />
            </div>
            <div className="flex flex-col items-center gap-0.5 flex-shrink-0">
              <span className="text-base">👍</span>
              <span className="mono text-xs font-bold" style={{ color: 'var(--cyan)' }}>
                {c.likeCount.toLocaleString()}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
