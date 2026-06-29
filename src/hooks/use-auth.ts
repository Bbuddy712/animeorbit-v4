import { useState, useEffect } from 'react';
import { authRepository } from '@/lib/auth/auth.repository';

export function useAuth() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    authRepository.getCurrentUser().then((u) => {
      setUser(u);
      setLoading(false);
    });
    // Listen for auth changes (Supabase ready)
  }, []);

  const signIn = (email: string, password: string) => authRepository.signInWithEmail(email, password);
  const signUp = (email: string, password: string) => authRepository.signUpWithEmail(email, password);
  const signOut = () => authRepository.signOut();

  return { user, loading, signIn, signUp, signOut };
}
