'use client';

import { VideoInfo } from '@/lib/types';

function formatNumber(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'M';
  if (n >= 1_000) return (n / 1_000).toFixed(1) + 'K';
  return n.toLocaleString();
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function VideoInfoCard({ video }: { video: VideoInfo }) {
  return (
    <div className="card p-5 flex gap-5 items-start">
      {video.thumbnailUrl && (
        <div className="flex-shrink-0">
          <img
            src={video.thumbnailUrl}
            alt={video.title}
            className="rounded-lg object-cover"
            style={{ width: 200, height: 112, border: '1px solid var(--border)' }}
          />
        </div>
      )}
      <div className="flex-1 min-w-0">
        <p className="text-xs font-medium mb-1" style={{ color: 'var(--cyan)' }}>
          {video.channelTitle}
        </p>
        <h2 className="text-lg font-semibold leading-tight mb-3 line-clamp-2"
          style={{ color: 'var(--text-primary)' }}>
          {video.title}
        </h2>
        <div className="flex flex-wrap gap-4">
          <Stat label="조회수" value={formatNumber(video.viewCount)} icon="👁" />
          <Stat label="좋아요" value={formatNumber(video.likeCount)} icon="👍" />
          <Stat label="댓글 수" value={formatNumber(video.commentCount)} icon="💬" />
          <Stat label="게시일" value={formatDate(video.publishedAt)} icon="📅" />
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value, icon }: { label: string; value: string; icon: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="text-sm">{icon}</span>
      <div>
        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{label}</p>
        <p className="mono text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>{value}</p>
      </div>
    </div>
  );
}
