import {
  Building2,
  HelpCircle,
  Home,
  Mail,
  MapPin,
  Menu,
  Moon,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { APP_CONFIG, ROUTES } from '@/constants';
import { useThemeStore } from '@/store';

const NAV_ITEMS = [
  { to: ROUTES.HOME, label: 'Overview', icon: Home },
  { to: ROUTES.EXPLORE, label: 'Live Spots', icon: MapPin },
  { to: ROUTES.FEATURES, label: 'Features', icon: Sparkles },
  { to: ROUTES.HOSTS, label: 'For Hosts', icon: Building2 },
  { to: ROUTES.FAQ, label: 'FAQs', icon: HelpCircle },
  { to: ROUTES.CONTACT, label: 'Contact', icon: Mail },
];

export function Navbar() {
  const { theme, toggleTheme } = useThemeStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  return (
    <>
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
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu">
              <Menu size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Sidebar (matches admin-web drawer pattern) */}
      {menuOpen ? (
        <div
          className="web-sidebar-backdrop"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      ) : null}

      <aside
        className={`web-sidebar${menuOpen ? ' open' : ''}`}
        aria-label="Mobile navigation menu">
        <div className="web-sidebar-brand">
          <Link
            to={ROUTES.HOME}
            className="brand-link"
            style={{ color: '#fff' }}
            onClick={() => setMenuOpen(false)}>
            <div className="brand-mark">P</div>
            <span>{APP_CONFIG.NAME}</span>
          </Link>
          <button
            type="button"
            className="web-sidebar-close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation menu">
            <X size={16} />
          </button>
        </div>

        <nav className="web-sidebar-nav">
          <div className="web-sidebar-label">Menu</div>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === ROUTES.HOME}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) => `web-sidebar-link${isActive ? ' active' : ''}`}>
                <Icon size={16} strokeWidth={1.9} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="web-sidebar-footer">
          <button
            type="button"
            className="web-sidebar-theme-btn"
            onClick={toggleTheme}>
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
          </button>
          <Link
            to={ROUTES.EXPLORE}
            onClick={() => setMenuOpen(false)}
            className="btn btn-primary btn-sm"
            style={{ width: '100%' }}>
            Explore Live Spots
          </Link>
        </div>
      </aside>
    </>
  );
}
