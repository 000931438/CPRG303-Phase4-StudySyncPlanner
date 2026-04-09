import AsyncStorage from '@react-native-async-storage/async-storage';

const SETTINGS_KEY = 'APP_SETTINGS';

export async function saveSettings(settings) {
  await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

export async function loadSettings() {
  const data = await AsyncStorage.getItem(SETTINGS_KEY);
  return data ? JSON.parse(data) : { notifications: true, darkMode: false };
}
