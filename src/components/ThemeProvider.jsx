import { useState } from 'react';
import { ThemeContext } from '../contexts/ThemeContext';

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  function toggleTheme() {
    setTheme(t => t === 'light' ? 'dark' : 'light');
  }
  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
}
export default ThemeProvider;
