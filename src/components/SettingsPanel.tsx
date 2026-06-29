import { useState } from 'react';
import { storage } from '@/utils/storage';

export function SettingsPanel() {
  const [settings, setSettings] = useState(() => storage.get('user_settings', { autoplay: true, aiPersonalization: true }));

  const update = (key: string, value: any) => {
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
    storage.set('user_settings', newSettings);
  };

  return (
    <div className="glass rounded-3xl p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>Autoplay next episode</div>
        <input type="checkbox" checked={settings.autoplay} onChange={e => update('autoplay', e.target.checked)} />
      </div>
      <div className="flex items-center justify-between">
        <div>AI Personalization</div>
        <input type="checkbox" checked={settings.aiPersonalization} onChange={e => update('aiPersonalization', e.target.checked)} />
      </div>
    </div>
  );
}
