'use client';

import { useState } from 'react';
import SearchForm from '@/components/SearchForm';
import LoadingScreen from '@/components/LoadingScreen';
import Dashboard from '@/components/Dashboard';
import { AnalysisResult } from '@/lib/types';

type State = 'idle' | 'loading' | 'result' | 'error';

export default function Home() {
  const [state, setState] = useState<State>('idle');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleAnalyze = async (url: string) => {
    setState('loading');
    setErrorMsg('');

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ videoUrl: url }),
      });

      const data = await res.json();

      if (!res.ok || data.error) {
        throw new Error(data.error || '분석 중 오류가 발생했습니다.');
      }

      setResult(data);
      setState('result');
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : '알 수 없는 오류가 발생했습니다.');
      setState('error');
    }
  };

  const handleReset = () => {
    setState('idle');
    setResult(null);
    setErrorMsg('');
  };

  if (state === 'loading') return <LoadingScreen />;

  if (state === 'result' && result) {
    return <Dashboard result={result} onReset={handleReset} />;
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-16">
      {/* Logo / Hero */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 mb-4 px-3 py-1.5 rounded-full text-xs font-medium"
          style={{
            background: 'rgba(6,182,212,0.1)',
            border: '1px solid rgba(6,182,212,0.25)',
            color: 'var(--cyan)',
          }}>
          <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
          AI 댓글 분석 서비스
        </div>

        <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
          <span style={{ color: 'var(--text-primary)' }}>YouTube 댓글을</span>
          <br />
          <span
            style={{
              background: 'linear-gradient(135deg, var(--cyan), #818CF8)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
            className="text-glow"
          >
            인사이트로 변환
          </span>
        </h1>

        <p className="text-base max-w-lg mx-auto leading-relaxed"
          style={{ color: 'var(--text-secondary)' }}>
          유튜브 영상 URL을 입력하면 AI가 댓글을 심층 분석하여<br />
          시청자 감성, 주요 토픽, 개선 인사이트를 시각화합니다.
        </p>
      </div>

      {/* Search form */}
      <SearchForm onSubmit={handleAnalyze} />

      {/* Error message */}
      {state === 'error' && errorMsg && (
        <div className="mt-4 px-5 py-3 rounded-lg max-w-2xl w-full text-sm"
          style={{
            background: 'rgba(239,68,68,0.1)',
            border: '1px solid rgba(239,68,68,0.3)',
            color: 'var(--negative)',
          }}>
          <strong>오류:</strong> {errorMsg}
        </div>
      )}

      {/* Feature pills */}
      <div className="flex flex-wrap justify-center gap-2 mt-12">
        {[
          '😊 감성 분석',
          '🔍 토픽 추출',
          '📈 트렌드 분석',
          '💡 AI 인사이트',
          '🔑 키워드 빈도',
          '👥 의도 분류',
          '📊 8가지 핵심 지표',
          '🏆 상위 댓글',
        ].map((f) => (
          <span
            key={f}
            className="px-3 py-1.5 rounded-full text-xs"
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid var(--border)',
              color: 'var(--text-secondary)',
            }}
          >
            {f}
          </span>
        ))}
      </div>

      {/* Stats */}
      <div className="flex gap-8 mt-10 text-center">
        {[
          { value: '최대 300개', label: '댓글 분석' },
          { value: '7가지', label: '시각화 차트' },
          { value: '8개', label: '핵심 지표' },
          { value: 'GPT-4o-mini', label: 'AI 엔진' },
        ].map((s) => (
          <div key={s.label}>
            <div className="mono text-lg font-bold" style={{ color: 'var(--cyan)' }}>
              {s.value}
            </div>
            <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{s.label}</div>
          </div>
        ))}
      </div>
    </main>
  );
}
