'use client';

import { useState } from 'react';

export default function SearchForm({ onSubmit }: { onSubmit: (url: string) => void }) {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) {
      setError('YouTube URL을 입력해주세요.');
      return;
    }
    setError('');
    onSubmit(url.trim());
  };

  const examples = [
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    'https://youtu.be/VIDEO_ID',
  ];

  return (
    <div className="w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <div className="relative">
          <div className="absolute left-4 top-1/2 -translate-y-1/2">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.96A29 29 0 0023 12a29 29 0 00-.46-5.58z"
                fill="#EF4444" />
              <polygon points="9.75,15.02 15.5,12 9.75,8.98 9.75,15.02" fill="white" />
            </svg>
          </div>
          <input
            type="text"
            value={url}
            onChange={(e) => { setUrl(e.target.value); setError(''); }}
            placeholder="YouTube URL 또는 영상 ID를 입력하세요"
            className="w-full py-4 pl-12 pr-4 rounded-xl text-sm outline-none transition-all"
            style={{
              background: 'var(--bg-card)',
              border: `1px solid ${error ? 'var(--negative)' : 'var(--border)'}`,
              color: 'var(--text-primary)',
              caretColor: 'var(--cyan)',
            }}
            onFocus={(e) => {
              if (!error) e.target.style.borderColor = 'var(--cyan)';
            }}
            onBlur={(e) => {
              if (!error) e.target.style.borderColor = 'var(--border)';
            }}
          />
        </div>

        {error && (
          <p className="text-xs px-1" style={{ color: 'var(--negative)' }}>{error}</p>
        )}

        <button
          type="submit"
          className="w-full py-3.5 rounded-xl font-semibold text-sm transition-all"
          style={{
            background: 'linear-gradient(135deg, var(--cyan), var(--cyan-dim))',
            color: '#0A0F1E',
            boxShadow: '0 0 24px rgba(6,182,212,0.3)',
          }}
        >
          댓글 분석 시작
        </button>
      </form>

      <div className="mt-4">
        <p className="text-xs mb-2 text-center" style={{ color: 'var(--text-muted)' }}>
          지원 URL 형식
        </p>
        <div className="flex flex-col gap-1">
          {examples.map((ex) => (
            <button
              key={ex}
              onClick={() => setUrl(ex)}
              className="text-xs text-left px-3 py-1.5 rounded-lg transition-all"
              style={{
                color: 'var(--text-muted)',
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid var(--border)',
                fontFamily: 'monospace',
              }}
            >
              {ex}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
