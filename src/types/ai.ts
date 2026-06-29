export interface AIRecommendation {
  anime: any; // Anime from domain
  reason: string;
  confidence: number; // 0-1
  moodMatch?: string[];
  explanation: string;
}

export interface StarterPack {
  id: string;
  title: string;
  description: string;
  cover?: string;
  animeList: any[];
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedHours: number;
  tags: string[];
}

export interface MoodQuery {
  query: string;
  genres?: string[];
  maxDuration?: number;
  minScore?: number;
}
