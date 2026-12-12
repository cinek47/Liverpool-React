import { NavLink } from 'react-router-dom';

function Navigation() {
  return (
    <nav className="navigation">
      <NavLink to="/" end>Główna</NavLink>
      <NavLink to="/sklad">Skład</NavLink>
      <NavLink to="/poprzednie">Poprzednie mecze</NavLink>
      <NavLink to="/nastepne">Następne mecze</NavLink>
    </nav>
  );
}
export default Navigation;
