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
    name: 'Vithara',
    desc: 'Tactile Braille and synchronized audio resources built to support independent education, confidence, and everyday growth.',
    ctaLabel: 'Vithara',
    ctaRoute: 'products',
    image: '/images/home_wwd_vithara.jpg',
    imageLabel: 'Vithara tactile Braille & audio learning illustration',
  },
  {
    id: 'knotknex',
    name: 'KnotKnex',
    desc: 'An accessible digital platform connecting specially-abled individuals, families, educators, and innovators for shared growth.',
    ctaLabel: 'KnotKnex',
    ctaRoute: 'product-2',
    image: '/images/home_wwd_knotknex_app.jpg',
    imageLabel: 'KnotKnex mobile app preview inside iPhone',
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

        // B. ABOUT US — Badge, Heading, Left/Stagger Images, Description, Cards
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
            '.home-about__tagline',
            { y: 18, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.65 }
          )
          .fromTo(
            '.home-about__tagline-line',
            { scaleX: 0 },
            {
              scaleX: 1,
              transformOrigin: 'left center',
              duration: 0.85,
              ease: 'power2.out',
            },
            0.05
          )
          .fromTo(
            '.home-about__eyebrow-col',
            { x: -24, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.7 },
            0.12
          )
          .fromTo(
            '.home-about__statement',
            { y: 26, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8 },
            0.18
          )
          .fromTo(
            '.home-about__statement-desc, .home-about__learn-btn',
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, stagger: 0.14 },
            0.3
          );

        const aboutBentoTl = gsap.timeline({
          scrollTrigger: {
            trigger: '.home-about__bento',
            start: 'top 84%',
            toggleActions: 'play none none reverse',
          },
          defaults: { ease: 'power3.out' },
        });
        aboutBentoTl
          .fromTo(
            '.home-about__bento > :nth-child(1)',
            { x: -48, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.95 }
          )
          .fromTo(
            '.home-about__bento > :nth-child(2)',
            { y: 32, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8 },
            0.14
          )
          .fromTo(
            '.home-about__bento > :nth-child(3)',
            { y: 38, opacity: 0, scale: 0.96 },
            { y: 0, opacity: 1, scale: 1, duration: 0.95 },
            0.26
          )
          .fromTo(
            '.home-about__bento > :nth-child(4)',
            { x: 38, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.8 },
            0.38
          );

        // C. WHAT WE DO — Heading Reveal, Clip-Path Media Reveal, Stagger Cards & Parallax
        const wwdTl = gsap.timeline({
          scrollTrigger: {
            trigger: '.home-what-we-do-wrap',
            start: 'top 78%',
            toggleActions: 'play none none reverse',
          },
          defaults: { ease: 'power3.out' },
        });
        wwdTl
          .fromTo(
            '.home-wwd__header > *',
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, stagger: 0.12 }
          )
          .fromTo(
            '.home-wwd__card',
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.85, stagger: 0.16 },
            0.18
          )
          .fromTo(
            '.home-wwd__card-title, .home-wwd__card-desc, .home-wwd__cta',
            { y: 18, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.65, stagger: 0.08 },
            0.32
          )
          .fromTo(
            '.home-wwd__media, .home-wwd__phone',
            { clipPath: 'inset(100% 0% 0% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1.1,
              stagger: 0.16,
              ease: 'power3.out',
            },
            0.36
          );

        gsap.to('.home-wwd__visual-wrap', {
          y: -16,
          ease: 'none',
          scrollTrigger: {
            trigger: '.home-what-we-do-wrap',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
          },
        });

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
          '.home-wwd__header > *, .home-wwd__card',
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.home-what-we-do-wrap',
              start: 'top 84%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        gsap.fromTo(
          '.home-wwd__media, .home-wwd__phone',
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.9,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.home-wwd__grid',
              start: 'top 84%',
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

      // 4. Stat counters (run once on viewport entry across all viewports)
      if (statsRef.current) {
        animateStatCounters(statsRef.current, '.home-about__bento-val');
      }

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

      {/* 3. About Nexyuga Innovations */}
      <section className="section home-about-section">
        <div className="container home-about">
          {/* Top Row: Embossed Section Tagline */}
          <div className="home-about__tagline-row">
            <span className="home-about__tagline">
              <span className="home-about__tagline-dot" aria-hidden="true" />
              <span className="home-about__tagline-label">About Us</span>
            </span>
            <span className="home-about__tagline-line" aria-hidden="true" />
          </div>

          {/* Middle Row: Left Eyebrow + Right Editorial Statement */}
          <div className="home-about__split">
            <div className="home-about__eyebrow-col">
              <span className="home-about__eyebrow-dot" aria-hidden="true" />
              <span className="home-about__eyebrow-text">Who We Are at Nexyuga</span>
            </div>

            <div className="home-about__statement-col">
              <h2 className="home-about__statement">
                Empowering Inclusive Futures with Accessible Innovation
              </h2>
              <p className="home-about__statement-desc">
                Nexyuga builds human-centred assistive solutions so
                specially-abled individuals can navigate daily life, participate
                fully, and live independently—turning everyday barriers into
                meaningful possibilities.
              </p>
              <button
                type="button"
                className="home-about__learn-btn"
                onClick={() => onNavigate('our-journey')}
              >
                Learn More
              </button>
            </div>
          </div>

          {/* Bottom Row: 4-Column Alternating Photo & Stat Bento Grid */}
          <div className="home-about__bento" ref={statsRef}>
            <div className="home-about__bento-photo">
              <SmartImage
                src={ASSETS.home.aboutCards[0]}
                alt="Accessible learning workshop"
                fallbackLabel="About Photo 1"
                className="home-about__bento-img"
              />
            </div>

            <div className="home-about__bento-card home-about__bento-card--light">
              <div className="home-about__bento-head">
                <span className="home-about__bento-val">1.39Cr+</span>
                <button
                  type="button"
                  className="home-about__bento-arrow"
                  aria-label="Explore products"
                  onClick={() => onNavigate('products')}
                >
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
              <div className="home-about__bento-body">
                <h3 className="home-about__bento-title">Lives in Focus</h3>
                <p className="home-about__bento-desc">
                  Creating accessible tools that support specially-abled
                  individuals across daily living, work, and community life.
                </p>
              </div>
            </div>

            <div className="home-about__bento-photo">
              <SmartImage
                src={ASSETS.home.aboutCards[1]}
                alt="Inclusive innovation showcase"
                fallbackLabel="About Photo 2"
                className="home-about__bento-img"
              />
            </div>

            <div className="home-about__bento-card home-about__bento-card--lime">
              <div className="home-about__bento-head">
                <span className="home-about__bento-val">100%</span>
                <button
                  type="button"
                  className="home-about__bento-arrow"
                  aria-label="Explore our journey"
                  onClick={() => onNavigate('our-journey')}
                >
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
              <div className="home-about__bento-body">
                <h3 className="home-about__bento-title">Human-Centred Design</h3>
                <p className="home-about__bento-desc">
                  Co-created with specially-abled individuals, families, and
                  partners for real everyday dignity and independence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. What We Do */}
      <section className="section home-what-we-do-wrap">
        <div className="container home-wwd">
          <ScrollReveal className="home-wwd__header" variant="up">
            <PillBadge label="What we do" icon={<LightningBadgeIcon />} />
            <h2 className="home-wwd__title">
              Inclusive innovation built
              <br />
              for everyday independence.
            </h2>
          </ScrollReveal>

          <div className="home-wwd__grid">
            {WHAT_WE_DO_PRODUCTS.map((product) => (
              <ScrollReveal
                key={product.id}
                className="home-wwd__card"
                variant="up"
              >
                <div className="home-wwd__card-top">
                  <h3 className="home-wwd__card-title">{product.name}</h3>
                  <p className="home-wwd__card-desc">{product.desc}</p>
                  <button
                    type="button"
                    className="home-wwd__cta"
                    onClick={() => onNavigate(product.ctaRoute)}
                  >
                    <span>{product.ctaLabel}</span>
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                      className="home-wwd__cta-arrow"
                    >
                      <path
                        d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>

                <div className="home-wwd__visual-wrap">
                  {product.isPhoneMockup ? (
                    <div className="home-wwd__phone" aria-label={product.imageLabel}>
                      <span className="home-wwd__phone-island" aria-hidden="true" />
                      <div className="home-wwd__phone-screen">
                        <SmartImage
                          src={product.image}
                          alt={product.imageLabel}
                          fallbackLabel={product.imageLabel}
                          className="home-wwd__phone-img"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="home-wwd__media">
                      <SmartImage
                        src={product.image}
                        alt={product.imageLabel}
                        fallbackLabel={product.imageLabel}
                        className="home-wwd__img"
                      />
                    </div>
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>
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
