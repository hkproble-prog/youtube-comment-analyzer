export interface VideoInfo {
  id: string;
  title: string;
  channelTitle: string;
  publishedAt: string;
  thumbnailUrl: string;
  viewCount: number;
  likeCount: number;
  commentCount: number;
}

export interface Comment {
  id: string;
  text: string;
  authorName: string;
  likeCount: number;
  publishedAt: string;
  sentiment?: 'positive' | 'negative' | 'neutral';
  sentimentScore?: number;
  intent?: 'praise' | 'question' | 'criticism' | 'suggestion' | 'experience';
}

export interface Topic {
  name: string;
  count: number;
  sentiment: 'positive' | 'negative' | 'neutral';
}

export interface Keyword {
  word: string;
  count: number;
  sentiment: 'positive' | 'negative' | 'neutral';
}

export interface SentimentPoint {
  index: number;
  score: number;
  label: 'positive' | 'negative' | 'neutral';
}

export interface Metrics {
  totalComments: number;
  positiveRate: number;
  negativeRate: number;
  neutralRate: number;
  overallScore: number;
  avgLikes: number;
  questionRate: number;
  engagementIndex: number;
  requestRate: number;
}

export interface AnalysisResult {
  videoInfo: VideoInfo;
  comments: Comment[];
  overallScore: number;
  topics: Topic[];
  keywords: Keyword[];
  insights: string[];
  improvements: string[];
  contentIdeas: string[];
  summary: string;
  metrics: Metrics;
  sentimentTrend: SentimentPoint[];
}
