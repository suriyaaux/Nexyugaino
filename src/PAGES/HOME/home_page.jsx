import { useEffect, useRef, useState } from 'react';
import ActionButton from '../../COMPONENTS/action_button';
import {
  animateStatCounters,
  gsap,
  prefersReducedMotion,
  ScrollTrigger,
} from '../../COMPONENTS/gsap_helpers';
import { LightningBadgeIcon } from '../../COMPONENTS/icons';
import Marquee from '../../COMPONENTS/marquee';
import ScrollReveal from '../../COMPONENTS/scroll_reveal';
import SmartImage from '../../COMPONENTS/smart_image';
import { ASSETS } from '../../DATA/assets';
import './home_page.css';

const IMPACT_STATS = [
  { value: '1.39Cr+', label: 'PERSONS WITH DISABILITIES (PWD)' },
  { value: '21.5 L+', label: 'SPECIAL NEEDS STUDENTS' },
  { value: '100%', label: 'INCLUSIVITY' },
];

const WWD_AUTO_DELAY_MS = 5500;

const WHAT_WE_DO_PRODUCTS = [
  {
    id: 'vithara',
    index: '01',
    name: 'Vithara',
    headline: 'Tactile learning built to make education more accessible.',
    desc: 'Vithara combines tactile Braille books and synchronized audio resources to support independent education, confidence, and everyday growth for visually impaired learners.',
    ctaLabel: 'Explore Vithara',
    ctaRoute: 'products',
    image: '/images/home_wwd_vithara.jpg',
    imageLabel: 'Vithara tactile Braille and synchronized audio learning kit',
  },
  {
    id: 'knotknex',
    index: '02',
    name: 'KnotKnex',
    headline: 'An inclusive community built for shared opportunity.',
    desc: 'KnotKnex connects specially-abled individuals, families, educators, and innovators through stories, inclusive events, careers, and accessible schemes in one trusted platform.',
    ctaLabel: 'Explore KnotKnex',
    ctaRoute: 'product-2',
    image: '/images/home_wwd_knotknex_app.jpg',
    imageLabel: 'KnotKnex inclusive community mobile app preview',
    isPhoneMockup: true,
  },
];

