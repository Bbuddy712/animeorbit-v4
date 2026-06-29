export function UserStats({ stats }: { stats: any }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {Object.entries(stats || {}).map(([key, value]) => (
        <div key={key} className="glass rounded-2xl p-5">
          <div className="text-3xl font-semibold text-white">{value}</div>
          <div className="text-sm text-[#94a3b8] mt-1 capitalize">{key.replace(/([A-Z])/g, ' $1')}</div>
        </div>
      ))}
    </div>
  );
}
