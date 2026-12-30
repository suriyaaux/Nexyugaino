import { useEffect, useRef, useState } from 'react';
import {
  gsap,
  prefersReducedMotion,
  ScrollTrigger,
} from '../../COMPONENTS/gsap_helpers';
import ProductContactForm from '../../COMPONENTS/product_contact_form';
import SmartImage from '../../COMPONENTS/smart_image';
import { ASSETS } from '../../DATA/assets';
import {
  ABOUT_CONTENT,
  COMMUNITY_CONTENT,
  FAQ_CONTENT,
  HERO_CONTENT,
  OPPORTUNITIES_CONTENT,
  ORGANISATIONS_CONTENT,
  WHAT_YOU_CAN_DO_CONTENT,
} from './Knotnex Landing UI/src/data/content';
import './product_two_page.css';

const SECTIONS = [
  { id: 'kk-hero', label: 'Overview' },
  { id: 'kk-features', label: 'Features' },
  { id: 'kk-ecosystem', label: 'Ecosystem' },
  { id: 'kk-partners', label: 'Partners' },
  { id: 'kk-devices', label: 'Experience' },
  { id: 'kk-how', label: 'How It Works' },
  { id: 'kk-compare', label: 'Compare' },
  { id: 'kk-trust', label: 'Trust & FAQ' },
  { id: 'product-contact', label: 'Contact' },
];

const FEATURE_BULLETS = {
  connect: [
    'Meet peers, mentors, and inclusive communities',
    'Follow inspiring creators, educators, and allies',
    'Build trusted networks around shared goals',
  ],
  share: [
    'Publish stories, skills, and creative portfolios',
    'Highlight everyday achievements with dignity',
    'Reach supportive families, NGOs, and employers',
  ],
  discover: [
    'Find accessible events and local gatherings',
    'Explore verified NGOs and special school initiatives',
    'Surface curated schemes and helpful resources',
  ],
  participate: [
    'Register for inclusive workshops and showcases',
    'Apply directly to roles shared by inclusive employers',
    'Access clear guidance before visiting official portals',
  ],
};

const ECOSYSTEM_TILES = [
  { id: 'feed', label: 'Community Feed', icon: 'feed' },
  { id: 'profiles', label: 'Talent Profiles', icon: 'star' },
  { id: 'events', label: 'Inclusive Events', icon: 'calendar' },
  { id: 'careers', label: 'Career Roles', icon: 'briefcase' },
  { id: 'schemes', label: 'Govt. Schemes', icon: 'landmark' },
  { id: 'families', label: 'Family Circles', icon: 'heart' },
  { id: 'ngos', label: 'NGO Presence', icon: 'shield' },
  { id: 'csr', label: 'CSR Partners', icon: 'globe' },
];

const LEFT_NODES = [
  { label: 'Learners & Youth', sub: 'Explore skills' },
  { label: 'Creators & Talent', sub: 'Showcase craft' },
  { label: 'Families & Allies', sub: 'Find support' },
  { label: 'Job Seekers', sub: 'Discover roles' },
];

const RIGHT_NODES = [
  { label: 'NGOs & Trusts', sub: 'Share programs' },
  { label: 'Special Schools', sub: 'Host events' },
  { label: 'Inclusive Employers', sub: 'Post open roles' },
  { label: 'Official Portals', sub: 'Scheme guidance' },
];