function StarburstBadge({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2V22M3.34 7L20.66 17M20.66 7L3.34 17"
        stroke="#7ED957"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PlayBadge() {
  return (
    <span className="home-action-card__play" aria-label="Video highlight">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M5 3.5L12.5 8L5 12.5V3.5Z" fill="#27272A" />
      </svg>
    </span>
  );
}

// 7-column staggered floating constellation — all 14 real logos, zero empty boxes
const SUPPORTER_COLUMNS = [
  {
    id: 'c1',
    offset: '32px',
    tiles: [
      { name: 'IITM Research Park', src: '/images/home_supporters_10.png', size: 'md' },
      { name: 'Young Indians (Yi)', src: '/images/home_supporters_15.png', size: 'md' },
    ],
  },
  {
    id: 'c2',
    offset: '6px',
    tiles: [
      { name: 'IIT Madras', src: '/images/home_supporters_9.png', size: 'md' },
      { name: 'Confederation of Indian Industry', src: '/images/home_supporters_3.png', size: 'wide' },
    ],
  },
  {
    id: 'c3',
    offset: '26px',
    tiles: [
      { name: 'IIMA Ventures', src: '/images/home_supporters_7.png', size: 'boost' },
      { name: 'TBI-KEC', src: '/images/home_supporters_12.png', size: 'wide' },
    ],
  },
  {
    id: 'c4',
    offset: '-10px',
    tiles: [
      { name: 'StartupTN', src: '/images/home_supporters_14.png', size: 'wide' },
      { name: 'Bharat Rising', src: '/images/home_supporters_4.png', size: 'wide' },
    ],
  },
  {
    id: 'c5',
    offset: '22px',
    tiles: [
      { name: 'UNDP India', src: '/images/home_supporters_13.png', size: 'tall' },
      { name: 'AssisTech Foundation', src: '/images/home_supporters_5.png', size: 'boost' },
    ],
  },
  {
    id: 'c6',
    offset: '4px',
    tiles: [
      { name: 'Citi Foundation', src: '/images/home_supporters_2.png', size: 'md' },
      { name: 'Atal Innovation Mission', src: '/images/home_supporters_16.png', size: 'md' },
    ],
  },
  {
    id: 'c7',
    offset: '30px',
    tiles: [
      { name: 'Jubilant Bhartia Foundation', src: '/images/home_supporters_11.png', size: 'md' },
      { name: 'DST NIDHI', src: '/images/home_supporterrs_1.png', size: 'wide' },
    ],
  },
];

const SUPPORTERS_FLAT = SUPPORTER_COLUMNS.flatMap((col) => col.tiles);

export default function HomePage({ onNavigate }) {
  const pageRef = useRef(null);
  const heroRef = useRef(null);
  const statsRef = useRef(null);
  const [activeProductIdx, setActiveProductIdx] = useState(0);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);

  useEffect(() => {
    if (isCarouselPaused || prefersReducedMotion()) return undefined;
    const timer = window.setTimeout(() => {
      setActiveProductIdx((prev) => (prev + 1) % WHAT_WE_DO_PRODUCTS.length);
    }, WWD_AUTO_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [activeProductIdx, isCarouselPaused]);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    let refreshTimer;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // -------------------------------------------------------------------
      // 1. HERO SECTION — Coordinated First-Visit Entrance Timeline
      // -------------------------------------------------------------------
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      heroTl
        .fromTo(
          '.home-hero__ring',
          { scale: 0.84, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 1.0,
            stagger: 0.12,
            ease: 'power2.out',
          }
        )
        .fromTo(
          '.home-hero__line-inner',
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.15,
            ease: 'power3.out',
          },
          0.12
        )
        .fromTo(
          '.home-hero__desc',
          { y: 22, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, ease: 'power2.out' },
          0.42
        )
        .fromTo(
          '.home-hero__img',
          { scale: 1.08, opacity: 0, y: 24, transformOrigin: 'center bottom' },
          { scale: 1, opacity: 1, y: 0, duration: 1.1, ease: 'power2.out' },
          0.32
        )
        .fromTo(
          '.home-hero__cta',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, ease: 'power3.out' },
          0.62
        );

      // Subtle continuous breathing float on decorative hero rings container
      gsap.to('.home-hero__rings', {
        scale: 1.03,
        duration: 5.5,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      });

      // -------------------------------------------------------------------
      // 2. DESKTOP (>= 768px) — Full Scroll-Linked & Staggered Choreography
      // -------------------------------------------------------------------
      mm.add('(min-width: 768px)', () => {
        // Subtle parallax on hero layers (separate wrapper from entrance targets)
        if (heroRef.current) {
          gsap.to('.home-hero__ring--sm', {
            y: -26,
            ease: 'none',
            scrollTrigger: {
              trigger: heroRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 1.1,
            },
          });
          gsap.to('.home-hero__ring--md', {
            y: -40,
            ease: 'none',
            scrollTrigger: {
              trigger: heroRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 1.1,
            },
          });
          gsap.to('.home-hero__ring--lg', {
            y: -54,
            ease: 'none',
            scrollTrigger: {
              trigger: heroRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 1.1,
            },
          });
          gsap.to('.home-hero__visual', {
            y: -30,
            ease: 'none',
            scrollTrigger: {
              trigger: heroRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 1.1,
            },
          });
        }

        // B. ABOUT US — Centered Pill, Headline, Subtitle & 3 Alternating Cards
        const aboutTl = gsap.timeline({
          scrollTrigger: {
            trigger: '.home-about-section',
            start: 'top 78%',
            toggleActions: 'play none none reverse',
          },
          defaults: { ease: 'power3.out' },
        });
        aboutTl
          .fromTo(
            '.home-about__header > *',
            { y: 22, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.72, stagger: 0.1 }
          )
          .fromTo(
            '.home-about__cards > *',
            { y: 34, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.78, stagger: 0.12 },
            0.18
          );

        // C. WHAT WE DO — Overlapping Editorial Product Carousel Reveal
        const wwdIntroTl = gsap.timeline({
          scrollTrigger: {
            trigger: '.home-what-we-do-wrap',
            start: 'top 78%',
            toggleActions: 'play none none reverse',
          },
          defaults: { ease: 'power3.out' },
        });
        wwdIntroTl
          .fromTo(
            '.wwd-carousel__media',
            { x: 28, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.85 }
          )
          .fromTo(
            '.wwd-carousel__card',
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.78 },
            0.14
          )
          .fromTo(
            '.wwd-carousel__dots',
            { y: 12, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.55 },
            0.3
          );

        // D. MISSION & VISION — Editorial Dark-Green Storytelling Choreography
        const mvTl = gsap.timeline({
          scrollTrigger: {
            trigger: '.home-mv',
            start: 'top 76%',
            toggleActions: 'play none none reverse',
          },
          defaults: { ease: 'power3.out' },
        });
        mvTl
          .fromTo(
            '.mv-eyebrow',
            { y: 16, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.65 }
          )
          .fromTo(
            '.mv-title-line-inner',
            { yPercent: 108, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.85, stagger: 0.12 },
            0.08
          )
          .fromTo(
            '.mv-lead',
            { y: 18, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.72, ease: 'power2.out' },
            0.26
          )
          .fromTo(
            '.mv-photo-frame',
            {
              clipPath: 'inset(10% 0% 10% 0% round 28px)',
              opacity: 0.85,
            },
            {
              clipPath: 'inset(0% 0% 0% 0% round 28px)',
              opacity: 1,
              duration: 1.1,
            },
            0.12
          )
          .fromTo(
            '.mv-photo',
            { scale: 1.09 },
            { scale: 1.05, duration: 1.2, ease: 'power2.out' },
            0.12
          )
          .fromTo(
            '.mv-photo-caption',
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6 },
            0.62
          )
          .fromTo(
            '.mv-rule',
            { scaleX: 0, transformOrigin: 'left center' },
            { scaleX: 1, duration: 0.85, stagger: 0.18, ease: 'power2.out' },
            0.32
          )
          .fromTo(
            '.mv-block--mission',
            { x: 28, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.78 },
            0.36
          )
          .fromTo(
            '.mv-block--vision',
            { x: 28, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.78 },
            0.54
          )
          .fromTo(
            '.mv-block__bar',
            { scaleY: 0, transformOrigin: 'top center' },
            { scaleY: 1, duration: 0.75, stagger: 0.18 },
            0.42
          )
          .fromTo(
            '.home-mv__cta-wrap',
            { y: 16, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.65 },
            0.72
          );

        gsap.fromTo(
          '.mv-photo',
          { yPercent: -3 },
          {
            yPercent: 3,
            ease: 'none',
            scrollTrigger: {
              trigger: '.home-mv',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.2,
            },
          }
        );

        // E. SUPPORTERS / PARTNERS — Heading + Staggered Logo Reveal
        const supTl = gsap.timeline({
          scrollTrigger: {
            trigger: '.home-supporters',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
          defaults: { ease: 'power2.out' },
        });
        supTl
          .fromTo(
            '.home-supporters__header > *',
            { y: 18, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, stagger: 0.08 }
          )
          .fromTo(
            '.supporter-tile--logo',
            { y: 18, opacity: 0, scale: 0.96 },
            { y: 0, opacity: 1, scale: 1, duration: 0.55, stagger: { amount: 0.45, from: 'center' } },
            0.2
          );
      });

      // -------------------------------------------------------------------
      // 3. MOBILE (< 768px) — Smooth Shorter-Distance Entrances, No Scrub
      // -------------------------------------------------------------------
      mm.add('(max-width: 767px)', () => {
        gsap.fromTo(
          '.mv-eyebrow, .mv-title-line-inner, .mv-lead, .mv-photo-frame, .mv-block, .home-mv__cta-wrap',
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.home-mv',
              start: 'top 86%',
              toggleActions: 'play none none reverse',
            },
          }
        );
        gsap.fromTo(
          '.home-about__tagline, .home-about__statement, .home-about__statement-desc, .home-about__learn-btn',
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.home-about-section',
              start: 'top 86%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        gsap.fromTo(
          '.home-about__bento > *',
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.home-about__bento',
              start: 'top 88%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        gsap.fromTo(
          '.wwd-carousel__media, .wwd-carousel__card, .wwd-carousel__dots',
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.12,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.home-what-we-do-wrap',
              start: 'top 86%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        gsap.fromTo(
          '.home-supporters__header > *, .home-supporters__mobile-grid',
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.home-supporters',
              start: 'top 86%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });

      // 4. Refresh ScrollTrigger layout measurements after mount
      refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 250);

      return () => {
        window.clearTimeout(refreshTimer);
        mm.revert();
      };
    }, pageRef);

    return () => {
      window.clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, []);

  return (
    <div className="reveal" ref={pageRef}>
      {/* 1. Hero Frame (Hero + Marquee locked to a single desktop viewport) */}
      <div className="home-hero-frame">
        <section className="home-hero" ref={heroRef}>
          <div className="home-hero__rings" aria-hidden="true">
            <span className="home-hero__ring home-hero__ring--sm" />
            <span className="home-hero__ring home-hero__ring--md" />
            <span className="home-hero__ring home-hero__ring--lg" />
          </div>

          <div className="container home-hero__inner">
            <div className="home-hero__content">
              <h1 className="home-hero__title">
                <span className="home-hero__line">
                  <span className="home-hero__line-inner">
                    Inclusive Innovation Creates
                  </span>
                </span>
                <span className="home-hero__line">
                  <span className="home-hero__line-inner">
                    New Possibilities
                  </span>
                </span>
              </h1>
              <p className="home-hero__desc">
                Nexyuga builds inclusive products through meaningful innovation,
                <br className="home-hero__desc-break" />{' '}
                empowering specially-abled individuals with accessible technology,
                <br className="home-hero__desc-break" />{' '}
                independence, and opportunities to achieve their potential.
              </p>
              <button
                type="button"
                className="home-hero__cta"
                onClick={() => onNavigate('careers')}
              >
                Partner with us
              </button>
            </div>

            <div className="home-hero__visual">
              <SmartImage
                src="/images/home_hero_inclusive_3d.jpg"
                alt="Joyful diverse specially-abled individuals celebrating together"
                fallbackLabel="Inclusive Hero Illustration"
                className="home-hero__img"
                loading="eager"
              />
            </div>
          </div>
        </section>

        {/* 2. Marquee Strip */}
        <Marquee />
      </div>

      {/* 2. About Nexyuga Innovations (Centered Header + 3 Alternating Cards) */}
      <section className="section home-about-section">
        <div className="container home-about">
          <div className="home-about__header">
            <span className="home-about__pill">About Us</span>
            <h2 className="home-about__title">
              Empowering People. Inspiring
              <br />
              Real Change.
            </h2>
            <p className="home-about__subtitle">
              Every initiative is designed with communities, not just for them.
            </p>
          </div>

          <div className="home-about__cards" ref={statsRef}>
            {/* Card 1: Light Card — Text Top, Photo Bottom */}
            <article className="home-about-card home-about-card--light">
              <div className="home-about-card__content">
                <div className="home-about-card__head">
                  <h3 className="home-about-card__title">Inclusive Learning</h3>
                  <button
                    type="button"
                    className="home-about-card__btn"
                    aria-label="Explore Vithara"
                    onClick={() => onNavigate('products')}
                  >
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path
                        d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
                <p className="home-about-card__desc">
                  Building brighter futures through tactile Braille and
                  audio-guided learning.
                </p>
              </div>
              <div className="home-about-card__media">
                <SmartImage
                  src={ASSETS.home.aboutCards[1]}
                  alt="Teacher and student exploring tactile Braille learning together"
                  fallbackLabel="Inclusive Learning"
                  className="home-about-card__img"
                />
              </div>
            </article>

            {/* Card 2: Featured Center Green Card — Photo Top, Text Bottom */}
            <article className="home-about-card home-about-card--accent">
              <div className="home-about-card__media">
                <SmartImage
                  src="/images/our_story_photo.jpg"
                  alt="Smiling children of diverse abilities together"
                  fallbackLabel="Accessible Innovation"
                  className="home-about-card__img home-about-card__img--center"
                />
              </div>
              <div className="home-about-card__content">
                <div className="home-about-card__head">
                  <h3 className="home-about-card__title">Accessible Innovation</h3>
                  <button
                    type="button"
                    className="home-about-card__btn"
                    aria-label="Explore our journey"
                    onClick={() => onNavigate('our-journey')}
                  >
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path
                        d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
                <p className="home-about-card__desc">
                  Human-centred assistive tools co-created for everyday dignity
                  and independence.
                </p>
              </div>
            </article>

            {/* Card 3: Light Card — Text Top, Photo Bottom */}
            <article className="home-about-card home-about-card--light">
              <div className="home-about-card__content">
                <div className="home-about-card__head">
                  <h3 className="home-about-card__title">Community Empowerment</h3>
                  <button
                    type="button"
                    className="home-about-card__btn"
                    aria-label="Explore events"
                    onClick={() => onNavigate('events')}
                  >
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path
                        d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
                <p className="home-about-card__desc">
                  Connecting learners, families, and innovators for lasting
                  equal opportunities.
                </p>
              </div>
              <div className="home-about-card__media">
                <SmartImage
                  src={ASSETS.home.aboutCards[0]}
                  alt="Accessible learning workshop and community empowerment"
                  fallbackLabel="Community Empowerment"
                  className="home-about-card__img"
                />
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 3. Our Mission & Vision — Editorial Purpose Storytelling */}
      <section className="home-mv" id="our-mission-vision">
        <div className="home-mv__glow" aria-hidden="true" />
        <div className="container home-mv__inner">
          <div className="home-mv__grid">
            {/* Left: Large Authentic Portrait */}
            <div className="mv-visual-col">
              <div className="mv-photo-frame">
                <SmartImage
                  src="/images/home_mission_portrait.jpg"
                  alt="Smiling young South Indian man in a wheelchair holding a notebook on a sunlit veranda"
                  fallbackLabel="Nexyuga Purpose"
                  className="mv-photo"
                />
                <div className="mv-photo-scrim" aria-hidden="true" />
                <div className="mv-photo-caption">
                  <span className="mv-photo-dot" aria-hidden="true" />
                  <span>People First · Every Ability</span>
                </div>
              </div>
            </div>

            {/* Right: Editorial Storytelling & Balanced Mission/Vision Blocks */}
            <div className="mv-content-col">
              <div className="mv-head">
                <span className="mv-eyebrow">
                  <span className="mv-eyebrow__line" aria-hidden="true" />
                  Our Purpose
                </span>
                <h2 className="mv-title">
                  <span className="mv-title-line">
                    <span className="mv-title-line-inner">
                      Our Mission &amp; Vision
                    </span>
                  </span>
                </h2>
                <p className="mv-lead">
                  Empowering every ability{' '}
                  <span className="mv-lead__accent">with purpose</span> and
                  meaningful innovation.
                </p>
              </div>

              <div className="mv-rule" aria-hidden="true" />

              <article className="mv-block mv-block--mission">
                <span className="mv-block__bar" aria-hidden="true" />
                <div className="mv-block__head">
                  <span className="mv-block__num">01</span>
                  <h3 className="mv-block__label">Our Mission</h3>
                </div>
                <p className="mv-block__text">
                  Better opportunities begin with better solutions. We design
                  human-centred, affordable assistive products for daily
                  independence.
                </p>
              </article>

              <div className="mv-rule" aria-hidden="true" />

              <article className="mv-block mv-block--vision">
                <span className="mv-block__bar mv-block__bar--soft" aria-hidden="true" />
                <div className="mv-block__head">
                  <span className="mv-block__num">02</span>
                  <h3 className="mv-block__label">Our Vision</h3>
                </div>
                <p className="mv-block__text">
                  We envision an inclusive society where accessible technology
                  empowers every ability without limitations.
                </p>
              </article>

              <div className="home-mv__cta-wrap">
                <ActionButton
                  label="Join the Mission, Partner With Us"
                  variant="white"
                  onClick={() => onNavigate('careers')}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. What We Do — Overlapping Editorial Product Carousel */}
      <section className="section home-what-we-do-wrap">
        <div className="container home-wwd">
          <div
            className="wwd-carousel"
            role="region"
            aria-roledescription="carousel"
            aria-label="Nexyuga products showcase"
            onMouseEnter={() => setIsCarouselPaused(true)}
            onMouseLeave={() => setIsCarouselPaused(false)}
            onFocus={() => setIsCarouselPaused(true)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) {
                setIsCarouselPaused(false);
              }
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') {
                setActiveProductIdx((prev) => (prev + 1) % WHAT_WE_DO_PRODUCTS.length);
              } else if (e.key === 'ArrowLeft') {
                setActiveProductIdx(
                  (prev) => (prev - 1 + WHAT_WE_DO_PRODUCTS.length) % WHAT_WE_DO_PRODUCTS.length
                );
              }
            }}
          >
            {/* Left Floating White Card + Centered Progress Dots */}
            <div className="wwd-carousel__left">
              <div className="wwd-carousel__card">
                <div className="wwd-carousel__copy-stage">
                  {WHAT_WE_DO_PRODUCTS.map((product, idx) => {
                    const isActive = idx === activeProductIdx;
                    const isViolet = product.id === 'knotknex';
                    return (
                      <article
                        key={product.id}
                        className={`wwd-carousel__copy ${isActive ? 'is-active' : ''}`}
                        aria-hidden={!isActive}
                        role="tabpanel"
                        id={`wwd-slide-${product.id}`}
                        aria-labelledby={`wwd-tab-${product.id}`}
                      >
                        <div className="wwd-carousel__meta">
                          <span
                            className={`wwd-carousel__badge ${
                              isViolet ? 'is-violet' : 'is-green'
                            }`}
                          >
                            <LightningBadgeIcon
                              size={14}
                              color={isViolet ? '#5b35d5' : '#173a25'}
                            />
                            <span>What we do</span>
                          </span>
                          <span className="wwd-carousel__index">
                            {product.index} / 0{WHAT_WE_DO_PRODUCTS.length} · {product.name}
                          </span>
                        </div>

                        <h2 className="wwd-carousel__title">{product.headline}</h2>
                        <p className="wwd-carousel__desc">{product.desc}</p>

                        <div className="wwd-carousel__actions">
                          <ActionButton
                            label={product.ctaLabel}
                            variant="green"
                            className={isViolet ? 'wwd-btn-violet' : ''}
                            onClick={() => onNavigate(product.ctaRoute)}
                            tabIndex={isActive ? 0 : -1}
                          />
                          <button
                            type="button"
                            className="wwd-carousel__secondary"
                            onClick={() => onNavigate('careers')}
                            tabIndex={isActive ? 0 : -1}
                          >
                            Partner With Us
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>

              {/* Minimal Auto-Delay Carousel Indicators */}
              <div
                className="wwd-carousel__dots"
                role="tablist"
                aria-label="Choose product slide"
              >
                {WHAT_WE_DO_PRODUCTS.map((product, idx) => {
                  const isActive = idx === activeProductIdx;
                  const isViolet = product.id === 'knotknex';
                  return (
                    <button
                      key={product.id}
                      id={`wwd-tab-${product.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`wwd-slide-${product.id}`}
                      aria-label={`Show ${product.name}`}
                      className={`wwd-carousel__dot ${isActive ? 'is-active' : ''} ${
                        isViolet ? 'is-violet' : 'is-green'
                      }`}
                      onClick={() => setActiveProductIdx(idx)}
                    >
                      {isActive && (
                        <span
                          key={`${product.id}-${activeProductIdx}`}
                          className={`wwd-carousel__dot-fill ${
                            isCarouselPaused ? 'is-paused' : ''
                          }`}
                          style={{ animationDuration: `${WWD_AUTO_DELAY_MS}ms` }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Tall Visual Panel */}
            <div className="wwd-carousel__media">
              {WHAT_WE_DO_PRODUCTS.map((product, idx) => {
                const isActive = idx === activeProductIdx;
                const isViolet = product.id === 'knotknex';
                return (
                  <div
                    key={product.id}
                    className={`wwd-carousel__media-slide ${
                      isViolet
                        ? 'wwd-carousel__media-slide--violet'
                        : 'wwd-carousel__media-slide--green'
                    } ${isActive ? 'is-active' : ''}`}
                    aria-hidden={!isActive}
                  >
                    <div className="wwd-carousel__media-content">
                      {product.isPhoneMockup ? (
                        <div className="wwd-carousel__phone">
                          <span className="wwd-carousel__phone-island" aria-hidden="true" />
                          <SmartImage
                            src={product.image}
                            alt={product.imageLabel}
                            fallbackLabel={product.name}
                            className="wwd-carousel__phone-img"
                          />
                        </div>
                      ) : (
                        <div className="wwd-carousel__artwork-wrap">
                          <SmartImage
                            src={product.image}
                            alt={product.imageLabel}
                            fallbackLabel={product.name}
                            className="wwd-carousel__artwork"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Our Supporters / Ecosystem — Minimal Staggered Logo Constellation */}
      <section className="home-supporters">
        <div className="container home-supporters__header">
          <span className="home-supporters__eyebrow">
            <span className="home-supporters__eyebrow-line" aria-hidden="true" />
            <span>Our Ecosystem</span>
          </span>
          <h2 className="home-supporters__title">Our Supporters</h2>
          <p className="home-supporters__desc">
            Creating meaningful partnerships with leading institutions to empower
            abilities, inspire innovation, and build inclusive opportunities.
          </p>
        </div>

        {/* Desktop Staggered Floating-Tile Mosaic */}
        <div
          className="home-supporters__mosaic"
          aria-label="Institutional supporters and partners"
        >
          {SUPPORTER_COLUMNS.map((col) => (
            <div
              key={col.id}
              className="supporter-col"
              style={{ '--col-offset': col.offset }}
            >
              {col.tiles.map((tile) => (
                <div
                  key={tile.name}
                  className={`supporter-tile supporter-tile--logo is-${tile.size}`}
                  title={tile.name}
                >
                  <img
                    src={tile.src}
                    alt={tile.name}
                    loading="lazy"
                    className="supporter-tile__img"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Compact Responsive Grid (Tablet & Mobile) */}
        <div className="container home-supporters__mobile-grid">
          {SUPPORTERS_FLAT.map((tile) => (
            <div
              key={`mob-${tile.name}`}
              className={`supporter-tile supporter-tile--logo is-${tile.size}`}
              title={tile.name}
            >
              <img
                src={tile.src}
                alt={tile.name}
                loading="lazy"
                className="supporter-tile__img"
              />
            </div>
          ))}
        </div>
      </section>

      {/* 9. Our Journey in Action */}
      <section className="section home-action-section">
        <div className="container">
          <ScrollReveal className="home-action-header" variant="up">
            <h2 className="home-action-header__title">Our Journey in Action</h2>
            <p className="home-action-header__desc">
              Explore the moments, milestones, and collaborations that define
              what we do.
            </p>
          </ScrollReveal>

          <ScrollReveal className="home-action-moments" variant="scale">
            <SmartImage
              src={ASSETS.home.moments}
              alt="Our Journey in Action moments"
              fallbackLabel="Our Journey in Action"
              className="home-action-moments__img"
            />
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
