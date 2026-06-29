import { FolderOpen } from 'lucide-react'

interface EmptyStateProps {
  title?: string
  description?: string
  action?: React.ReactNode
}

export function EmptyState({
  title = 'Nothing here yet',
  description = 'Content will appear here once available.',
  action,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-white/10 bg-white/5 py-16 text-center">
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/5">
        <FolderOpen className="h-8 w-8 text-[#64748b]" />
      </div>
      <h3 className="text-xl font-semibold text-white">{title}</h3>
      <p className="mt-2 max-w-xs text-[#94a3b8]">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}
