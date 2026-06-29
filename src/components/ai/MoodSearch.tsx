import { useState } from 'react';
import { useMoodSearch } from '@/hooks/use-ai';

export function MoodSearch() {
  const [query, setQuery] = useState('');
  const { data: results, isLoading } = useMoodSearch(query);

  return (
    <div className="glass rounded-3xl p-8">
      <h3 className="text-2xl font-semibold mb-4">What should I watch?</h3>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="I want something dark and psychological..."
        className="w-full rounded-2xl bg-black/40 border border-white/10 px-6 py-4 text-lg placeholder:text-[#94a3b8] focus:outline-none focus:border-[#7c3aed]"
      />
      {isLoading && <div className="mt-4 text-[#94a3b8]">Thinking...</div>}
      {results && results.length > 0 && (
        <div className="mt-6 space-y-4">
          {results.map((r: any, i: number) => <div key={i}>{r.anime?.title} — {r.reason}</div>)}
        </div>
      )}
    </div>
  );
}
