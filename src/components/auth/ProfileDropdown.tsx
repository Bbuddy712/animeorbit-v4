import { useAuth } from '@/hooks/use-auth';
import { UserAvatar } from './UserAvatar';

export function ProfileDropdown() {
  const { user, signOut } = useAuth();
  if (!user) return null;
  return (
    <div className="relative group">
      <UserAvatar user={user} />
      <div className="absolute right-0 mt-2 hidden w-56 rounded-2xl border border-white/10 bg-[#0d1526] p-2 group-hover:block">
        <div className="px-4 py-2 text-sm">{user.email}</div>
        <a href="/profile" className="block rounded-xl px-4 py-2 text-sm hover:bg-white/5">Profile</a>
        <a href="/settings" className="block rounded-xl px-4 py-2 text-sm hover:bg-white/5">Settings</a>
        <button onClick={signOut} className="mt-2 w-full rounded-xl px-4 py-2 text-left text-sm text-red-400 hover:bg-white/5">Sign Out</button>
      </div>
    </div>
  );
}
