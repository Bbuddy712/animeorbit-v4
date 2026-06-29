import { RouterProvider } from '@tanstack/react-router'
import { router } from './router'

// Root app wrapper for TanStack Start
export default function App() {
  return <RouterProvider router={router} />
}
