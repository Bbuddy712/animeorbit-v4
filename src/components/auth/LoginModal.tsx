import { useState } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/Button';

export function LoginModal({ onClose }: { onClose: () => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { signIn } = useAuth();

  const handleLogin = async () => {
    await signIn(email, password);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70">
      <div className="glass w-full max-w-md rounded-3xl p-8">
        <h2 className="text-3xl font-semibold mb-6">Welcome back</h2>
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" className="w-full mb-4 rounded-xl bg-black/40 px-5 py-3" />
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" className="w-full mb-6 rounded-xl bg-black/40 px-5 py-3" />
        <Button onClick={handleLogin} className="w-full">Sign In</Button>
        <button onClick={onClose} className="mt-4 w-full text-sm text-[#94a3b8]">Cancel</button>
      </div>
    </div>
  );
}
