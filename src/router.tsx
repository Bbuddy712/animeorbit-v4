import { createRouter } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'

export const router = createRouter({
  routeTree,
  defaultPreload: 'intent',
  defaultPreloadStaleTime: 0,
  scrollRestoration: true,
  defaultStructuralSharing: true,
  defaultErrorComponent: ({ error }) => (
    <div className="flex min-h-screen items-center justify-center bg-[#071120] text-[#f8fafc]">
      <div className="max-w-md text-center">
        <h1 className="text-3xl font-bold text-red-400">Error</h1>
        <p className="mt-2 text-[#94a3b8]">{error.message}</p>
      </div>
    </div>
  ),
  defaultNotFoundComponent: () => (
    <div className="flex min-h-screen items-center justify-center bg-[#071120] text-[#f8fafc]">
      <div className="text-center">
        <div className="text-6xl font-bold text-[#7c3aed]">404</div>
        <h1 className="mt-4 text-2xl font-semibold">Page Not Found</h1>
      </div>
    </div>
  ),
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
