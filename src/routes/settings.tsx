import { createFileRoute } from '@tanstack/react-router';
import { SettingsPanel } from '@/components/SettingsPanel';
export const Route = createFileRoute('/settings')({ component: SettingsPage });

function SettingsPage() {
  return (
    <div className="container py-12 max-w-3xl">
      <h1 className="text-4xl font-semibold mb-8">Settings</h1>
      <SettingsPanel />
    </div>
  );
}
