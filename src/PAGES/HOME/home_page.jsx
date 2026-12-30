import { useEffect, useRef } from 'react';
import ActionButton from '../../COMPONENTS/action_button';
import {
  animateStatCounters,
  gsap,
  prefersReducedMotion,
  ScrollTrigger,
} from '../../COMPONENTS/gsap_helpers';
import { LightningBadgeIcon } from '../../COMPONENTS/icons';
import Marquee from '../../COMPONENTS/marquee';
import PillBadge from '../../COMPONENTS/pill_badge';
import ScrollReveal from '../../COMPONENTS/scroll_reveal';
import SmartImage from '../../COMPONENTS/smart_image';
import { ASSETS } from '../../DATA/assets';
import './home_page.css';

const IMPACT_STATS = [
  { value: '1.39Cr+', label: 'PERSONS WITH DISABILITIES (PWD)' },
  { value: '21.5 L+', label: 'SPECIAL NEEDS STUDENTS' },
  { value: '100%', label: 'INCLUSIVITY' },
];

const WHAT_WE_DO_PRODUCTS = [
  {
    id: 'vithara',
    index: '01',
    category: 'Tactile Learning System',
    name: 'Vithara',
    desc: 'Tactile Braille and synchronized audio resources built to support independent education, confidence, and everyday growth.',
    ctaLabel: 'Explore Vithara',
    ctaRoute: 'products',
    image: '/images/home_wwd_vithara.jpg',
    imageLabel: 'Vithara tactile Braille & audio learning illustration',
    tags: ['Braille Literacy', 'Synchronized Audio', 'Independent Study'],
    badgeTop: 'Touch · Listen · Learn',
  },
  {
    id: 'knotknex',
    index: '02',
    category: 'Inclusive Social Platform',
    name: 'KnotKnex',
    desc: 'An accessible digital platform connecting specially-abled individuals, families, educators, and innovators for shared growth.',
    ctaLabel: 'Explore KnotKnex',
    ctaRoute: 'product-2',
    image: '/images/home_wwd_knotknex_app.jpg',
    imageLabel: 'KnotKnex mobile app preview inside iPhone',
    tags: ['Community Feed', 'Inclusive Events', 'Careers & Schemes'],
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

const ECOSYSTEM_PARTNERS = [
  { name: 'IIMA Ventures', sub: 'IIM Ahmedabad', image: '/images/IIMA.png' },
  { name: 'Jubilant Bhartia', sub: 'Foundation', image: '/images/Jubilian.png' },
  { name: 'AIM', sub: 'Atal Innovation Mission', image: '/images/AIM.png' },
  { name: 'AssisTech', sub: 'Foundation', image: '/images/assis.png' },
  { name: 'UNDP', sub: 'India', image: '/images/UNDP.png' },
  { name: 'Citi Foundation', sub: 'Citi', image: '/images/CITI.png' },
  { name: 'NITI Aayog', sub: 'Govt. of India' },
  { name: 'Bharat Rising', sub: 'Impact Network', image: '/images/bharat rising.png' },
  { name: 'CII', sub: 'Confederation of Indian Industry', image: '/images/CII.png' },
  { name: 'Yi', sub: 'Young Indians', image: '/images/young indians.png' },
  { name: 'StartupTN', sub: 'Tamil Nadu', image: '/images/startupTN.png' },
  { name: 'DST NIDHI', sub: 'Dept. of Science & Tech', image: '/images/DST nindhi.png' },
  { name: 'TBI-KEC', sub: 'Incubating Success', image: '/images/TBI-KEC.png' },
  { name: 'IIT Madras', sub: 'Research Park', image: '/images/TM park.png' },
  { name: 'Tech4', sub: 'Innovation Partner', image: '/images/tech4.png' },
];

export default function HomePage({ onNavigate }) {
  const pageRef = useRef(null);
  const heroRef = useRef(null);
  const statsRef = useRef(null);
  const supporterLoop = [...ECOSYSTEM_PARTNERS, ...ECOSYSTEM_PARTNERS];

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

        // C. WHAT WE DO — Editorial Dual Showcase Choreography
        const wwdIntroTl = gsap.timeline({
          scrollTrigger: {
            trigger: '.home-wwd__header',
            start: 'top 82%',
            toggleActions: 'play none none reverse',
          },
          defaults: { ease: 'power3.out' },
        });
        wwdIntroTl
          .fromTo(
            '.home-wwd__head-left > *, .home-wwd__head-right > *',
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.78, stagger: 0.1 }
          )
          .fromTo(
            '.home-wwd__rule',
            { scaleX: 0, transformOrigin: 'left center' },
            { scaleX: 1, duration: 0.9, ease: 'power2.out' },
            0.22
          );

        // Vithara asymmetric showcase (visual clip-path left, story right)
        const vitharaTl = gsap.timeline({
          scrollTrigger: {
            trigger: '.wwd-row--vithara',
            start: 'top 78%',
            toggleActions: 'play none none reverse',
          },
          defaults: { ease: 'power3.out' },
        });
        vitharaTl
          .fromTo(
            '.wwd-stage--vithara',
            { clipPath: 'inset(8% 4% 8% 4% round 28px)', opacity: 0.8 },
            {
              clipPath: 'inset(0% 0% 0% 0% round 28px)',
              opacity: 1,
              duration: 1.05,
            }
          )
          .fromTo(
            '.wwd-stage--vithara .wwd-vithara-img',
            { scale: 1.08 },
            { scale: 1, duration: 1.15, ease: 'power2.out' },
            0
          )
          .fromTo(
            '.wwd-row--vithara .wwd-copy > *',
            { x: 28, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.72, stagger: 0.09 },
            0.18
          )
          .fromTo(
            '.wwd-stage--vithara .wwd-float-chip',
            { y: 18, opacity: 0, scale: 0.9 },
            { y: 0, opacity: 1, scale: 1, duration: 0.62, ease: 'back.out(1.6)' },
            0.48
          );

        gsap.fromTo(
          '.wwd-vithara-img',
          { yPercent: -3 },
          {
            yPercent: 3,
            ease: 'none',
            scrollTrigger: {
              trigger: '.wwd-row--vithara',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.2,
            },
          }
        );

        // Ecosystem connector hairline
        gsap.fromTo(
          '.wwd-connector__line',
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.85,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.wwd-connector',
              start: 'top 86%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        // KnotKnex reversed asymmetric showcase (story left, phone stage right)
        const knotTl = gsap.timeline({
          scrollTrigger: {
            trigger: '.wwd-row--knotknex',
            start: 'top 78%',
            toggleActions: 'play none none reverse',
          },
          defaults: { ease: 'power3.out' },
        });
        knotTl
          .fromTo(
            '.wwd-row--knotknex .wwd-copy > *',
            { x: -28, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.72, stagger: 0.09 }
          )
          .fromTo(
            '.wwd-stage--knotknex',
            { clipPath: 'inset(8% 4% 8% 4% round 28px)', opacity: 0.85 },
            {
              clipPath: 'inset(0% 0% 0% 0% round 28px)',
              opacity: 1,
              duration: 1.0,
            },
            0.08
          )
          .fromTo(
            '.wwd-phone-frame',
            { y: 46, opacity: 0, scale: 0.94 },
            { y: 0, opacity: 1, scale: 1, duration: 0.95, ease: 'power3.out' },
            0.22
          )
          .fromTo(
            '.wwd-stage--knotknex .wwd-float-chip',
            { y: 18, opacity: 0, scale: 0.9 },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.62,
              stagger: 0.12,
              ease: 'back.out(1.6)',
            },
            0.46
          );

        gsap.to('.wwd-stage--knotknex .wwd-float-chip--1', {
          y: -6,
          duration: 3.4,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        });
        gsap.to('.wwd-stage--knotknex .wwd-float-chip--2', {
          y: 6,
          duration: 3.8,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        });

        gsap.fromTo(
          '.wwd-phone-wrap',
          { y: 14 },
          {
            y: -18,
            ease: 'none',
            scrollTrigger: {
              trigger: '.wwd-row--knotknex',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.2,
            },
          }
        );

        // D. MISSION & VISION — Keep exact previous alignment (desktop > 900px)
        // Moved into dedicated (min-width: 901px) matchMedia below to match CSS @media (max-width: 900px)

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
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.75, stagger: 0.1 }
          )
          .fromTo(
            '.home-supporters__logo-box',
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, stagger: 0.04 },
            0.22
          );
      });

      // D. MISSION & VISION — Match CSS breakpoint (900px) & exact previous alignment
      mm.add('(min-width: 901px)', () => {
        gsap.from('.home-mv__starburst', {
          scale: 0.88,
          opacity: 0,
          duration: 0.95,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.home-mv__stage',
            start: 'top 82%',
            once: true,
          },
        });
        gsap.from('.home-mv__note--left', {
          x: -44,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.home-mv__stage',
            start: 'top 78%',
            once: true,
          },
        });
        gsap.from('.home-mv__note--right', {
          x: 44,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.home-mv__stage',
            start: 'top 78%',
            once: true,
          },
        });
      });

      mm.add('(max-width: 900px)', () => {
        gsap.from('.home-mv__note--left, .home-mv__note--right', {
          y: 16,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.home-mv__stage',
            start: 'top 86%',
            once: true,
          },
        });
      });

      // -------------------------------------------------------------------
      // 3. MOBILE (< 768px) — Smooth Shorter-Distance Entrances, No Scrub
      // -------------------------------------------------------------------
      mm.add('(max-width: 767px)', () => {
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
          '.home-wwd__header, .wwd-row--vithara, .wwd-row--knotknex',
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.68,
            stagger: 0.14,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.home-what-we-do-wrap',
              start: 'top 86%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        gsap.fromTo(
          '.home-supporters__header > *, .home-supporters__marquee',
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

      {/* 3. About Nexyuga Innovations (Centered Header + 3 Alternating Cards) */}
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

            {/* Card 2: Featured Center Lime Card — Photo Top, Text Bottom */}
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

      {/* 5. What We Do — Editorial Ecosystem Product Showcase */}
      <section className="section home-what-we-do-wrap">
        <div className="container home-wwd">
          <div className="home-wwd__header">
            <div className="home-wwd__head-left">
              <PillBadge label="What we do" icon={<LightningBadgeIcon />} />
              <h2 className="home-wwd__title">
                Inclusive innovation built
                <br />
                for everyday independence.
              </h2>
            </div>

            <div className="home-wwd__head-right">
              <p className="home-wwd__lead">
                From tactile Braille learning tools to an inclusive digital
                community, our two flagship innovations work together to turn
                access into lasting independence.
              </p>
              <span className="home-wwd__meta">02 Flagship Innovations</span>
            </div>
          </div>

          <div className="home-wwd__rule" aria-hidden="true" />

          {/* Showcase 01: Vithara — Large Asymmetric Emerald Stage Left + Story Right */}
          <article className="wwd-row wwd-row--vithara">
            <div className="wwd-stage wwd-stage--vithara">
              <span className="wwd-stage__label">01 / Tactile + Audio</span>
              <div className="wwd-vithara-media">
                <SmartImage
                  src={WHAT_WE_DO_PRODUCTS[0].image}
                  alt={WHAT_WE_DO_PRODUCTS[0].imageLabel}
                  fallbackLabel={WHAT_WE_DO_PRODUCTS[0].imageLabel}
                  className="wwd-vithara-img"
                />
              </div>
              <div className="wwd-float-chip wwd-float-chip--vithara">
                <span className="wwd-chip-dot wwd-chip-dot--green" aria-hidden="true" />
                <span>{WHAT_WE_DO_PRODUCTS[0].badgeTop}</span>
              </div>
            </div>

            <div className="wwd-copy">
              <span className="wwd-eyebrow wwd-eyebrow--green">
                <span className="wwd-index">{WHAT_WE_DO_PRODUCTS[0].index}</span>
                {WHAT_WE_DO_PRODUCTS[0].category}
              </span>
              <h3 className="wwd-name">{WHAT_WE_DO_PRODUCTS[0].name}</h3>
              <p className="wwd-desc">{WHAT_WE_DO_PRODUCTS[0].desc}</p>
              <div className="wwd-tags">
                {WHAT_WE_DO_PRODUCTS[0].tags.map((tag) => (
                  <span key={tag} className="wwd-tag">
                    {tag}
                  </span>
                ))}
              </div>
              <button
                type="button"
                className="wwd-cta wwd-cta--green"
                onClick={() => onNavigate(WHAT_WE_DO_PRODUCTS[0].ctaRoute)}
              >
                <span>{WHAT_WE_DO_PRODUCTS[0].ctaLabel}</span>
                <span className="wwd-cta__icon" aria-hidden="true">
                  ↗
                </span>
              </button>
            </div>
          </article>

          {/* Subtle Ecosystem Bridge */}
          <div className="wwd-connector" aria-hidden="true">
            <span className="wwd-connector__line" />
            <span className="wwd-connector__pill">
              Two Innovations · One Inclusive Ecosystem
            </span>
            <span className="wwd-connector__line" />
          </div>

          {/* Showcase 02: KnotKnex — Story Left + Prominent Overlapping Phone Stage Right */}
          <article className="wwd-row wwd-row--knotknex">
            <div className="wwd-copy">
              <span className="wwd-eyebrow wwd-eyebrow--violet">
                <span className="wwd-index">{WHAT_WE_DO_PRODUCTS[1].index}</span>
                {WHAT_WE_DO_PRODUCTS[1].category}
              </span>
              <h3 className="wwd-name wwd-name--violet">
                {WHAT_WE_DO_PRODUCTS[1].name}
                <span className="wwd-name__dot" aria-hidden="true" />
              </h3>
              <p className="wwd-desc">{WHAT_WE_DO_PRODUCTS[1].desc}</p>
              <div className="wwd-tags">
                {WHAT_WE_DO_PRODUCTS[1].tags.map((tag) => (
                  <span key={tag} className="wwd-tag wwd-tag--violet">
                    {tag}
                  </span>
                ))}
              </div>
              <button
                type="button"
                className="wwd-cta wwd-cta--violet"
                onClick={() => onNavigate(WHAT_WE_DO_PRODUCTS[1].ctaRoute)}
              >
                <span>{WHAT_WE_DO_PRODUCTS[1].ctaLabel}</span>
                <span className="wwd-cta__icon" aria-hidden="true">
                  ↗
                </span>
              </button>
            </div>

            <div className="wwd-stage wwd-stage--knotknex">
              <span className="wwd-stage__label wwd-stage__label--dark">
                02 / Community Platform
              </span>
              <div className="wwd-phone-wrap">
                <div
                  className="wwd-phone-frame"
                  aria-label={WHAT_WE_DO_PRODUCTS[1].imageLabel}
                >
                  <span className="wwd-phone-island" aria-hidden="true" />
                  <div className="wwd-phone-screen">
                    <SmartImage
                      src={WHAT_WE_DO_PRODUCTS[1].image}
                      alt={WHAT_WE_DO_PRODUCTS[1].imageLabel}
                      fallbackLabel={WHAT_WE_DO_PRODUCTS[1].imageLabel}
                      className="wwd-phone-img"
                    />
                  </div>
                </div>
              </div>

              <div className="wwd-float-chip wwd-float-chip--1">
                <span className="wwd-chip-dot wwd-chip-dot--violet" aria-hidden="true" />
                <span>Stories &amp; Events</span>
              </div>
              <div className="wwd-float-chip wwd-float-chip--2">
                <span className="wwd-chip-dot wwd-chip-dot--green" aria-hidden="true" />
                <span>Careers &amp; Schemes</span>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* 7. Unified Our Mission & Vision */}
      <section className="home-mv">
        <div className="container home-mv__inner">
          <ScrollReveal className="home-mv__head" variant="up">
            <p className="home-mv__eyebrow">
              Empowering every ability{' '}
              <span className="home-mv__underline">with purpose</span> and innovation.
            </p>
            <h2 className="home-mv__title">Our Mission &amp; Vision</h2>
          </ScrollReveal>

          <ScrollReveal className="home-mv__stage" variant="scale" delay={80}>
            {/* Ribbon + End-Anchored Mission & Vision Cards */}
            <div className="home-mv__ribbon-wrap">
              <svg
                className="home-mv__ribbon"
                viewBox="0 0 1200 320"
                fill="none"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="mvRibbonCurve"
                    d="M120,255 C235,305 315,175 445,188 C550,198 585,152 655,126 C755,88 835,148 935,96 C995,65 1038,52 1080,65"
                  />
                </defs>
                <path
                  className="home-mv__ribbon-path"
                  d="M120,255 C235,305 315,175 445,188 C550,198 585,152 655,126 C755,88 835,148 935,96 C995,65 1038,52 1080,65"
                  stroke="#9FE870"
                  strokeWidth="56"
                  strokeLinecap="butt"
                />
                <text className="home-mv__ribbon-text" dy="7">
                  <textPath href="#mvRibbonCurve" startOffset="50%" textAnchor="middle">
                    Let&apos;s Make Change Together. &nbsp;•&nbsp; Inclusive Innovation For Every Ability. &nbsp;•&nbsp; Let&apos;s Make Change Together.
                    <animate
                      attributeName="startOffset"
                      values="42%;58%;42%"
                      dur="16s"
                      repeatCount="indefinite"
                      calcMode="spline"
                      keySplines="0.45 0 0.55 1; 0.45 0 0.55 1"
                    />
                  </textPath>
                </text>
              </svg>

              {/* Left White Vision Card — anchored at left end of ribbon */}
              <div className="home-mv__note home-mv__note--left">
                <span className="home-mv__note-icon" aria-hidden="true">
                  <StarburstBadge size={24} />
                </span>
                <span className="home-mv__note-label">Our Vision</span>
                <p className="home-mv__note-text">
                  We envision an inclusive society where accessible technology
                  empowers every ability without limitations.
                </p>
              </div>

              {/* Right White Mission Card — anchored at right end of ribbon */}
              <div className="home-mv__note home-mv__note--right">
                <span className="home-mv__note-icon" aria-hidden="true">
                  <StarburstBadge size={24} />
                </span>
                <span className="home-mv__note-label">Our Mission</span>
                <p className="home-mv__note-text">
                  Better opportunities begin with better solutions — we design
                  human-centred, affordable assistive products for daily independence.
                </p>
              </div>
            </div>

            {/* Center 6-Arm Starburst Photo Mask */}
            <div className="home-mv__starburst">
              <svg
                viewBox="0 0 280 280"
                className="home-mv__starburst-svg"
                role="img"
                aria-label="Inclusive education at Nexyuga"
              >
                <defs>
                  <clipPath id="mvStarburstClip">
                    <rect x="108" y="8" width="64" height="264" rx="6" />
                    <rect
                      x="108"
                      y="8"
                      width="64"
                      height="264"
                      rx="6"
                      transform="rotate(60 140 140)"
                    />
                    <rect
                      x="108"
                      y="8"
                      width="64"
                      height="264"
                      rx="6"
                      transform="rotate(120 140 140)"
                    />
                  </clipPath>
                </defs>
                <rect
                  width="280"
                  height="280"
                  fill="#173826"
                  clipPath="url(#mvStarburstClip)"
                />
                <image
                  href={ASSETS.journey.heroStory}
                  x="0"
                  y="0"
                  width="280"
                  height="280"
                  preserveAspectRatio="xMidYMid slice"
                  clipPath="url(#mvStarburstClip)"
                />
              </svg>
            </div>
          </ScrollReveal>

          <div className="home-mv__cta-wrap">
            <ActionButton
              label="Join the Mission, Partner With Us"
              variant="white"
              onClick={() => onNavigate('careers')}
            />
          </div>
        </div>
      </section>

      {/* 8. Our Supporters / Ecosystem */}
      <section className="home-supporters">
        <div className="container home-supporters__header">
          <PillBadge label="Our Ecosystem" icon={<LightningBadgeIcon />} />
          <h2 className="home-supporters__title">Our Supporters</h2>
          <p className="home-supporters__desc">
            Creating meaningful partnerships with leading institutions to
            empower abilities, inspire innovation, and build inclusive
            opportunities for everyone.
          </p>
        </div>

        <div className="home-supporters__marquee">
          <div className="home-supporters__track">
            {[...ASSETS.home.supporters, ...ASSETS.home.supporters].map((src, idx) => (
              <div
                key={`supporter-${idx}`}
                className="home-supporters__logo-box"
              >
                <img
                  src={src}
                  alt={`Nexyuga ecosystem supporter ${(idx % ASSETS.home.supporters.length) + 1}`}
                  style={{
                    maxHeight: '56px',
                    maxWidth: '150px',
                    width: 'auto',
                    height: 'auto',
                    objectFit: 'contain',
                  }}
                />
              </div>
            ))}
          </div>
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
