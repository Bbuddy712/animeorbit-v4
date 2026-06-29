import { useQuery, useMutation } from '@tanstack/react-query';
import { reelsRepository } from '@/lib/reels/reels.repository';

export function useReels(page: number = 1) {
  return useQuery({
    queryKey: ['reels', page],
    queryFn: () => reelsRepository.getReels(page),
  });
}

export function useLikeReel() {
  return useMutation({
    mutationFn: reelsRepository.likeReel,
  });
}

export function useBookmarkReel() {
  return useMutation({
    mutationFn: reelsRepository.bookmarkReel,
  });
}
