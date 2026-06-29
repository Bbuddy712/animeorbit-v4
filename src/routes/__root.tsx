import {
  createRootRoute,
  Outlet,
  HeadContent,
  Scripts,
} from '@tanstack/react-router'
import { Navbar } from '@/components/navigation/Navbar'
import { Footer } from '@/components/navigation/Footer'
import { MobileNav } from '@/components/navigation/MobileNav'
import { QueryProvider } from '@/providers/QueryProvider'
import { ThemeProvider } from '@/providers/ThemeProvider'
import { ToastProvider } from '@/providers/ToastProvider'
import { ModalProvider } from '@/providers/ModalProvider'
import { ErrorBoundary } from '@/components/ErrorBoundary'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { title: 'AnimeOrbit V3' },
      { name: 'description', content: 'Premium anime discovery platform' },
    ],
  }),
  component: RootLayout,
})

function RootLayout() {
  return (
    <html lang="en" className="dark">
      <head>
        <HeadContent />
      </head>
      <body className="min-h-screen bg-[#070B14] text-[#f8fafc] antialiased">
        <ErrorBoundary>
          <ThemeProvider>
            <QueryProvider>
              <ModalProvider>
                <ToastProvider>
                  <Navbar />
                  <main className="min-h-screen pt-20">
                    <Outlet />
                  </main>
                  <Footer />
                  <MobileNav />
                </ToastProvider>
              </ModalProvider>
            </QueryProvider>
          </ThemeProvider>
        </ErrorBoundary>
        <Scripts />
      </body>
    </html>
  )
}
