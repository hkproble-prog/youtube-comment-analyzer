'use client';

interface InsightsPanelProps {
  insights: string[];
  improvements: string[];
  contentIdeas: string[];
  summary: string;
}

export default function InsightsPanel({
  insights,
  improvements,
  contentIdeas,
  summary,
}: InsightsPanelProps) {
  return (
    <div className="card p-5">
      <h3 className="text-sm font-semibold mb-1" style={{ color: 'var(--text-secondary)' }}>
        AI 인사이트
      </h3>
      <p className="text-xs mb-4" style={{ color: 'var(--text-muted)' }}>
        OpenAI가 댓글 데이터에서 추출한 핵심 발견사항 및 제안
      </p>

      {summary && (
        <div
          className="rounded-lg p-4 mb-5"
          style={{ background: 'rgba(6,182,212,0.06)', border: '1px solid rgba(6,182,212,0.2)' }}
        >
          <p className="text-xs font-semibold mb-1" style={{ color: 'var(--cyan)' }}>
            전체 요약
          </p>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {summary}
          </p>
        </div>
      )}

      <div className="grid md:grid-cols-3 gap-5">
        <Section
          title="핵심 발견"
          emoji="🔍"
          color="var(--cyan)"
          items={insights}
          bgColor="rgba(6,182,212,0.04)"
          borderColor="rgba(6,182,212,0.15)"
          numbered
        />
        <Section
          title="개선 제안"
          emoji="⚡"
          color="#F59E0B"
          items={improvements}
          bgColor="rgba(245,158,11,0.04)"
          borderColor="rgba(245,158,11,0.15)"
          numbered
        />
        <Section
          title="다음 콘텐츠 아이디어"
          emoji="💡"
          color="#A78BFA"
          items={contentIdeas}
          bgColor="rgba(167,139,250,0.04)"
          borderColor="rgba(167,139,250,0.15)"
          numbered={false}
        />
      </div>
    </div>
  );
}

function Section({
  title,
  emoji,
  color,
  items,
  bgColor,
  borderColor,
  numbered,
}: {
  title: string;
  emoji: string;
  color: string;
  items: string[];
  bgColor: string;
  borderColor: string;
  numbered: boolean;
}) {
  return (
    <div className="rounded-lg p-4" style={{ background: bgColor, border: `1px solid ${borderColor}` }}>
      <p className="text-xs font-semibold mb-3 flex items-center gap-1.5" style={{ color }}>
        <span>{emoji}</span>
        {title}
      </p>
      <ul className="flex flex-col gap-2.5">
        {items.map((item, i) => (
          <li key={i} className="flex gap-2 text-sm leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}>
            {numbered ? (
              <span
                className="mono text-xs font-bold flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5"
                style={{ background: `${color}20`, color }}
              >
                {i + 1}
              </span>
            ) : (
              <span className="flex-shrink-0 mt-1" style={{ color }}>▸</span>
            )}
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
