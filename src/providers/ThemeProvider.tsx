import { ReactNode, createContext, useContext } from 'react'

// Dark theme only for V3 - prepared for future theme switching
const ThemeContext = createContext({ theme: 'dark' as const })

export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <ThemeContext.Provider value={{ theme: 'dark' }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)
