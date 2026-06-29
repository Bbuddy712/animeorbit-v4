import { ReactNode, createContext, useContext, useState } from 'react'

interface ModalContextType {
  open: (content: ReactNode) => void
  close: () => void
  isOpen: boolean
  content: ReactNode | null
}

const ModalContext = createContext<ModalContextType | null>(null)

export function ModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const [content, setContent] = useState<ReactNode | null>(null)

  const open = (newContent: ReactNode) => {
    setContent(newContent)
    setIsOpen(true)
  }

  const close = () => {
    setIsOpen(false)
    setTimeout(() => setContent(null), 200)
  }

  return (
    <ModalContext.Provider value={{ open, close, isOpen, content }}>
      {children}
      {/* Modal portal placeholder - implementation in future phases */}
      {isOpen && content && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60" onClick={close}>
          <div className="glass rounded-2xl p-6" onClick={e => e.stopPropagation()}>
            {content}
          </div>
        </div>
      )}
    </ModalContext.Provider>
  )
}

export const useModal = () => {
  const ctx = useContext(ModalContext)
  if (!ctx) throw new Error('useModal must be used within ModalProvider')
  return ctx
}
