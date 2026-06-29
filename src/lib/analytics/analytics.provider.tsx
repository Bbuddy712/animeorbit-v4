export function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  // Privacy-aware analytics architecture ready
  return <>{children}</>;
}

export const trackEvent = (name: string, props?: Record<string, any>) => {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', name, props);
  }
};
