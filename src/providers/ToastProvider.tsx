import { Toaster } from 'sonner'
import { ReactNode } from 'react'

// Centralized toast system (sonner) - ready for future use
export function ToastProvider({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <Toaster
        position="top-center"
        richColors
        closeButton
        className="dark"
        toastOptions={{
          classNames: {
            toast: 'glass border-white/10',
          },
        }}
      />
    </>
  )
}
