'use client';

import { useEffect, useState } from 'react';

const STEPS = [
  '영상 정보 수집 중...',
  '댓글 데이터 로딩 중...',
  'AI 감성 분석 중...',
  '주요 토픽 추출 중...',
  '인사이트 생성 중...',
  '대시보드 준비 중...',
];

export default function LoadingScreen() {
  const [step, setStep] = useState(0);
  const [dots, setDots] = useState('');

  useEffect(() => {
    const stepTimer = setInterval(() => {
      setStep((prev) => (prev < STEPS.length - 1 ? prev + 1 : prev));
    }, 3000);
    const dotTimer = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? '' : prev + '.'));
    }, 400);
    return () => {
      clearInterval(stepTimer);
      clearInterval(dotTimer);
    };
  }, []);

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center z-50"
      style={{ background: 'var(--bg-base)' }}>

      {/* Sonar rings */}
      <div className="relative flex items-center justify-center mb-12">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="absolute rounded-full border"
            style={{
              width: 80 + i * 60,
              height: 80 + i * 60,
              borderColor: `rgba(6,182,212,${0.4 - i * 0.12})`,
              animation: `pulse-ring 2.4s ease-out ${i * 0.6}s infinite`,
            }}
          />
        ))}
        <div className="relative w-20 h-20 rounded-full flex items-center justify-center"
          style={{ background: 'rgba(6,182,212,0.1)', border: '2px solid var(--cyan)' }}>
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
            <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.96A29 29 0 0023 12a29 29 0 00-.46-5.58z"
              fill="#EF4444" />
            <polygon points="9.75,15.02 15.5,12 9.75,8.98 9.75,15.02" fill="white" />
          </svg>
        </div>
      </div>

      {/* Scan line */}
      <div className="relative w-80 h-1 rounded-full overflow-hidden mb-8"
        style={{ background: 'var(--border)' }}>
        <div
          className="h-full rounded-full"
          style={{
            background: 'linear-gradient(90deg, transparent, var(--cyan), transparent)',
            width: `${((step + 1) / STEPS.length) * 100}%`,
            transition: 'width 2.8s ease',
            boxShadow: '0 0 12px var(--cyan)',
          }}
        />
      </div>

      <p className="text-lg font-medium mb-2" style={{ color: 'var(--cyan)' }}>
        {STEPS[step]}{dots}
      </p>
      <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
        YouTube 댓글을 AI로 분석하고 있습니다
      </p>

      {/* Step indicators */}
      <div className="flex gap-2 mt-8">
        {STEPS.map((_, i) => (
          <div
            key={i}
            className="w-2 h-2 rounded-full transition-all duration-300"
            style={{
              background: i <= step ? 'var(--cyan)' : 'var(--border-bright)',
              boxShadow: i === step ? '0 0 8px var(--cyan)' : 'none',
              transform: i === step ? 'scale(1.4)' : 'scale(1)',
            }}
          />
        ))}
      </div>
    </div>
  );
}
