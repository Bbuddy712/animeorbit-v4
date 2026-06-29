import { ReactNode } from 'react';

export function SEOProvider({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

export function MetaManager({ title, description, image, url }: any) {
  // Dynamic meta tags architecture ready for TanStack Router head
  return null;
}
