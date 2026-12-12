import { Outlet } from 'react-router-dom';
import { useContext } from 'react';
import { ThemeContext } from '../contexts/ThemeContext';
import Navigation from './Navigation';

function Layout() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div className={'app ' + theme}>
      <header className="header">
        <div className="header-title">
          <h1>Liverpool FC</h1>
          <p>You'll Never Walk Alone</p>
        </div>
        <label className="theme-switch">
          <span>{theme === 'light' ? 'Jasny' : 'Ciemny'}</span>
          <input type="checkbox" checked={theme === 'dark'} onChange={toggleTheme}
            aria-label="Włącz motyw ciemny" />
          <span className="switch-track" aria-hidden="true"><span className="switch-thumb" /></span>
        </label>
      </header>
      <Navigation />
      <main className="container"><Outlet /></main>
      <footer>Projekt szkolny React · Dane: API Ninjas</footer>
    </div>
  );
}
export default Layout;
