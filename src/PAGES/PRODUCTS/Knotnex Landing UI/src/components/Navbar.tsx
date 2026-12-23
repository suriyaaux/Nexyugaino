import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { ModalIntent, NAV_LINKS } from '../data/content';
import { KnotNexLogo } from './KnotNexLogo';
import './Navbar.css';

interface NavbarProps {
  onOpenModal: (intent: Exclude<ModalIntent, null>) => void;
}

export function Navbar({ onOpenModal }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    const handleOutsideClick = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleOutsideClick);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, []);

  const handleLogoClick = () => {
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className={`site-header${isScrolled ? ' site-header--scrolled' : ''}`}>
      <div className="container">
        <div className="site-header__inner">
          <a
            href="#top"
            className="site-header__brand"
            aria-label="KnotNex — Return to top"
            onClick={handleLogoClick}
          >
            <KnotNexLogo />
          </a>

          <nav className="site-nav" aria-label="Primary navigation">
            {NAV_LINKS.map((item) =>
              item.children ? (
                <div key={item.label} className="site-nav__item" ref={dropdownRef}>
                  <button
                    type="button"
                    className="site-nav__link"
                    aria-expanded={dropdownOpen}
                    aria-haspopup="true"
                    onClick={() => setDropdownOpen((prev) => !prev)}
                  >
                    <span>{item.label}</span>
                    <ChevronDown size={14} aria-hidden="true" />
                  </button>
                  {dropdownOpen ? (
                    <div className="site-nav__dropdown" role="menu">
                      {item.children.map((child) => (
                        <a
                          key={child.label}
                          href={child.href}
                          role="menuitem"
                          className="site-nav__dropdown-link"
                          onClick={() => setDropdownOpen(false)}
                        >
                          <span className="site-nav__dropdown-title">{child.label}</span>
                          <span className="site-nav__dropdown-desc">{child.description}</span>
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>
              ) : (
                <a key={item.label} href={item.href} className="site-nav__link">
                  {item.label}
                </a>
              )
            )}
          </nav>

          <div className="site-header__actions">
            <button
              type="button"
              className="site-header__login-btn"
              onClick={() => onOpenModal('login')}
            >
              Log In
            </button>
            <button
              type="button"
              className="btn btn--primary btn--sm"
              onClick={() => onOpenModal('join')}
            >
              Join KnotNex
            </button>
          </div>

          <button
            type="button"
            className="site-header__menu-btn"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>

        {mobileOpen ? (
          <div id="mobile-navigation-drawer" className="mobile-drawer">
            <nav className="mobile-drawer__links" aria-label="Mobile navigation">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="mobile-drawer__link"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mobile-drawer__actions">
              <button
                type="button"
                className="btn btn--secondary btn--sm"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenModal('login');
                }}
              >
                Log In
              </button>
              <button
                type="button"
                className="btn btn--primary btn--sm"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenModal('join');
                }}
              >
                Join KnotNex
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
