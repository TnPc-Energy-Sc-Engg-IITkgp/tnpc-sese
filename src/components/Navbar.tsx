import { Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NAV_LINKS } from '../data/seseData';
import { getRouteHref } from '../hooks/useHashRoute';
import type { PageRoute } from '../hooks/useHashRoute';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  activeRoute: PageRoute;
}

export function Navbar({ isDark, onToggleTheme, activeRoute }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(scrollY > 12);
      setProgress(docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [activeRoute]);

  return (
    <>
      <div
        aria-hidden="true"
        className="scroll-progress"
        style={{ width: `${progress}%` }}
      />

      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="container nav-inner">
          <a
            href={getRouteHref('home')}
            onClick={() => setMenuOpen(false)}
            aria-current={activeRoute === 'home' ? 'page' : undefined}
            className="brand-link"
          >
            TNPC SESE
          </a>

          <nav aria-label="Primary navigation" className="nav-desktop">
            {NAV_LINKS.map((link) => {
              const isActive =
                activeRoute === link.route ||
                (link.route === 'recruiters' && activeRoute === 'collaborations');
              return (
                <a
                  key={link.route}
                  href={getRouteHref(link.route)}
                  aria-current={activeRoute === link.route ? 'page' : undefined}
                  className={`nav-link${isActive ? ' is-active' : ''}`}
                >
                  {link.label}
                  <span aria-hidden="true" className="nav-underline" />
                </a>
              );
            })}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="icon-control-btn"
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <a
              href={getRouteHref('contact')}
              onClick={() => setMenuOpen(false)}
              aria-current={activeRoute === 'contact' ? 'page' : undefined}
              className="nav-cta btn-shine"
            >
              Contact Us
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="icon-control-btn menu-btn"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav aria-label="Mobile navigation" className="nav-mobile">
            <div className="nav-mobile-list">
              <a
                href={getRouteHref('home')}
                onClick={() => setMenuOpen(false)}
                aria-current={activeRoute === 'home' ? 'page' : undefined}
                className={`nav-mobile-link${activeRoute === 'home' ? ' is-active' : ''}`}
              >
                Home
              </a>
              {NAV_LINKS.map((link) => (
                <a
                  key={link.route}
                  href={getRouteHref(link.route)}
                  onClick={() => setMenuOpen(false)}
                  aria-current={activeRoute === link.route ? 'page' : undefined}
                  className={`nav-mobile-link${activeRoute === link.route ? ' is-active' : ''}`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href={getRouteHref('collaborations')}
                onClick={() => setMenuOpen(false)}
                aria-current={activeRoute === 'collaborations' ? 'page' : undefined}
                className={`nav-mobile-link${activeRoute === 'collaborations' ? ' is-active' : ''}`}
              >
                Collaborations
              </a>
              <a
                href={getRouteHref('contact')}
                onClick={() => setMenuOpen(false)}
                aria-current={activeRoute === 'contact' ? 'page' : undefined}
                className="nav-mobile-cta"
              >
                Contact Us
              </a>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
