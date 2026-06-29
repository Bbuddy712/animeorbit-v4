import type { AIRecommendation, StarterPack, MoodQuery } from '@/types/ai';

// Modular AI repository - ready for real Gemini integration
export const aiRepository = {
  async getRecommendations(moodQuery: MoodQuery): Promise<AIRecommendation[]> {
    // Placeholder - will call Gemini via server function in future
    console.log('AI Recommendation request:', moodQuery);
    return [];
  },

  async getStarterPacks(): Promise<StarterPack[]> {
    return [
      {
        id: 'beginner',
        title: 'Best Beginner Anime',
        description: 'Perfect starting point for new anime fans',
        animeList: [],
        difficulty: 'Beginner',
        estimatedHours: 24,
        tags: ['Beginner Friendly', 'Popular'],
      },
      {
        id: 'dark-fantasy',
        title: 'Dark Fantasy',
        description: 'Psychological and intense stories',
        animeList: [],
        difficulty: 'Intermediate',
        estimatedHours: 48,
        tags: ['Dark', 'Psychological'],
      },
    ];
  },

  async getMoodRecommendations(query: string): Promise<AIRecommendation[]> {
    console.log('Mood search:', query);
    return [];
  },
};
