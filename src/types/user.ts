export interface UserProfile {
  id: string;
  username: string;
  displayName?: string;
  avatarUrl?: string;
  bio?: string;
  favoriteGenres: string[];
  favoriteStudios: string[];
  joinedAt: string;
  level: number;
  stats: {
    completed: number;
    episodesWatched: number;
    hoursWatched: number;
    averageScore: number;
    currentStreak: number;
  };
}

export interface UserSettings {
  theme: 'dark' | 'system';
  autoplay: boolean;
  autoNext: boolean;
  nsfwFilter: boolean;
  subtitleLanguage: string;
  quality: string;
  aiPersonalization: boolean;
  privacy: {
    showProfile: boolean;
    showStats: boolean;
  };
}
