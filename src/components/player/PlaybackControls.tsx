export function PlaybackControls() {
  return (
    <div className="flex items-center gap-4 text-sm text-[#94a3b8]">
      <button className="hover:text-white">⏮ Prev</button>
      <button className="hover:text-white">▶ Play</button>
      <button className="hover:text-white">⏭ Next</button>
      <div className="flex-1 h-1 bg-white/20 rounded mx-4" />
      <span>00:00 / 24:00</span>
    </div>
  );
}