const COMPARISON_ROWS = [
  {
    feature: 'Designed for Accessibility',
    social: 'General feeds, cluttered UI',
    boards: 'Basic forms, limited clarity',
    knotknex: 'Built ground-up for clarity & dignity',
  },
  {
    feature: 'Talent & Story Showcase',
    social: 'Buried in noisy timelines',
    boards: 'Resume-only format',
    knotknex: 'Dedicated profiles for real voices',
  },
  {
    feature: 'Inclusive Events Hub',
    social: 'Scattered across chat groups',
    boards: 'Not supported',
    knotknex: 'Clear venue notes & simple RSVP',
  },
  {
    feature: 'Verified Career Roles',
    social: 'Unvetted, inconsistent listings',
    boards: 'Rarely tagged for inclusion',
    knotknex: 'Shared by committed inclusive partners',
  },
  {
    feature: 'Government Scheme Guidance',
    social: 'Hard to verify or outdated',
    boards: 'Not available',
    knotknex: 'Plain-language eligibility & direct links',
  },
  {
    feature: 'NGO & Partner Ecosystem',
    social: 'Disconnected pages & groups',
    boards: 'Transactional postings only',
    knotknex: 'One unified hub for lasting impact',
  },
];

function Icon({ name, size = 18 }) {
  const props = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.85',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  };

  switch (name) {
    case 'connect':
    case 'feed':
      return (
        <svg {...props}>
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case 'share':
    case 'star':
      return (
        <svg {...props}>
          <path d="M12 2l2.5 5.4L20 9.6l-5.5 2.4L12 17.5 9.5 12 4 9.6l5.5-2.2L12 2Z" />
        </svg>
      );
    case 'discover':
    case 'globe':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
        </svg>
      );
    case 'participate':
    case 'calendar':
      return (
        <svg {...props}>
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      );
    case 'briefcase':
      return (
        <svg {...props}>
          <rect x="2" y="7" width="20" height="14" rx="2" />
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </svg>
      );
    case 'landmark':
      return (
        <svg {...props}>
          <path d="M3 21h18M5 21V11M9 21V11M15 21V11M19 21V11M2 11l10-7 10 7" />
        </svg>
      );
    case 'heart':
      return (
        <svg {...props}>
          <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10Z" />
        </svg>
      );
    case 'shield':
      return (
        <svg {...props}>
          <path d="M12 3l8 4v5c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V7l8-4Z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    case 'lock':
      return (
        <svg {...props}>
          <rect x="4" y="11" width="16" height="10" rx="2" />
          <path d="M8 11V7a4 4 0 0 1 8 0v4" />
        </svg>
      );
    case 'check':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M8.5 12.2l2.3 2.3 4.8-5" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 8v8M8 12h8" />
        </svg>
      );
  }
}

