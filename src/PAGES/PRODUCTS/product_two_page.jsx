import { useEffect, useRef, useState } from 'react';
import {
  gsap,
  prefersReducedMotion,
  ScrollTrigger,
} from '../../COMPONENTS/gsap_helpers';
import ProductContactForm from '../../COMPONENTS/product_contact_form';
import {
  FINAL_CTA_CONTENT,
  ORGANISATIONS_CONTENT,
} from './Knotnex Landing UI/src/data/content';
import './product_two_page.css';

const DISCOVER_CATEGORIES = [
  {
    id: 'connect',
    index: '01',
    title: 'Connect',
    desc: 'Peers, families, and allies in one place.',
    image: '/images/kk_card_connect.jpg',
    alt: 'Three friends smiling together over coffee in a creative café lounge',
    icon: 'users',
  },
  {
    id: 'share',
    index: '02',
    title: 'Share',
    desc: 'Showcase talents, stories, and craft.',
    image: '/images/kk_card_creator.jpg',
    alt: 'Digital creator sketching on a tablet with a modern prosthetic forearm',
    icon: 'sparkle',
  },
  {
    id: 'discover',
    index: '03',
    title: 'Discover',
    desc: 'Events, organisations, and schemes.',
    image: '/images/kk_hero_editorial.jpg',
    alt: 'Smiling community member beside purple architectural forms',
    icon: 'compass',
  },
  {
    id: 'participate',
    index: '04',
    title: 'Participate',
    desc: 'Step into workshops and real roles.',
    image: '/images/kk_card_events.jpg',
    alt: 'Inclusive community workshop attendees conversing warmly in an auditorium',
    icon: 'calendar',
  },
];

const OPPORTUNITY_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'communities', label: 'Communities' },
  { id: 'events', label: 'Events' },
  { id: 'organisations', label: 'Organisations' },
  { id: 'careers', label: 'Careers' },
  { id: 'initiatives', label: 'Initiatives' },
];

