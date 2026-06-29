interface EpisodeListProps {
  animeId: number;
  currentEpisode: number;
}

export function EpisodeList({ animeId, currentEpisode }: EpisodeListProps) {
  return (
    <div className="glass rounded-2xl p-4">
      <h3 className="font-semibold mb-4 px-2">Episodes</h3>
      <div className="space-y-1 max-h-[60vh] overflow-auto">
        {[1,2,3,4,5].map((ep) => (
          <div key={ep} className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm transition ${ep === currentEpisode ? 'bg-[#7c3aed]/20 text-white' : 'hover:bg-white/5 text-[#94a3b8]'}`}>
            <span>Episode {ep}</span>
            {ep === currentEpisode && <span className="text-xs">Now Playing</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
