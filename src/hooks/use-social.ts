import { useQuery, useMutation } from '@tanstack/react-query';
import { socialRepository } from '@/lib/social/social.repository';

export function useReviews(animeId: number) {
  return useQuery({
    queryKey: ['reviews', animeId],
    queryFn: () => socialRepository.getReviews(animeId),
  });
}

export function useCreateReview() {
  return useMutation({
    mutationFn: socialRepository.createReview,
  });
}

export function useCollections(userId: string) {
  return useQuery({
    queryKey: ['collections', userId],
    queryFn: () => socialRepository.getUserCollections(userId),
  });
}

export function useCreateCollection() {
  return useMutation({
    mutationFn: socialRepository.createCollection,
  });
}
