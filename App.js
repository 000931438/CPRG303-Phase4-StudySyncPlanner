import { NavigationContainer } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import ThemeContext from './ThemeContext';
import colors from './constants/colors';
import useSettings from './hooks/useSettings';
import TabNavigator from './navigation/TabNavigator';

export default function App() {
  const { settings } = useSettings();
  const [themeColors, setThemeColors] = useState(colors.light);

  useEffect(() => {
    setThemeColors(settings.darkMode ? colors.dark : colors.light);
  }, [settings.darkMode]);

  return (
    <ThemeContext.Provider value={{ colors: themeColors, setColors: setThemeColors }}>
      <NavigationContainer>
        <TabNavigator />
      </NavigationContainer>
    </ThemeContext.Provider>
  );
}
