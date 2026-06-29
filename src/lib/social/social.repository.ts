import type { Review, Collection } from '@/types/social';

export const socialRepository = {
  async getReviews(animeId: number): Promise<Review[]> {
    // Placeholder - ready for real backend
    return [];
  },
  async createReview(review: Partial<Review>): Promise<Review> {
    console.log('Creating review', review);
    return review as Review;
  },
  async getUserCollections(userId: string): Promise<Collection[]> {
    return [];
  },
  async createCollection(collection: Partial<Collection>): Promise<Collection> {
    console.log('Creating collection', collection);
    return collection as Collection;
  },
};
