import { useEffect, useState } from 'react';
import { ASSETS } from '../DATA/assets';
import { BrailleIcon, CloseIcon, CpuChipIcon, MenuIcon } from './icons';
import './navbar.css';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', target: 'home' },
  { id: 'our-journey', label: 'Our Journey', target: 'our-journey' },
  {
    id: 'products',
    label: 'Products',
    target: 'products',
    children: [
      {
        id: 'products',
        label: 'Vithara',
        sub: 'Tactile & Audio Learning',
        Icon: BrailleIcon,
      },
      {
        id: 'product-2',
        label: 'KnotKnex',
        sub: 'Upcoming Innovation',
        Icon: CpuChipIcon,
      },
    ],
  },
  { id: 'events', label: 'Events', target: 'events' },
  { id: 'careers', label: 'Careers', target: 'careers' },
];

const HERO_NAV_CONFIG = {
  home: { selector: '.home-hero', fallbackY: 700 },
  events: { selector: '.events-hero', fallbackY: 560 },
  'our-journey': { selector: '.journey-hero', fallbackY: 640 },
  careers: { selector: '.careers-hero', fallbackY: 640 },
};

export default function Navbar({ activePage, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const heroNav = HERO_NAV_CONFIG[activePage];

  useEffect(() => {
    if (!heroNav) {
      setScrolled(false);
      return;
    }

    const onScroll = () => {
      const hero = document.querySelector(heroNav.selector);
      const next = hero
        ? hero.getBoundingClientRect().bottom <= 96
        : window.scrollY > heroNav.fallbackY;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [activePage, heroNav]);

  const isHeroTop = Boolean(heroNav) && !scrolled;
  const isLightHero = isHeroTop && activePage === 'events';
  const isDarkHero = isHeroTop && !isLightHero;

  const ctaLabel =
    activePage === 'events' || activePage === 'careers'
      ? 'Partner With Us'
      : 'Join with us';

  const handleSelect = (target, event) => {
    event?.currentTarget?.blur?.();
    onNavigate(target);
    setMenuOpen(false);
  };

  return (
    <header className="navbar-wrap">
      <nav
        className={`navbar ${activePage === 'careers' ? 'navbar--dark' : ''} ${
          isHeroTop ? 'navbar--home-top' : ''
        } ${isLightHero ? 'navbar--events-top' : ''}`}
        aria-label="Main navigation"
      >
        <a
          href={`#${activePage}`}
          className="navbar__logo"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('our-journey');
          }}
        >
          {!logoError ? (
            <span className="navbar__logo-img-wrap">
              <img
                src={ASSETS.brand.nexyugaLogo}
                alt="Nexyuga"
                className="navbar__logo-img"
                onError={() => setLogoError(true)}
              />
              {isDarkHero && (
                <img
                  src={ASSETS.brand.nexyugaLogo}
                  alt=""
                  aria-hidden="true"
                  className="navbar__logo-emblem"
                />
              )}
            </span>
          ) : (
            <>
              <span className="navbar__logo-mark" aria-hidden="true">
                N
              </span>
              <span>NEXYUGA</span>
            </>
          )}
        </a>

        <div className="navbar__pill">
          {NAV_ITEMS.map((item) => {
            const isProductActive =
              item.id === 'products' &&
              (activePage === 'products' || activePage === 'product-2');
            const isActive = item.id === activePage || isProductActive;

            if (item.children) {
              return (
                <div className="navbar__dropdown-wrap" key={item.id}>
                  <button
                    type="button"
                    className={`navbar__link navbar__link--has-sub ${isActive ? 'navbar__link--active' : ''
                      }`}
                    onClick={(e) => handleSelect(item.target, e)}
                  >
                    <span>{item.label}</span>
                    <span className="navbar__caret" aria-hidden="true">
                      ▾
                    </span>
                  </button>

                  <div className="navbar__dropdown" role="menu">
                    {item.children.map((sub) => {
                      const SubIcon = sub.Icon;
                      return (
                        <button
                          key={sub.id}
                          type="button"
                          role="menuitem"
                          className={`navbar__dropdown-item ${activePage === sub.id ? 'navbar__dropdown-item--active' : ''
                            }`}
                          onClick={(e) => handleSelect(sub.id, e)}
                        >
                          {SubIcon && (
                            <span className="navbar__dropdown-icon" aria-hidden="true">
                              <SubIcon
                                size={18}
                                color={activePage === sub.id ? 'var(--color-brand-active)' : 'var(--color-brand-primary)'}
                              />
                            </span>
                          )}
                          <span className="navbar__dropdown-text">
                            <span className="navbar__dropdown-title">{sub.label}</span>
                            <span className="navbar__dropdown-sub">{sub.sub}</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            }

            return (
              <button
                key={item.id}
                type="button"
                className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                onClick={() => handleSelect(item.target)}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <a
          href="#careers"
          className={`navbar__cta navbar__cta--desktop ${activePage === 'events' ? 'navbar__cta--glass' : ''
            }`}
          onClick={(e) => {
            e.preventDefault();
            handleSelect('careers', e);
          }}
        >
          {ctaLabel}
        </a>

        <button
          type="button"
          className="navbar__toggle"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </nav>

      {menuOpen && (
        <div className="navbar__mobile">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.id === activePage ||
              (item.id === 'products' && activePage === 'product-2');
            return (
              <div key={item.id} className="navbar__mobile-group">
                <button
                  type="button"
                  className={`navbar__mobile-link ${isActive ? 'navbar__mobile-link--active' : ''
                    }`}
                  onClick={() => handleSelect(item.target)}
                >
                  {item.label}
                </button>
                {item.children && (
                  <div className="navbar__mobile-sub">
                    {item.children.map((sub) => {
                      const SubIcon = sub.Icon;
                      return (
                        <button
                          key={sub.id}
                          type="button"
                          className={`navbar__mobile-sublink ${activePage === sub.id ? 'navbar__mobile-link--active' : ''
                            }`}
                          onClick={(e) => handleSelect(sub.id, e)}
                        >
                          {SubIcon && (
                            <SubIcon
                              size={16}
                              color={activePage === sub.id ? 'var(--color-brand-active)' : 'var(--color-brand-primary)'}
                            />
                          )}
                          <span>{sub.label}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
          <a
            href="#careers"
            className="navbar__cta"
            onClick={(e) => {
              e.preventDefault();
              handleSelect('careers', e);
            }}
          >
            {ctaLabel}
          </a>
        </div>
      )}
    </header>
  );
}
