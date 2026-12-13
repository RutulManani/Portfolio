import { useEffect, useState } from 'react';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './Nav.css';

export default function Nav({ theme, onToggleTheme }) {
  // True once the page has scrolled past ~12px — drives the blur bar
  const [scrolled, setScrolled] = useState(false);
  // Phone menu (under 640px the links move into it)
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the menu on navigation, lock page scroll while it's open, Esc closes it
  useEffect(() => { setMenuOpen(false); }, [location.pathname]);
  useEffect(() => {
    if (!menuOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const goWork = () => {
    setMenuOpen(false);
    if (!isHome) {
      navigate('/', { state: { scrollToProjects: true } });
      return;
    }
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
  };

  const goHome = () => {
    setMenuOpen(false);
    if (isHome) window.scrollTo({ top: 0, behavior: 'smooth' });
    else navigate('/');
  };

  return (
    <header className={`nav-header${scrolled ? ' scrolled' : ''}${menuOpen ? ' menu-open' : ''}`}>
      <button onClick={goHome} className="nav-logo" aria-label="Rutul Manani, go to home">
        <span className="nav-logo-word">
          Rutul Manani
          <span className="nav-logo-dot" aria-hidden="true">.</span>
        </span>
      </button>

      <nav className="nav-links nav-links--always" aria-label="Main">
        <button onClick={goWork} className="nav-link">Work</button>
        <Link
          to="/about"
          className="nav-link"
          aria-current={location.pathname === '/about' ? 'page' : undefined}
        >
          About
        </Link>
        <Link
          to="/rationale"
          className="nav-link"
          aria-current={location.pathname.startsWith('/rationale') ? 'page' : undefined}
        >
          Rationale
        </Link>
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </nav>

      <div className="nav-phone">
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        <button
          type="button"
          className="nav-menu-btn"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="nav-sheet"
          onClick={() => setMenuOpen((o) => !o)}
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {menuOpen && (
        <nav id="nav-sheet" className="nav-sheet" aria-label="Main">
          <button type="button" onClick={goWork} className="nav-sheet-link" style={{ animationDelay: '0.02s' }}>
            Work
          </button>
          <Link
            to="/about"
            className="nav-sheet-link"
            style={{ animationDelay: '0.06s' }}
            aria-current={location.pathname === '/about' ? 'page' : undefined}
          >
            About
          </Link>
          <Link
            to="/rationale"
            className="nav-sheet-link"
            style={{ animationDelay: '0.1s' }}
            aria-current={location.pathname.startsWith('/rationale') ? 'page' : undefined}
          >
            Rationale
          </Link>
        </nav>
      )}
    </header>
  );
}

function ThemeToggle({ theme, onToggle }) {
  return (
    <button
      onClick={onToggle}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      className="nav-theme-toggle"
    >
      <Sun
        size={16}
        className="nav-theme-icon"
        style={{
          opacity: theme === 'dark' ? 0 : 1,
          transform: theme === 'dark' ? 'rotate(-90deg) scale(0.5)' : 'rotate(0) scale(1)',
          color: 'var(--accent)',
        }}
      />
      <Moon
        size={16}
        className="nav-theme-icon"
        style={{
          opacity: theme === 'dark' ? 1 : 0,
          transform: theme === 'dark' ? 'rotate(0) scale(1)' : 'rotate(90deg) scale(0.5)',
          color: 'var(--accent)',
        }}
      />
    </button>
  );
}
