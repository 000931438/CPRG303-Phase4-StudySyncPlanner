import { createContext } from 'react';

const ThemeContext = createContext({
  colors: {},
  setColors: () => {},
});

export default ThemeContext;
