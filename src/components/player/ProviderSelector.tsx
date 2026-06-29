export function ProviderSelector() {
  return (
    <div className="glass rounded-2xl p-6">
      <h4 className="font-medium mb-4">Streaming Provider</h4>
      <div className="space-y-2 text-sm">
        {['Crunchyroll (Auto)', 'HiAnime', 'Netflix'].map((p, i) => (
          <div key={i} className="flex items-center justify-between rounded-lg border border-white/10 px-4 py-3 hover:bg-white/5 cursor-pointer">
            <span>{p}</span>
            {i === 0 && <span className="text-xs text-emerald-400">Recommended</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
