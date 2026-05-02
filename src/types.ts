export type Rank = 'Iron' | 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond' | 'Ascendant' | 'Immortal' | 'Radiant';

export type Role = 'Duelist' | 'Controller' | 'Sentinel' | 'Initiator';

export interface User {
  id: string;
  username: string;
  rank: Rank;
  mainRole: Role;
  avatarUrl?: string;
  email: string;
}

export interface Mistake {
  id: string;
  label: string;
  description: string;
  context: string;
  proComparison: string;
  resolved?: boolean;
  status: 'not-addressed' | 'practiced' | 'recurring';
}

export interface Improvement {
  id: string;
  label: string;
  description: string;
}

export interface AIReview {
  id: string;
  clipId: string;
  scenarioTitle: string;
  mistakes: Mistake[];
  improvements: Improvement[];
  proInsight: string;
  practiceDrill: string;
  timestamp: string;
}

export interface Clip {
  id: string;
  userId: string;
  username: string;
  userRank: Rank;
  title: string;
  description?: string;
  videoUrl: string;
  thumbnailUrl: string;
  agent: string;
  map: string;
  role: Role;
  mistakesCount: number;
  views: number;
  reactions: {
    clutch: number;
    misplay: number;
    clean: number;
  };
  createdAt: string;
  isPublic: boolean;
  aiReview?: AIReview;
}

export interface BlogPost {
  id: string;
  authorId: string;
  authorName: string;
  authorRank: Rank;
  authorAvatar?: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  tags: string[];
  readTime: string;
  likes: number;
  createdAt: string;
}
