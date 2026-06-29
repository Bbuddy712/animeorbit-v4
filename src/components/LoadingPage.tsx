import { Spinner } from '@/components/ui/Spinner'

export function LoadingPage() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="text-center">
        <Spinner size="lg" />
        <p className="mt-4 text-[#94a3b8]">Loading AnimeOrbit...</p>
      </div>
    </div>
  )
}
