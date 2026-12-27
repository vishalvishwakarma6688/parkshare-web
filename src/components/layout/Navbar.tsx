import { Menu, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { APP_CONFIG, ROUTES } from '@/constants';
import { useThemeStore } from '@/store';

const NAV_ITEMS = [
  { to: ROUTES.HOME, label: 'Overview' },
  { to: ROUTES.EXPLORE, label: 'Live Spots' },
  { to: ROUTES.FEATURES, label: 'Features' },
  { to: ROUTES.HOSTS, label: 'For Hosts' },
  { to: ROUTES.FAQ, label: 'FAQs' },
  { to: ROUTES.CONTACT, label: 'Contact' },
];

export function Navbar() {
  const { theme, toggleTheme } = useThemeStore();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-nav">
      <div className="container nav-inner">
        <Link to={ROUTES.HOME} className="brand-link" onClick={() => setMenuOpen(false)}>
          <div className="brand-mark">P</div>
          <span>{APP_CONFIG.NAME}</span>
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === ROUTES.HOME}
              className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            aria-label="Toggle color theme">
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <Link to={ROUTES.EXPLORE} className="btn btn-primary btn-sm nav-cta-desktop">
            Explore Spots
          </Link>

          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu">
            {menuOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div className="mobile-drawer">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === ROUTES.HOME}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}>
              {item.label}
            </NavLink>
          ))}
          <Link
            to={ROUTES.EXPLORE}
            onClick={() => setMenuOpen(false)}
            className="btn btn-primary btn-sm"
            style={{ marginTop: 4 }}>
            Explore Live Spots
          </Link>
        </div>
      ) : null}
    </header>
  );
}
