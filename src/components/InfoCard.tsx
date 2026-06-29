interface InfoCardProps {
  label: string
  value: string | number
}

export function InfoCard({ label, value }: InfoCardProps) {
  return (
    <div className="glass rounded-2xl p-6">
      <div className="text-sm uppercase tracking-[1.5px] text-[#94a3b8] mb-2">{label}</div>
      <div className="text-xl font-semibold text-white break-words">{value}</div>
    </div>
  )
}