const OPPORTUNITY_CARDS = [
  {
    id: 'communities',
    tag: 'Communities',
    title: 'Inclusive Circles',
    desc: 'Meet people, families, and allies who get you.',
    image: '/images/kk_card_connect.jpg',
    alt: 'Friends laughing together in a sunlit community lounge',
    position: 'center 25%',
  },
  {
    id: 'events',
    tag: 'Events & Workshops',
    title: 'Accessible Events',
    desc: 'Workshops, showcases, and simple RSVP.',
    image: '/images/kk_card_events.jpg',
    alt: 'Diverse group engaged at an inclusive auditorium workshop',
    position: 'center 30%',
  },
  {
    id: 'organisations',
    tag: 'Organisations & NGOs',
    title: 'Trusted Partners',
    desc: 'NGOs, special schools, and community hubs.',
    image: '/images/kk_spotlight_portrait.jpg',
    alt: 'Confident young woman smiling outdoors against a soft lavender sky',
    position: 'center 22%',
  },
  {
    id: 'careers',
    tag: 'Careers',
    title: 'Inclusive Roles',
    desc: 'Opportunities shared by committed employers.',
    image: '/images/kk_card_careers.jpg',
    alt: 'Two colleagues collaborating happily over a laptop at a bright office desk',
    position: 'center 24%',
  },
  {
    id: 'initiatives',
    tag: 'Shared Initiatives',
    title: 'Schemes & Guides',
    desc: 'Plain-language eligibility and official links.',
    image: '/images/kk_card_creator.jpg',
    alt: 'Designer creating digital artwork on a tablet in a studio',
    position: 'center 20%',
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
    case 'users':
      return (
        <svg {...props}>
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case 'sparkle':
      return (
        <svg {...props}>
          <path d="M12 2l2.5 5.4L20 9.6l-5.5 2.4L12 17.5 9.5 12 4 9.6l5.5-2.2L12 2Z" />
        </svg>
      );
    case 'compass':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
        </svg>
      );
    case 'calendar':
      return (
        <svg {...props}>
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      );
    case 'building':
      return (
        <svg {...props}>
          <rect x="4" y="3" width="16" height="18" rx="2" />
          <path d="M9 8h1M14 8h1M9 12h1M14 12h1M9 16h6" />
        </svg>
      );
    case 'briefcase':
      return (
        <svg {...props}>
          <rect x="2" y="7" width="20" height="14" rx="2" />
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </svg>
      );
    case 'arrow-right':
      return (
        <svg {...props}>
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      );
    case 'arrow-left':
      return (
        <svg {...props}>
          <path d="M19 12H5M11 18l-6-6 6-6" />
        </svg>
      );
    case 'arrow-up-right':
      return (
        <svg {...props}>
          <path d="M7 17L17 7M9 7h8v8" />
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

export default function ProductTwoPage() {
  const pageRef = useRef(null);
  const railRef = useRef(null);
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleCards =
    activeFilter === 'all'
      ? OPPORTUNITY_CARDS
      : OPPORTUNITY_CARDS.filter((card) => card.id === activeFilter);

  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  const scrollRail = (direction) => {
    const el = railRef.current;
    if (!el) return;
    const distance = Math.min(360, el.clientWidth * 0.8);
    el.scrollBy({
      left: direction * distance,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  };

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    let refreshTimer;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // 1. Desktop Hero Entrance & Scroll Choreography
      mm.add('(min-width: 768px)', () => {
        const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        heroTl
          .fromTo(
            '.kx-hero__eyebrow',
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.55 }
          )
          .fromTo(
            '.kx-hero__line-inner',
            { yPercent: 108, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.82, stagger: 0.1 },
            0.08
          )
          .fromTo(
            '.kx-hero__desc, .kx-hero__actions',
            { y: 18, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.65, stagger: 0.1 },
            0.26
          )
          .fromTo(
            '.kx-hero__photo-card',
            { clipPath: 'inset(12% 0% 0% 0% round 28px)', opacity: 0, scale: 1.05 },
            {
              clipPath: 'inset(0% 0% 0% 0% round 28px)',
              opacity: 1,
              scale: 1,
              duration: 1.0,
              stagger: 0.14,
              ease: 'power2.out',
            },
            0.18
          )
          .fromTo(
            '.kx-hero__phone',
            { y: 40, opacity: 0, scale: 0.94 },
            { y: 0, opacity: 1, scale: 1, duration: 0.95 },
            0.34
          )
          .fromTo(
            '.kx-float-chip',
            { y: 14, opacity: 0, scale: 0.9 },
            { y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.1 },
            0.58
          );

        gsap.to('.kx-hero__phone', {
          y: -26,
          ease: 'none',
          scrollTrigger: {
            trigger: '#kk-hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1.1,
          },
        });

        gsap.to('.kx-hero__photo-card--main', {
          y: 22,
          ease: 'none',
          scrollTrigger: {
            trigger: '#kk-hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1.1,
          },
        });

        // Section headers
        gsap.utils.toArray('.kx-head').forEach((head) => {
          gsap.fromTo(
            head.children,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              stagger: 0.08,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: head,
                start: 'top 84%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        });

        // Editorial Gallery mask reveal
        gsap.fromTo(
          '.kx-story-tile',
          { clipPath: 'inset(8% 0% 0% 0% round 24px)', opacity: 0, y: 22 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 24px)',
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '#kk-community',
              start: 'top 78%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        // Discover category cards
        gsap.fromTo(
          '.kx-cat-card',
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.09,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '#kk-discover',
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        // App Showcase dual phone depth
        const appTl = gsap.timeline({
          scrollTrigger: {
            trigger: '#kk-app',
            start: 'top 76%',
            toggleActions: 'play none none reverse',
          },
          defaults: { ease: 'power3.out' },
        });
        appTl
          .fromTo(
            '.kx-app__copy > *',
            { x: -24, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.68, stagger: 0.09 }
          )
          .fromTo(
            '.kx-app__device--back',
            { x: 32, y: 24, opacity: 0, rotate: 8 },
            { x: 0, y: 0, opacity: 1, rotate: 6, duration: 0.9 },
            0.12
          )
          .fromTo(
            '.kx-app__device--front',
            { y: 40, opacity: 0, scale: 0.94 },
            { y: 0, opacity: 1, scale: 1, duration: 0.92 },
            0.2
          );

        gsap.to('.kx-app__device--front', {
          y: -24,
          ease: 'none',
          scrollTrigger: {
            trigger: '#kk-app',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
          },
        });

        // How it works 3 steps
        gsap.fromTo(
          '.kx-step',
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.14,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '#kk-how',
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        // Organisations band
        gsap.fromTo(
          '.kx-org-item',
          { x: 24, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '#kk-orgs',
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        // Final CTA photographic banner
        gsap.fromTo(
          '.kx-cta__card',
          { y: 28, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '#kk-cta',
              start: 'top 82%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });

      // 3. Mobile lightweight Hero entrance & section reveals
      mm.add('(max-width: 767px)', () => {
        const mobileHeroTl = gsap.timeline({ defaults: { ease: 'power2.out' } });
        mobileHeroTl
          .fromTo(
            '.kx-hero__eyebrow',
            { y: 10, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.45 }
          )
          .fromTo(
            '.kx-hero__line-inner',
            { yPercent: 100, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.6, stagger: 0.07 },
            0.06
          )
          .fromTo(
            '.kx-hero__desc, .kx-hero__actions',
            { y: 12, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5, stagger: 0.08 },
            0.2
          )
          .fromTo(
            '.kx-hero__photo-card',
            { opacity: 0, scale: 0.97 },
            { opacity: 1, scale: 1, duration: 0.65, stagger: 0.1 },
            0.16
          )
          .fromTo(
            '.kx-hero__phone',
            { y: 20, opacity: 0, scale: 0.96 },
            { y: 0, opacity: 1, scale: 1, duration: 0.68 },
            0.26
          )
          .fromTo(
            '.kx-float-chip',
            { opacity: 0, scale: 0.92 },
            { opacity: 1, scale: 1, duration: 0.45, stagger: 0.08 },
            0.42
          );

        [
          { trigger: '#kk-community', targets: '.kx-story-tile' },
          { trigger: '#kk-discover', targets: '.kx-cat-card' },
          { trigger: '#kk-app', targets: '.kx-app__visual' },
          { trigger: '#kk-how', targets: '.kx-step' },
          { trigger: '#kk-orgs', targets: '.kx-org-item' },
          { trigger: '#kk-cta', targets: '.kx-cta__card' },
        ].forEach(({ trigger, targets }) => {
          gsap.fromTo(
            targets,
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              stagger: 0.08,
              ease: 'power2.out',
              scrollTrigger: {
                trigger,
                start: 'top 86%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        });
      });

      refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 250);
    }, pageRef);

    return () => {
      window.clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, []);

  return (
    <div className="kx-page" ref={pageRef}>
      {/* =================================================================
          1. ASYMMETRIC SOCIAL DISCOVERY HERO
         ================================================================= */}
      <section className="kx-hero" id="kk-hero" aria-labelledby="kx-hero-title">
        <div className="kx-hero__aura" aria-hidden="true" />
        <div className="container kx-hero__grid">
          <div className="kx-hero__copy">
            <span className="kx-hero__eyebrow">
              <span className="kx-hero__logo-chip" aria-hidden="true">
                <img
                  src="/knotnex/images/knotnex-logo-white.png"
                  alt=""
                  width="16"
                  height="16"
                />
              </span>
              KnotKnex
            </span>

            <h1 className="kx-hero__title" id="kx-hero-title">
              <span className="kx-hero__line">
                <span className="kx-hero__line-inner">Your ability.</span>
              </span>
              <span className="kx-hero__line">
                <span className="kx-hero__line-inner">Your voice.</span>
              </span>
              <span className="kx-hero__line">
                <span className="kx-hero__line-inner kx-gradient-text">
                  Your opportunities.
                </span>
              </span>
            </h1>

            <p className="kx-hero__desc">
              An inclusive social platform to connect, share talents, and discover opportunities.
            </p>

            <div className="kx-hero__actions">
              <button
                type="button"
                className="kx-btn kx-btn--primary"
                onClick={() => scrollToId('product-contact')}
              >
                <span>Join KnotKnex</span>
                <span className="kx-btn__chip" aria-hidden="true">
                  <Icon name="arrow-right" size={14} />
                </span>
              </button>
              <button
                type="button"
                className="kx-btn kx-btn--ghost"
                onClick={() => scrollToId('kk-opportunities')}
              >
                Explore
              </button>
            </div>
          </div>

          <div className="kx-hero__visual">
            <figure className="kx-hero__photo-card kx-hero__photo-card--main">
              <img
                src="/images/kk_spotlight_portrait.jpg"
                alt="Smiling young creator against a soft lavender evening sky"
                width="480"
                height="620"
                loading="eager"
              />
              <figcaption>Talents</figcaption>
            </figure>

            <figure className="kx-hero__photo-card kx-hero__photo-card--sub">
              <img
                src="/images/kk_community_athlete.jpg"
                alt="Wheelchair basketball athlete celebrating joyfully"
                width="300"
                height="360"
                loading="eager"
              />
              <figcaption>Community</figcaption>
            </figure>

            <div className="kx-hero__phone">
              <img
                src="/knotnex/images/hero-app-phone.png"
                alt="KnotKnex mobile app onboarding screen"
                width="260"
                height="530"
                loading="eager"
              />
            </div>

            <span className="kx-float-chip kx-float-chip--top" aria-hidden="true">
              <Icon name="calendar" size={14} />
              Events
            </span>
            <span className="kx-float-chip kx-float-chip--bottom" aria-hidden="true">
              <Icon name="briefcase" size={14} />
              Careers
            </span>
          </div>
        </div>
      </section>

      {/* =================================================================
          2. COMMUNITY-FIRST EDITORIAL SHOWCASE
         ================================================================= */}
      <section className="kx-section" id="kk-community" aria-labelledby="kx-community-title">
        <div className="container">
          <div className="kx-head kx-head--split">
            <div>
              <span className="kx-pill">Community</span>
              <h2 className="kx-h2" id="kx-community-title">
                Real people. Real craft.
              </h2>
            </div>
            <p className="kx-lead">
              Creators, athletes, professionals, and friends sharing everyday brilliance.
            </p>
          </div>

          <div className="kx-editorial-grid">
            <figure className="kx-story-tile kx-story-tile--tall">
              <img
                src="/images/kk_card_connect.jpg"
                alt="Three young friends laughing together in a bright sunlit café"
                width="640"
                height="800"
                loading="lazy"
              />
              <figcaption>
                <span>Circles</span>
                <strong>Connect naturally.</strong>
              </figcaption>
            </figure>

            <figure className="kx-story-tile kx-story-tile--wide">
              <img
                src="/images/kk_card_creator.jpg"
                alt="Digital creator sketching on a tablet with a sleek prosthetic forearm"
                width="760"
                height="480"
                loading="lazy"
              />
              <figcaption>
                <span>Creators</span>
                <strong>Share your craft.</strong>
              </figcaption>
            </figure>

            <figure className="kx-story-tile">
              <img
                src="/images/kk_community_athlete.jpg"
                alt="Smiling wheelchair athlete raising a basketball"
                width="420"
                height="420"
                loading="lazy"
              />
              <figcaption>
                <span>Talent</span>
                <strong>Move with pride.</strong>
              </figcaption>
            </figure>

            <figure className="kx-story-tile">
              <img
                src="/images/kk_hero_editorial.jpg"
                alt="Confident woman smiling beside soft purple geometric forms"
                width="420"
                height="420"
                loading="lazy"
              />
              <figcaption>
                <span>Voices</span>
                <strong>Be seen as you are.</strong>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* =================================================================
          3. DISCOVER KNOTKNEX (4 VISUAL CATEGORY CARDS)
         ================================================================= */}
      <section className="kx-section kx-section--soft" id="kk-discover" aria-labelledby="kx-discover-title">
        <div className="container">
          <div className="kx-head kx-head--center">
            <span className="kx-pill">Discover KnotKnex</span>
            <h2 className="kx-h2" id="kx-discover-title">
              Built for belonging.
            </h2>
          </div>

          <div className="kx-cat-grid">
            {DISCOVER_CATEGORIES.map((cat) => (
              <article key={cat.id} className="kx-cat-card">
                <div className="kx-cat-card__media">
                  <img
                    src={cat.image}
                    alt={cat.alt}
                    width="340"
                    height="240"
                    loading="lazy"
                  />
                  <span className="kx-cat-card__icon" aria-hidden="true">
                    <Icon name={cat.icon} size={17} />
                  </span>
                </div>
                <div className="kx-cat-card__body">
                  <span className="kx-cat-card__idx">{cat.index}</span>
                  <h3>{cat.title}</h3>
                  <p>{cat.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          4. ACTUAL PRODUCT APP SHOWCASE
         ================================================================= */}
      <section className="kx-section kx-app" id="kk-app" aria-labelledby="kx-app-title">
        <div className="container kx-app__grid">
          <div className="kx-app__copy">
            <span className="kx-pill">The App</span>
            <h2 className="kx-h2" id="kx-app-title">
              One app.
              <br />
              <span>Every connection.</span>
            </h2>
            <p className="kx-lead">
              Social discovery designed for clarity, dignity, and everyday access.
            </p>
            <div className="kx-chip-row">
              <span>Community Feed</span>
              <span>Talent Profiles</span>
              <span>Events &amp; Careers</span>
              <span>Govt. Schemes</span>
            </div>
            <button
              type="button"
              className="kx-btn kx-btn--primary"
              onClick={() => scrollToId('product-contact')}
            >
              <span>Join KnotKnex</span>
              <span className="kx-btn__chip" aria-hidden="true">
                <Icon name="arrow-right" size={14} />
              </span>
            </button>
          </div>

          <div className="kx-app__visual">
            <div className="kx-app__halo" aria-hidden="true" />
            <div className="kx-app__device kx-app__device--back">
              <img
                src="/images/home_wwd_knotknex_app.jpg"
                alt="KnotKnex welcome screen preview"
                width="260"
                height="520"
                loading="lazy"
              />
            </div>
            <div className="kx-app__device kx-app__device--front">
              <img
                src="/knotnex/images/hero-app-phone.png"
                alt="KnotKnex mobile app inside phone frame"
                width="290"
                height="580"
                loading="lazy"
              />
            </div>
            <div className="kx-app__mascot" aria-hidden="true">
              <img
                src="/knotnex/images/hero-character.png"
                alt=""
                width="104"
                height="132"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          5. COMMUNITIES & OPPORTUNITIES (DISTRICT-STYLE DISCOVERY CAROUSEL)
         ================================================================= */}
      <section className="kx-section kx-section--white" id="kk-opportunities" aria-labelledby="kx-opp-title">
        <div className="container">
          <div className="kx-head kx-head--split">
            <div>
              <span className="kx-pill">Explore</span>
              <h2 className="kx-h2" id="kx-opp-title">
                Communities &amp; opportunities.
              </h2>
            </div>

            <div className="kx-carousel-controls" aria-label="Scroll cards">
              <button
                type="button"
                className="kx-icon-btn"
                aria-label="Scroll previous"
                onClick={() => scrollRail(-1)}
              >
                <Icon name="arrow-left" size={16} />
              </button>
              <button
                type="button"
                className="kx-icon-btn"
                aria-label="Scroll next"
                onClick={() => scrollRail(1)}
              >
                <Icon name="arrow-right" size={16} />
              </button>
            </div>
          </div>

          <div className="kx-filter-bar" role="tablist" aria-label="Filter discovery categories">
            {OPPORTUNITY_FILTERS.map((filter) => (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter.id}
                className={`kx-filter-pill ${activeFilter === filter.id ? 'is-active' : ''}`}
                onClick={() => setActiveFilter(filter.id)}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div
            ref={railRef}
            className={`kx-opp-rail ${visibleCards.length <= 2 ? 'kx-opp-rail--filtered' : ''}`}
          >
            {visibleCards.map((card) => (
              <article key={card.id} className="kx-opp-card">
                <img
                  src={card.image}
                  alt={card.alt}
                  width="360"
                  height="440"
                  loading="lazy"
                  style={{ objectPosition: card.position }}
                />
                <div className="kx-opp-card__scrim" aria-hidden="true" />
                <span className="kx-opp-card__tag">{card.tag}</span>
                <div className="kx-opp-card__info">
                  <h3>{card.title}</h3>
                  <p>{card.desc}</p>
                </div>
                <button
                  type="button"
                  className="kx-opp-card__go"
                  aria-label={`Join to explore ${card.title}`}
                  onClick={() => scrollToId('product-contact')}
                >
                  <Icon name="arrow-up-right" size={16} />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          6. HOW IT WORKS (CLEAN 3-STEP STRIP)
         ================================================================= */}
      <section className="kx-section kx-section--soft" id="kk-how" aria-labelledby="kx-how-title">
        <div className="container">
          <div className="kx-head kx-head--center">
            <span className="kx-pill">How It Works</span>
            <h2 className="kx-h2" id="kx-how-title">
              Three simple steps.
            </h2>
          </div>

          <div className="kx-steps">
            {ORGANISATIONS_CONTENT.steps.map((step, idx) => (
              <div key={step.step} className="kx-step">
                <span className="kx-step__num">{step.step}</span>
                <h3>{step.title}</h3>
                <p>
                  {idx === 0
                    ? 'Set up a profile for you or your organisation.'
                    : idx === 1
                    ? 'Share updates, stories, and initiatives directly.'
                    : 'Host inclusive events, roles, and helpful guides.'}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          7. FOR ORGANISATIONS (COMPACT VIOLET EDITORIAL BAND)
         ================================================================= */}
      <section className="kx-orgs" id="kk-orgs" aria-labelledby="kx-orgs-title">
        <div className="container kx-orgs__grid">
          <div className="kx-orgs__copy">
            <span className="kx-pill kx-pill--light">For Organisations</span>
            <h2 className="kx-h2 kx-h2--light" id="kx-orgs-title">
              Turn reach into real impact.
            </h2>
            <p className="kx-lead kx-lead--light">
              Built for NGOs, special schools, and inclusive employers.
            </p>
            <button
              type="button"
              className="kx-btn kx-btn--white"
              onClick={() => scrollToId('product-contact')}
            >
              <span>Join as an Organisation</span>
              <span className="kx-btn__chip" aria-hidden="true">
                <Icon name="arrow-right" size={14} />
              </span>
            </button>
          </div>

          <div className="kx-orgs__list">
            <div className="kx-org-item">
              <span className="kx-org-item__icon" aria-hidden="true">
                <Icon name="building" size={18} />
              </span>
              <div>
                <h3>Build your presence</h3>
                <p>A dedicated space for your mission and programs.</p>
              </div>
            </div>
            <div className="kx-org-item">
              <span className="kx-org-item__icon" aria-hidden="true">
                <Icon name="users" size={18} />
              </span>
              <div>
                <h3>Engage with communities</h3>
                <p>Connect directly with the people you support.</p>
              </div>
            </div>
            <div className="kx-org-item">
              <span className="kx-org-item__icon" aria-hidden="true">
                <Icon name="sparkle" size={18} />
              </span>
              <div>
                <h3>Create opportunities</h3>
                <p>Host events, publish roles, and share resources.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          8. FINAL VISUAL CTA
         ================================================================= */}
      <section className="kx-cta" id="kk-cta" aria-labelledby="kx-cta-title">
        <div className="container">
          <div className="kx-cta__card">
            <img
              src="/images/kk_sky_banner.jpg"
              alt="Smiling community member looking up toward a bright sky"
              width="1200"
              height="520"
              loading="lazy"
              className="kx-cta__bg"
            />
            <div className="kx-cta__scrim" aria-hidden="true" />
            <div className="kx-cta__content">
              <span className="kx-pill kx-pill--light">{FINAL_CTA_CONTENT.eyebrow}</span>
              <h2 className="kx-cta__title" id="kx-cta-title">
                Your next chapter
                <br />
                starts here.
              </h2>
              <div className="kx-cta__actions">
                <button
                  type="button"
                  className="kx-btn kx-btn--white"
                  onClick={() => scrollToId('product-contact')}
                >
                  <span>Join KnotKnex</span>
                  <span className="kx-btn__chip" aria-hidden="true">
                    <Icon name="arrow-right" size={14} />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          9. SHARED CONTACT FORM (THEMED IN #6336EB)
         ================================================================= */}
      <div className="kk-contact-band">
        <ProductContactForm defaultProduct="knotknex" />
      </div>
    </div>
  );
}
