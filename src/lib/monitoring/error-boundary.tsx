import { Component, ReactNode } from 'react';

export class MonitoringErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(error: Error) {
    console.error('Production Error Captured:', error);
    // Future: send to monitoring service
  }
  render() {
    if (this.state.hasError) return <div className="p-8 text-center">Something went wrong. Please refresh.</div>;
    return this.props.children;
  }
}
