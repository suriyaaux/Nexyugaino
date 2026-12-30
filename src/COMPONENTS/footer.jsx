import { ASSETS } from '../DATA/assets';
import { ChevronRightIcon } from './icons';
import './footer.css';

const EXPLORE_LINKS = [
  { label: 'Home', page: 'home' },
  { label: 'Our Journey', page: 'our-journey' },
  { label: 'Spotlights', page: 'events' },
  { label: 'Our Innovations', page: 'products' },
];

const QUICK_LINKS = [
  { label: 'Careers', page: 'careers' },
  { label: 'Contact Us', page: 'careers' },
  { label: 'Privacy Policy', href: '#privacy-policy' },
];

const GALLERY_IMAGES = [
  { src: '/images/footer_gallery_1.jpg', alt: 'Vyuga Ability Carnival moment' },
  { src: '/images/footer_gallery_2.jpg', alt: 'Students collaborating at Vyuga' },
  { src: '/images/footer_gallery_3.jpg', alt: 'Community innovation session' },
  { src: '/images/footer_gallery_4.jpg', alt: 'Inclusive workshop highlight' },
  { src: '/images/footer_gallery_5.jpg', alt: 'Learners exploring assistive tools' },
  { src: '/images/footer_gallery_6.jpg', alt: 'Team celebration at Nexyuga event' },
];

const SOCIAL_LINKS = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM8.34 17V10.67H6.22V17H8.34ZM7.28 9.8A1.23 1.23 0 1 0 7.28 7.34A1.23 1.23 0 0 0 7.28 9.8ZM17.78 17V13.52C17.78 11.66 16.79 10.79 15.46 10.79C14.39 10.79 13.91 11.38 13.64 11.79V10.93H11.53C11.56 11.53 11.53 17 11.53 17H13.64V13.6C13.64 13.41 13.65 13.22 13.71 13.09C13.87 12.71 14.22 12.31 14.82 12.31C15.59 12.31 15.9 12.9 15.9 13.76V17H17.78Z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37Z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    name: 'WhatsApp',
    href: 'https://wa.me/917094094815',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
      </svg>
    ),
  },
];

export default function Footer({ onNavigate }) {
  const handlePageClick = (e, page) => {
    if (page && onNavigate) {
      e.preventDefault();
      onNavigate(page);
    }
  };

  return (
    <footer className="footer" id="footer-cta">
      <div className="footer__container">
        <a
          href="#home"
          className="footer__brand"
          aria-label="Nexyuga Home"
          onClick={(e) => handlePageClick(e, 'home')}
        >
          <span className="footer__logo-wrap">
            <img
              src={ASSETS.brand.nexyugaLogo}
              alt="Nexyuga"
              className="footer__logo-img"
            />
            <img
              src={ASSETS.brand.nexyugaLogo}
              alt=""
              aria-hidden="true"
              className="footer__logo-emblem"
            />
          </span>
        </a>

        <div className="footer__inner">
          <div className="footer__top">
            <div className="footer__lead">
              <h2 className="footer__heading">
                See how accessible learning looks like
              </h2>
              <p className="footer__sub">
                Creating secure, scalable, and inclusive assistive infrastructure
                for the future of universal
                <br className="footer__sub-break" /> education.
              </p>
            </div>

            <a
              href="#careers"
              className="footer__cta"
              onClick={(e) => handlePageClick(e, 'careers')}
            >
              <span className="footer__cta-icon" aria-hidden="true">
                <ChevronRightIcon size={14} color="#111111" />
              </span>
              <span>Join With Us</span>
            </a>
          </div>

          <div className="footer__divider-dark" />

          <div className="footer__grid">
            {/* Column 1: Contact details & social links */}
            <div className="footer__col footer__col--contact">
              <ul className="footer__contact-list">
                <li className="footer__contact-item">
                  <span className="footer__contact-icon" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </span>
                  <span>KSR, Kalvi Nagar, Tiruchengode</span>
                </li>
                <li className="footer__contact-item">
                  <span className="footer__contact-icon" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </span>
                  <a href="tel:+917094094815" className="footer__link">
                    +91 70940 94815
                  </a>
                </li>
                <li className="footer__contact-item">
                  <span className="footer__contact-icon" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </span>
                  <a href="mailto:info@nexyuga.in" className="footer__link">
                    info@nexyuga.in
                  </a>
                </li>
              </ul>

              <div className="footer__socials" aria-label="Nexyuga social media">
                {SOCIAL_LINKS.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="footer__social-btn"
                    target="_blank"
                    rel="noreferrer"
                    aria-label={item.name}
                  >
                    {item.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Column 2: Explore */}
            <div className="footer__col">
              <h3 className="footer__col-title">Explore</h3>
              <ul className="footer__list">
                {EXPLORE_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={`#${item.page}`}
                      className="footer__link"
                      onClick={(e) => handlePageClick(e, item.page)}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Links */}
            <div className="footer__col">
              <h3 className="footer__col-title">Links</h3>
              <ul className="footer__list">
                {QUICK_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.page ? `#${item.page}` : item.href}
                      className="footer__link"
                      onClick={(e) => handlePageClick(e, item.page)}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Gallery */}
            <div className="footer__col footer__col--gallery">
              <h3 className="footer__col-title">Gallery</h3>
              <div className="footer__gallery-grid">
                {GALLERY_IMAGES.map((img) => (
                  <a
                    key={img.src}
                    href="#events"
                    className="footer__gallery-item"
                    aria-label={`View gallery: ${img.alt}`}
                    onClick={(e) => handlePageClick(e, 'events')}
                  >
                    <img src={img.src} alt={img.alt} width="80" height="80" loading="eager" decoding="async" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="footer__divider-light" />

          <div className="footer__bottom">
            <p className="footer__legal">
              © Copyright 2026 by{' '}
              <span className="footer__legal-brand">Nexyuga Innovations</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
