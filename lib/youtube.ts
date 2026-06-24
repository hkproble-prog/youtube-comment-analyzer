import { VideoInfo, Comment } from './types';

const BASE_URL = 'https://www.googleapis.com/youtube/v3';

export function extractVideoId(input: string): string | null {
  const patterns = [
    /(?:youtube\.com\/watch\?v=)([^&\n?#]+)/,
    /(?:youtu\.be\/)([^&\n?#]+)/,
    /(?:youtube\.com\/embed\/)([^&\n?#]+)/,
    /(?:youtube\.com\/shorts\/)([^&\n?#]+)/,
    /^([a-zA-Z0-9_-]{11})$/,
  ];
  for (const pattern of patterns) {
    const match = input.trim().match(pattern);
    if (match) return match[1];
  }
  return null;
}

export async function fetchVideoInfo(videoId: string, apiKey: string): Promise<VideoInfo> {
  const url = `${BASE_URL}/videos?part=snippet,statistics&id=${videoId}&key=${apiKey}`;
  const res = await fetch(url);
  const data = await res.json();

  if (data.error) throw new Error(data.error.message);
  if (!data.items?.length) throw new Error('영상을 찾을 수 없습니다.');

  const item = data.items[0];
  const thumbnails = item.snippet.thumbnails;

  return {
    id: videoId,
    title: item.snippet.title,
    channelTitle: item.snippet.channelTitle,
    publishedAt: item.snippet.publishedAt,
    thumbnailUrl:
      thumbnails.maxres?.url ||
      thumbnails.standard?.url ||
      thumbnails.high?.url ||
      thumbnails.medium?.url ||
      '',
    viewCount: parseInt(item.statistics.viewCount || '0'),
    likeCount: parseInt(item.statistics.likeCount || '0'),
    commentCount: parseInt(item.statistics.commentCount || '0'),
  };
}

export async function fetchComments(
  videoId: string,
  apiKey: string,
  maxComments = 300
): Promise<Comment[]> {
  const comments: Comment[] = [];
  let pageToken: string | undefined;

  while (comments.length < maxComments) {
    const params = new URLSearchParams({
      part: 'snippet',
      videoId,
      maxResults: '100',
      order: 'relevance',
      key: apiKey,
      ...(pageToken ? { pageToken } : {}),
    });

    const res = await fetch(`${BASE_URL}/commentThreads?${params}`);
    const data = await res.json();

    if (data.error) throw new Error(data.error.message);
    if (!data.items?.length) break;

    for (const item of data.items) {
      const s = item.snippet.topLevelComment.snippet;
      comments.push({
        id: item.id,
        text: s.textDisplay.replace(/<[^>]+>/g, ''),
        authorName: s.authorDisplayName,
        likeCount: s.likeCount ?? 0,
        publishedAt: s.publishedAt,
      });
    }

    if (!data.nextPageToken || comments.length >= maxComments) break;
    pageToken = data.nextPageToken;
  }

  return comments.slice(0, maxComments);
}
