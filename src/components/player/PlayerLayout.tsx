import { ReactNode } from 'react';

export function PlayerLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <div className="border-b border-white/10 bg-black/80 backdrop-blur">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="font-semibold">AnimeOrbit</span>
            <span className="text-xs px-2 py-0.5 rounded bg-white/10">BETA</span>
          </div>
          <div>Settings</div>
        </div>
      </div>
      {children}
    </div>
  );
}
