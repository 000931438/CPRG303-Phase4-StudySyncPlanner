import { useEffect, useState } from 'react';
import { loadSettings, saveSettings } from '../storage/settingsStorage';

export default function useSettings() {
  const [settings, setSettings] = useState({
    notifications: true,
    darkMode: false
  });

  // Load settings on app start
  useEffect(() => {
    async function fetch() {
      const stored = await loadSettings();
      setSettings(stored);
    }
    fetch();
  }, []);

  // Update a single setting
  const updateSetting = async (key, value) => {
    const updated = { ...settings, [key]: value };
    setSettings(updated);
    await saveSettings(updated);
  };

  return { settings, updateSetting };
}
