import { useRouter } from '@tanstack/react-router'

export function usePrefetch() {
  const router = useRouter()
  return (path: string) => {
    router.preloadRoute({ to: path as any })
  }
}
