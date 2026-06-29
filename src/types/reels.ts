export interface Reel {
  id: string;
  animeId: number;
  animeTitle: string;
  episode?: number;
  sceneTitle?: string;
  videoUrl: string;
  thumbnail: string;
  duration: number;
  genres: string[];
  likes: number;
  views: number;
  commentsCount: number;
  creator?: { username: string; avatar?: string };
  description?: string;
  hasSpoilers: boolean;
  recommendationReason?: string;
  createdAt: string;
}

export interface ReelInteraction {
  reelId: string;
  liked?: boolean;
  bookmarked?: boolean;
  watched?: boolean;
}