function StepEmblem({ index }) {
  if (index === 0) {
    return (
      <svg viewBox="0 0 120 100" className="kk-step-emblem" aria-hidden="true">
        <defs>
          <linearGradient id="kkEmb1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#321883" />
          </linearGradient>
        </defs>
        <g transform="translate(60 50)">
          <rect x="-12" y="-36" width="24" height="72" rx="12" fill="url(#kkEmb1)" />
          <rect x="-12" y="-36" width="24" height="72" rx="12" fill="url(#kkEmb1)" opacity="0.82" transform="rotate(60)" />
          <rect x="-12" y="-36" width="24" height="72" rx="12" fill="#c4b5fd" opacity="0.72" transform="rotate(120)" />
          <circle r="11" fill="#ffffff" />
          <circle r="5" fill="#6336eb" />
        </g>
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg viewBox="0 0 120 100" className="kk-step-emblem" aria-hidden="true">
        <defs>
          <linearGradient id="kkEmb2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6336eb" />
            <stop offset="100%" stopColor="#1b0e47" />
          </linearGradient>
        </defs>
        <g transform="translate(60 50)">
          <polygon points="0,-36 31,-18 31,18 0,36 -31,18 -31,-18" fill="url(#kkEmb2)" opacity="0.92" />
          <polygon points="0,-22 19,-11 19,11 0,22 -19,11 -19,-11" fill="#ede9fe" />
          <circle r="8" fill="#6336eb" />
        </g>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 100" className="kk-step-emblem" aria-hidden="true">
      <defs>
        <linearGradient id="kkEmb3" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#a78bfa" />
          <stop offset="100%" stopColor="#4b21c6" />
        </linearGradient>
      </defs>
      <g transform="translate(60 50)">
        <circle cx="-16" cy="-14" r="14" fill="url(#kkEmb3)" />
        <circle cx="18" cy="-12" r="12" fill="#321883" opacity="0.88" />
        <circle cx="0" cy="18" r="16" fill="#6336eb" />
        <path d="M-16,-14 L18,-12 L0,18 Z" stroke="#ffffff" strokeWidth="2.5" fill="none" />
        <circle cx="0" cy="18" r="5" fill="#ffffff" />
      </g>
    </svg>
  );
}

function CtaPill({ label, variant = 'primary', onClick }) {
  return (
    <button
      type="button"
      className={`kk-btn kk-btn--${variant}`}
      onClick={onClick}
    >
      <span>{label}</span>
      {variant !== 'ghost' && (
        <span className="kk-btn__chip" aria-hidden="true">
          →
        </span>
      )}
    </button>
  );
}

export default function ProductTwoPage() {
  const pageRef = useRef(null);
  const [scrollPct, setScrollPct] = useState(0);
  const [activeSec, setActiveSec] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollable = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setScrollPct(Math.max(0, Math.min(100, (window.scrollY / scrollable) * 100)));

      const probe = window.scrollY + window.innerHeight * 0.35;
      let nextActive = 0;
      SECTIONS.forEach((sec, idx) => {
        const el = document.getElementById(sec.id);
        if (el && probe >= el.offsetTop) nextActive = idx;
      });
      setActiveSec(nextActive);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    let refreshTimer;
    const ctx = gsap.context(() => {
      // Hero coordinated entrance
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      heroTl
        .fromTo(
          '.kk-hero__badge',
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65 }
        )
        .fromTo(
          '.kk-hero__title',
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          0.1
        )
        .fromTo(
          '.kk-hero__desc, .kk-hero__actions',
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.1 },
          0.26
        )
        .fromTo(
          '.kk-hero__stage',
          { y: 34, opacity: 0, scale: 0.96 },
          { y: 0, opacity: 1, scale: 1, duration: 0.95 },
          0.38
        )
        .fromTo(
          '.kk-hero__float-card',
          { y: 18, opacity: 0, scale: 0.92 },
          { y: 0, opacity: 1, scale: 1, duration: 0.75, stagger: 0.12 },
          0.56
        );

      const revealGroups = [
        { trigger: '#kk-features', targets: '.kk-feat-card' },
        { trigger: '#kk-ecosystem', targets: '.kk-eco-tile' },
        { trigger: '#kk-partners', targets: '.kk-partner-tile' },
        { trigger: '#kk-devices', targets: '.kk-devices__stage' },
        { trigger: '#kk-how', targets: '.kk-step-card' },
        { trigger: '#kk-how', targets: '.kk-flow-card' },
        { trigger: '#kk-compare', targets: '.kk-compare-card' },
        { trigger: '#kk-trust', targets: '.kk-trust-card' },
      ];

      revealGroups.forEach(({ trigger, targets }) => {
        gsap.fromTo(
          targets,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger,
              start: 'top 82%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });

      refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 250);
    }, pageRef);

    return () => {
      window.clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, []);

  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <div className="kk-page" ref={pageRef}>
      {/* Top Scroll Progress Hairline */}
      <div
        className="kk-progress"
        style={{ width: `${scrollPct}%` }}
        aria-hidden="true"
      />

      {/* Quick-Jump Rail (desktop) */}
      <nav className="kk-rail" aria-label="KnotKnex sections">
        {SECTIONS.map((sec, idx) => (
          <button
            key={sec.id}
            type="button"
            title={sec.label}
            aria-label={`Jump to ${sec.label}`}
            aria-current={idx === activeSec ? 'true' : undefined}
            className={`kk-rail__dot ${
              idx === activeSec ? 'kk-rail__dot--active' : ''
            }`}
            onClick={() => scrollToId(sec.id)}
          />
        ))}
      </nav>

      {/* =================================================================
          1. AIRY GRADIENT HERO + FLOATING DASHBOARD PREVIEW
         ================================================================= */}
      <section className="kk-hero" id="kk-hero">
        <div className="kk-hero__glow" aria-hidden="true" />
        <div className="container kk-hero__inner">
          <div className="kk-hero__badge">
            <img
              src="/knotnex/images/knotnex-logo.png"
              alt="KnotKnex"
              className="kk-hero__badge-logo"
            />
            <span>{HERO_CONTENT.eyebrow}</span>
          </div>

          <h1 className="kk-hero__title">
            {HERO_CONTENT.headlinePrefix}{' '}
            <span className="kk-text-accent">{HERO_CONTENT.headlineAccent}</span>
          </h1>

          <p className="kk-hero__desc">{HERO_CONTENT.description}</p>

          <div className="kk-hero__actions">
            <CtaPill
              label={HERO_CONTENT.primaryCta}
              variant="primary"
              onClick={() => scrollToId('product-contact')}
            />
            <CtaPill
              label={HERO_CONTENT.secondaryCta}
              variant="ghost"
              onClick={() => scrollToId('kk-how')}
            />
          </div>

          {/* Crisp Coded Laptop / Dashboard Mockup + Floating UI Preview Cards */}
          <div className="kk-hero__stage">
            <div className="kk-hero__float-card kk-hero__float-card--left">
              <span className="kk-mini-icon">
                <Icon name="star" size={14} />
              </span>
              <div>
                <strong>Talent Spotlight</strong>
                <span>1,840+ shared stories</span>
              </div>
            </div>

            <div className="kk-laptop">
              <div className="kk-laptop__bar" aria-hidden="true">
                <span />
                <span />
                <span />
                <div className="kk-laptop__url">app.knotknex.in/hub</div>
              </div>
              <div className="kk-laptop__body">
                <aside className="kk-laptop__side">
                  <div className="kk-side-brand">
                    <img
                      src="/knotnex/images/knotnex-logo-white.png"
                      alt="KnotKnex"
                    />
                  </div>
                  <ul>
                    <li className="is-active">Community Feed</li>
                    <li>Talent Profiles</li>
                    <li>Inclusive Events</li>
                    <li>Career Roles</li>
                    <li>Govt. Schemes</li>
                  </ul>
                </aside>
                <div className="kk-laptop__main">
                  <div className="kk-dash-top">
                    <div>
                      <h4>Welcome back, Community</h4>
                      <p>Live updates from NGOs, schools, and inclusive partners</p>
                    </div>
                    <span className="kk-status-pill">Live Ecosystem</span>
                  </div>
                  <div className="kk-dash-metrics">
                    <div>
                      <small>Active Voices</small>
                      <strong>10,240+</strong>
                    </div>
                    <div>
                      <small>Verified Roles</small>
                      <strong>840</strong>
                    </div>
                    <div>
                      <small>Partner Orgs</small>
                      <strong>140+</strong>
                    </div>
                  </div>
                  <div className="kk-dash-list">
                    <div className="kk-dash-row">
                      <span className="kk-dash-dot" />
                      <div>
                        <strong>Vyuga Ability Carnival 2026</strong>
                        <small>Inclusive Workshop · Open Registration</small>
                      </div>
                      <span className="kk-dash-tag">Event</span>
                    </div>
                    <div className="kk-dash-row">
                      <span className="kk-dash-dot kk-dash-dot--soft" />
                      <div>
                        <strong>Accessibility QA Associate</strong>
                        <small>Remote · Inclusive Employer Verified</small>
                      </div>
                      <span className="kk-dash-tag">Career</span>
                    </div>
                    <div className="kk-dash-row">
                      <span className="kk-dash-dot" />
                      <div>
                        <strong>Assistive Aid Scholarship Guide</strong>
                        <small>Plain-language eligibility & portal link</small>
                      </div>
                      <span className="kk-dash-tag">Scheme</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="kk-hero__float-card kk-hero__float-card--right">
              <span className="kk-mini-icon kk-mini-icon--dark">
                <Icon name="check" size={14} />
              </span>
              <div>
                <strong>Verified Opportunities</strong>
                <span>Events · Careers · Schemes</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          2. 2×2 FEATURE GRID
         ================================================================= */}
      <section className="kk-section kk-section--white" id="kk-features">
        <div className="container">
          <div className="kk-head">
            <span className="kk-pill">{WHAT_YOU_CAN_DO_CONTENT.eyebrow}</span>
            <h2 className="kk-h2">
              {WHAT_YOU_CAN_DO_CONTENT.headlineLead}{' '}
              <span>{WHAT_YOU_CAN_DO_CONTENT.headlineAccent}</span>
            </h2>
            <p className="kk-body">{WHAT_YOU_CAN_DO_CONTENT.description}</p>
          </div>

          <div className="kk-feat-grid">
            {WHAT_YOU_CAN_DO_CONTENT.features.map((feat) => (
              <article key={feat.id} className="kk-feat-card">
                <div className="kk-feat-card__top">
                  <span className="kk-feat-card__icon">
                    <Icon name={feat.id} size={20} />
                  </span>
                  <h3>{feat.title}</h3>
                </div>
                <p className="kk-feat-card__summary">{feat.summary}</p>
                <ul className="kk-feat-card__list">
                  {(FEATURE_BULLETS[feat.id] || []).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          3. FULL-WIDTH VIOLET GRADIENT 4×2 ECOSYSTEM BENTO
         ================================================================= */}
      <section className="kk-eco-band" id="kk-ecosystem">
        <div className="container">
          <div className="kk-head kk-head--light">
            <span className="kk-pill kk-pill--light">{ABOUT_CONTENT.eyebrow}</span>
            <h2 className="kk-h2 kk-h2--light">
              {ABOUT_CONTENT.headlineLead}{' '}
              {ABOUT_CONTENT.headlineAccent}
            </h2>
            <p className="kk-body kk-body--light">{ABOUT_CONTENT.description}</p>
          </div>

          <div className="kk-eco-grid">
            {ECOSYSTEM_TILES.map((tile) => (
              <div key={tile.id} className="kk-eco-tile">
                <span className="kk-eco-tile__icon">
                  <Icon name={tile.icon} size={18} />
                </span>
                <span className="kk-eco-tile__label">{tile.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          4. REAL ECOSYSTEM / SUPPORTERS LOGO WALL
         ================================================================= */}
      <section className="kk-section kk-section--soft" id="kk-partners">
        <div className="container">
          <div className="kk-head">
            <span className="kk-pill">Our Ecosystem</span>
            <h2 className="kk-h2">Backed Across the Inclusive Network</h2>
            <p className="kk-body">
              Collaborating with institutions, trusts, and mentors committed to
              accessible opportunities and everyday independence.
            </p>
          </div>

          <div className="kk-partner-grid">
            {ASSETS.home.supporters.slice(0, 10).map((src, idx) => (
              <div key={src} className="kk-partner-tile">
                <img
                  src={src}
                  alt={`Nexyuga & KnotKnex ecosystem partner ${idx + 1}`}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          5. DUAL-DEVICE SHOWCASE (DESKTOP PORTAL + MOBILE APP)
         ================================================================= */}
      <section className="kk-section kk-section--white" id="kk-devices">
        <div className="container">
          <div className="kk-head">
            <span className="kk-pill">Web &amp; Mobile</span>
            <h2 className="kk-h2">Real-Time Community Access, Any Device</h2>
            <p className="kk-body">
              Whether you are browsing from a phone, tablet, or organisation
              desktop, KnotKnex keeps stories, events, and opportunities in sync.
            </p>
          </div>

          <div className="kk-devices__stage">
            <div className="kk-monitor">
              <div className="kk-monitor__bezel">
                <div className="kk-monitor__screen">
                  <div className="kk-mon-sidebar">
                    <img
                      src="/knotnex/images/knotnex-logo-white.png"
                      alt="KnotKnex"
                    />
                    <span>Dashboard</span>
                    <span className="is-active">Opportunities</span>
                    <span>Community</span>
                    <span>Partners</span>
                  </div>
                  <div className="kk-mon-content">
                    <div className="kk-mon-header">
                      <strong>Opportunities Hub</strong>
                      <span className="kk-status-pill">3 Categories</span>
                    </div>
                    <div className="kk-mon-cards">
                      {OPPORTUNITIES_CONTENT.rows.map((row) => (
                        <div key={row.id} className="kk-mon-card">
                          <span className="kk-mon-tag">{row.tag}</span>
                          <h4>{row.title}</h4>
                          <p>{row.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="kk-monitor__stand" aria-hidden="true" />
              <div className="kk-monitor__base" aria-hidden="true" />
            </div>

            <div className="kk-phone-overlay" aria-label="KnotKnex mobile app">
              <span className="kk-phone-overlay__island" aria-hidden="true" />
              <div className="kk-phone-overlay__screen">
                <SmartImage
                  src="/images/home_wwd_knotknex_app.jpg"
                  alt="KnotKnex mobile app onboarding screen"
                  fallbackLabel="KnotKnex App"
                  className="kk-phone-overlay__img"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          6. HOW KNOTKNEX WORKS (3 STEPS + INTERACTIVE HUB DIAGRAM)
         ================================================================= */}
      <section className="kk-section kk-section--soft" id="kk-how">
        <div className="container">
          <div className="kk-head">
            <span className="kk-pill">{ORGANISATIONS_CONTENT.eyebrow}</span>
            <h2 className="kk-h2">How KnotKnex Works</h2>
            <p className="kk-body">{ORGANISATIONS_CONTENT.description}</p>
          </div>

          <div className="kk-steps-grid">
            {ORGANISATIONS_CONTENT.steps.map((step, idx) => (
              <article key={step.step} className="kk-step-card">
                <span className="kk-step-card__num">{step.step}</span>
                <h3>{step.title}</h3>
                <p>{step.detail}</p>
                <div className="kk-step-card__media">
                  <StepEmblem index={idx} />
                </div>
              </article>
            ))}
          </div>

          {/* Interactive Hub Flow Architecture Card */}
          <div className="kk-flow-card">
            <div className="kk-flow-col">
              {LEFT_NODES.map((n) => (
                <div key={n.label} className="kk-flow-node">
                  <strong>{n.label}</strong>
                  <span>{n.sub}</span>
                </div>
              ))}
            </div>

            <div className="kk-flow-hub" aria-hidden="true">
              <svg viewBox="0 0 260 220" className="kk-flow-lines">
                <path d="M0 28 C70 28, 70 110, 130 110" />
                <path d="M0 82 C70 82, 70 110, 130 110" />
                <path d="M0 138 C70 138, 70 110, 130 110" />
                <path d="M0 192 C70 192, 70 110, 130 110" />
                <path d="M260 28 C190 28, 190 110, 130 110" />
                <path d="M260 82 C190 82, 190 110, 130 110" />
                <path d="M260 138 C190 138, 190 110, 130 110" />
                <path d="M260 192 C190 192, 190 110, 130 110" />
              </svg>
              <div className="kk-flow-core">
                <img
                  src="/knotnex/images/knotnex-logo.png"
                  alt="KnotKnex Hub"
                />
                <span>KnotKnex Core</span>
              </div>
            </div>

            <div className="kk-flow-col">
              {RIGHT_NODES.map((n) => (
                <div key={n.label} className="kk-flow-node">
                  <strong>{n.label}</strong>
                  <span>{n.sub}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="kk-center-actions">
            <CtaPill
              label={ORGANISATIONS_CONTENT.ctaLabel}
              variant="primary"
              onClick={() => scrollToId('product-contact')}
            />
            <CtaPill
              label="Read Common Questions"
              variant="ghost"
              onClick={() => scrollToId('kk-trust')}
            />
          </div>
        </div>
      </section>

      {/* =================================================================
          7. COMPARISON TABLE (SCATTERED VS KNOTKNEX)
         ================================================================= */}
      <section className="kk-section kk-section--white" id="kk-compare">
        <div className="container">
          <div className="kk-head">
            <span className="kk-pill">Why KnotKnex</span>
            <h2 className="kk-h2">Scattered Channels vs Unified Ecosystem</h2>
            <p className="kk-body">
              Instead of chasing updates across disconnected chats and generic
              portals, KnotKnex brings everything together in one accessible place.
            </p>
          </div>

          <div className="kk-compare-card">
            <div className="kk-compare-scroll">
              <table className="kk-compare-table">
                <thead>
                  <tr>
                    <th>Capability</th>
                    <th>Social Groups</th>
                    <th>Standalone Job Boards</th>
                    <th className="is-highlight">KnotKnex</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.feature}>
                      <td className="kk-td-feature">{row.feature}</td>
                      <td>{row.social}</td>
                      <td>{row.boards}</td>
                      <td className="is-highlight">
                        <span className="kk-check-mark" aria-hidden="true">
                          ✓
                        </span>
                        <span>{row.knotknex}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="kk-center-actions">
            <CtaPill
              label="Join the Community"
              variant="primary"
              onClick={() => scrollToId('product-contact')}
            />
            <CtaPill
              label="Explore Features"
              variant="ghost"
              onClick={() => scrollToId('kk-features')}
            />
          </div>
        </div>
      </section>

      {/* =================================================================
          8. TRUST HIGHLIGHTS + COMPACT FAQ ACCORDION
         ================================================================= */}
      <section className="kk-section kk-section--soft" id="kk-trust">
        <div className="container">
          <div className="kk-head">
            <span className="kk-pill">{COMMUNITY_CONTENT.eyebrow}</span>
            <h2 className="kk-h2">Built for Safe, Inclusive Connection</h2>
            <p className="kk-body">{COMMUNITY_CONTENT.description}</p>
          </div>

          <div className="kk-trust-grid">
            <article className="kk-trust-card">
              <span className="kk-feat-card__icon">
                <Icon name="shield" size={20} />
              </span>
              <h3>Verified Partners &amp; Opportunities</h3>
              <p>
                Events, roles, and community programmes are shared by trusted
                NGOs, special schools, and inclusive employers so families and
                members can engage with confidence.
              </p>
            </article>
            <article className="kk-trust-card">
              <span className="kk-feat-card__icon">
                <Icon name="lock" size={20} />
              </span>
              <h3>Clear Guidance &amp; Privacy First</h3>
              <p>
                Plain-language eligibility details explain what is needed before
                linking directly to official third-party portals—keeping your
                experience respectful and transparent.
              </p>
            </article>
          </div>

          {/* FAQ Accordion */}
          <div className="kk-faq-wrap">
            <div className="kk-head kk-head--compact">
              <span className="kk-pill">{FAQ_CONTENT.eyebrow}</span>
              <h2 className="kk-h2">
                {FAQ_CONTENT.headlineLead} {FAQ_CONTENT.headlineAccent}
              </h2>
            </div>

            <div className="kk-faq-list">
              {FAQ_CONTENT.items.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.question}
                    className={`kk-faq-item ${
                      isOpen ? 'kk-faq-item--open' : ''
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      className="kk-faq-item__trigger"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    >
                      <span>{item.question}</span>
                      <span className="kk-faq-item__plus" aria-hidden="true">
                        +
                      </span>
                    </button>
                    {isOpen && (
                      <div className="kk-faq-item__answer">{item.answer}</div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          9. GRADIENT-FRAMED SHARED CONTACT FORM (#6336EB)
         ================================================================= */}
      <div className="kk-contact-band">
        <ProductContactForm defaultProduct="knotknex" />
      </div>
    </div>
  );
}
