export function UserAvatar({ user }: { user: any }) {
  return (
    <div className="h-9 w-9 overflow-hidden rounded-full border border-white/20 bg-[#7c3aed]/20">
      {user?.avatar_url ? <img src={user.avatar_url} alt="" /> : <div className="flex h-full items-center justify-center text-sm font-bold">{user?.email?.[0]?.toUpperCase()}</div>}
    </div>
  );
}
