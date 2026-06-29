export interface Review {
  id: string;
  userId: string;
  animeId: number;
  rating: number; // 1-10
  title?: string;
  body: string;
  hasSpoilers: boolean;
  helpfulVotes: number;
  isPinned?: boolean;
  editedAt?: string;
  createdAt: string;
  user?: { username: string; avatarUrl?: string };
}

export interface Collection {
  id: string;
  userId: string;
  title: string;
  description?: string;
  cover?: string;
  visibility: 'public' | 'private';
  tags: string[];
  animeIds: number[];
  likes: number;
  bookmarks: number;
  createdAt: string;
  owner?: { username: string };
}

export interface CommunityActivity {
  type: 'review' | 'collection' | 'rating';
  user: { username: string };
  content: any;
  timestamp: string;
}
