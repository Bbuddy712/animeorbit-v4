export function lazyImport<T extends React.ComponentType<any>>(factory: () => Promise<{ default: T }>) {
  return React.lazy(factory)
}

export const prefetchImage = (src: string) => {
  if (typeof window === 'undefined') return
  const img = new Image()
  img.src = src
}
