import { useQuery } from '@tanstack/react-query';
import { storage } from '@/utils/storage';

export function useUserProfile() {
  return useQuery({
    queryKey: ['user-profile'],
    queryFn: async () => {
      // Local-first with cloud ready
      const local = storage.get('user_profile', null);
      if (local) return local;
      return null; // Future: fetch from Supabase
    },
  });
}

export function useUserSettings() {
  return useQuery({
    queryKey: ['user-settings'],
    queryFn: () => storage.get('user_settings', {
      theme: 'dark',
      autoplay: true,
      aiPersonalization: true,
    }),
  });
}
