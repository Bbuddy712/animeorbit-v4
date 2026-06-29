export function QualitySelector() {
  return (
    <div className="text-sm">
      <div className="mb-2 text-[#94a3b8]">Quality</div>
      <div className="flex gap-2">
        {['Auto', '1080p', '720p', '480p'].map((q, i) => (
          <button key={i} className={`rounded-full px-4 py-1.5 text-xs border ${i === 0 ? 'border-[#7c3aed] bg-[#7c3aed]/10' : 'border-white/20 hover:bg-white/5'}`}>{q}</button>
        ))}
      </div>
    </div>
  );
}
