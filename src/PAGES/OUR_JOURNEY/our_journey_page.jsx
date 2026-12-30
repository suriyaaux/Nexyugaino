import { useEffect, useRef, useState } from 'react';
import ActionButton from '../../COMPONENTS/action_button';
import AwardsShowcase from '../../COMPONENTS/awards_showcase';
import {
  animateStatCounters,
  gsap,
  prefersReducedMotion,
  ScrollTrigger,
} from '../../COMPONENTS/gsap_helpers';
import Marquee from '../../COMPONENTS/marquee';
import PillBadge from '../../COMPONENTS/pill_badge';
import SectionHeader from '../../COMPONENTS/section_header';
import SmartImage from '../../COMPONENTS/smart_image';
import { ASSETS } from '../../DATA/assets';
import { TIMELINE_STEPS } from '../../DATA/journey_data';
import './our_journey_page.css';

function TimelineIllustration({ step }) {
  switch (step) {
    case '01':
      // The Beginning — rising spark/idea + sprouting leaf + subtle Braille dots
      return (
        <svg viewBox="0 0 220 76" fill="none" className="timeline-card__svg" aria-hidden="true">
          <ellipse cx="110" cy="64" rx="74" ry="8" fill="#e1f0da" />
          <path d="M58 64c12-16 32-24 52-24s40 8 52 24" fill="#d3e8c9" />
          {/* Soft radiating rays */}
          <path d="M110 8v7M82 18l5 5M138 18l-5 5M71 38h7M142 38h7" stroke="#96d35f" strokeWidth="2.2" strokeLinecap="round" />
          {/* Minimal bulb / spark of inclusive access */}
          <path
            d="M110 18c-9.5 0-17 7.4-17 16.6 0 6 3.2 11.3 8 14.3V53a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-4.1c4.8-3 8-8.3 8-14.3 0-9.2-7.5-16.6-17-16.6Z"
            fill="#2e5e3b"
          />
          <rect x="103" y="55" width="14" height="4.5" rx="2" fill="#173a25" />
          <rect x="105" y="60.5" width="10" height="3.2" rx="1.6" fill="#173a25" />
          {/* Sprouting leaf inside bulb */}
          <path d="M110 47V34" stroke="#a3e635" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M110 38c-5.5 0-8.5-3.5-8.5-8 4.8 0 8.5 3.2 8.5 8Z" fill="#a3e635" />
          <path d="M110 35c5 0 8-3 8-7.2-4.4 0-8 2.8-8 7.2Z" fill="#e6fee6" />
          {/* Subtle Braille 6-dot motif */}
          <circle cx="48" cy="30" r="2.6" fill="#2e5e3b" opacity="0.55" />
          <circle cx="48" cy="39" r="2.6" fill="#a3e635" />
          <circle cx="48" cy="48" r="2.6" fill="#2e5e3b" opacity="0.28" />
          <circle cx="57" cy="30" r="2.6" fill="#2e5e3b" opacity="0.28" />
          <circle cx="57" cy="39" r="2.6" fill="#2e5e3b" opacity="0.55" />
          <circle cx="57" cy="48" r="2.6" fill="#2e5e3b" opacity="0.28" />
          {/* Right floating seed dots */}
          <circle cx="168" cy="28" r="3" fill="#a3e635" opacity="0.9" />
          <circle cx="177" cy="41" r="2.2" fill="#2e5e3b" opacity="0.4" />
          <circle cx="162" cy="47" r="2.4" fill="#2e5e3b" opacity="0.65" />
        </svg>
      );

    case '02':
      // The Innovation — tactile Braille book + synchronized audio waveform
      return (
        <svg viewBox="0 0 220 76" fill="none" className="timeline-card__svg" aria-hidden="true">
          <ellipse cx="110" cy="65" rx="72" ry="7" fill="#e1f0da" />
          {/* Soft backing shape */}
          <rect x="44" y="13" width="132" height="48" rx="14" fill="#d9edd1" opacity="0.6" />
          {/* Open tactile book */}
          <path d="M58 21c0-2.8 2.2-5 5-5h47v43H63c-2.8 0-5-2.2-5-5V21Z" fill="#ffffff" stroke="#2e5e3b" strokeWidth="2.2" />
          <path d="M162 21c0-2.8-2.2-5-5-5h-47v43h47c2.8 0 5-2.2 5-5V21Z" fill="#2e5e3b" stroke="#2e5e3b" strokeWidth="2.2" />
          {/* Spine shadow */}
          <line x1="110" y1="16" x2="110" y2="59" stroke="#173a25" strokeWidth="2.4" />
          {/* Left page: raised Braille cells */}
          <circle cx="75" cy="28" r="2.8" fill="#2e5e3b" />
          <circle cx="85" cy="28" r="2.8" fill="#cfe2c6" />
          <circle cx="75" cy="37.5" r="2.8" fill="#a3e635" />
          <circle cx="85" cy="37.5" r="2.8" fill="#2e5e3b" />
          <circle cx="75" cy="47" r="2.8" fill="#cfe2c6" />
          <circle cx="85" cy="47" r="2.8" fill="#2e5e3b" />
          <rect x="94" y="26" width="8" height="3" rx="1.5" fill="#d6e5cf" />
          <rect x="94" y="36" width="8" height="3" rx="1.5" fill="#d6e5cf" />
          <rect x="94" y="46" width="8" height="3" rx="1.5" fill="#d6e5cf" />
          {/* Right page: synchronized audio waveform */}
          <rect x="122" y="33" width="4.5" height="9" rx="2.25" fill="#a3e635" />
          <rect x="130.5" y="26" width="4.5" height="23" rx="2.25" fill="#e6fee6" />
          <rect x="139" y="29" width="4.5" height="17" rx="2.25" fill="#a3e635" />
          <rect x="147.5" y="33" width="4.5" height="9" rx="2.25" fill="#e6fee6" />
          {/* Floating innovation sparkle */}
          <path d="M178 13l1.8 4.2 4.2 1.8-4.2 1.8-1.8 4.2-1.8-4.2-4.2-1.8 4.2-1.8 1.8-4.2Z" fill="#a3e635" />
          <circle cx="38" cy="24" r="2.5" fill="#2e5e3b" opacity="0.4" />
        </svg>
      );

    case '03':
      // Real-World Impact — connected people + expanding ripples + uplift growth bars
      return (
        <svg viewBox="0 0 220 76" fill="none" className="timeline-card__svg" aria-hidden="true">
          <ellipse cx="110" cy="65" rx="74" ry="7" fill="#e1f0da" />
          {/* Expanding impact ripple rings */}
          <circle cx="110" cy="39" r="31" stroke="#b9dda9" strokeWidth="1.6" strokeDasharray="4 4" />
          <circle cx="110" cy="39" r="22" fill="#d9edd1" opacity="0.7" />
          {/* Left rising growth bars */}
          <rect x="44" y="47" width="8" height="14" rx="2.5" fill="#b7d8aa" />
          <rect x="55" y="39" width="8" height="22" rx="2.5" fill="#6ca06e" />
          {/* Right person */}
          <circle cx="122" cy="28" r="6" fill="#2e5e3b" />
          <path d="M111 55c0-6.5 4.8-11 11-11s11 4.5 11 11v3h-22v-3Z" fill="#2e5e3b" />
          {/* Left person */}
          <circle cx="97" cy="30" r="5.5" fill="#173a25" />
          <path d="M87 55c0-5.8 4.4-10 10-10s10 4.2 10 10v3H87v-3Z" fill="#173a25" />
          {/* Uplifting heart/spark badge above */}
          <circle cx="110" cy="14" r="7" fill="#a3e635" />
          <path
            d="M110 17.5s-3.6-2.1-3.6-4.2c0-1.1.8-1.9 1.8-1.9.7 0 1.3.4 1.8 1 .5-.6 1.1-1 1.8-1 1 0 1.8.8 1.8 1.9 0 2.1-3.6 4.2-3.6 4.2Z"
            fill="#173a25"
          />
          {/* Right rising accent bars */}
          <rect x="157" y="38" width="8" height="23" rx="2.5" fill="#a3e635" />
          <rect x="168" y="29" width="8" height="32" rx="2.5" fill="#2e5e3b" />
        </svg>
      );

    case '04':
    default:
      // Growing the Ecosystem — hub & partner network + rising horizon arc
      return (
        <svg viewBox="0 0 220 76" fill="none" className="timeline-card__svg" aria-hidden="true">
          <ellipse cx="110" cy="66" rx="76" ry="6.5" fill="#e1f0da" />
          {/* Orbit / horizon arc */}
          <path d="M40 54c18-28 45-42 70-42s52 14 70 42" stroke="#b9dda9" strokeWidth="1.8" strokeDasharray="4 4" />
          {/* Connection lines */}
          <path d="M110 38L68 25M110 38L58 51M110 38L152 24M110 38L164 51M110 38L110 15" stroke="#2e5e3b" strokeWidth="2" opacity="0.45" strokeLinecap="round" />
          {/* Partner outer nodes */}
          <circle cx="68" cy="25" r="7" fill="#ffffff" stroke="#2e5e3b" strokeWidth="2.2" />
          <circle cx="68" cy="25" r="2.6" fill="#a3e635" />
          <circle cx="58" cy="51" r="6" fill="#a3e635" />
          <circle cx="152" cy="24" r="7" fill="#2e5e3b" />
          <circle cx="152" cy="24" r="2.5" fill="#a3e635" />
          <circle cx="164" cy="51" r="6" fill="#ffffff" stroke="#2e5e3b" strokeWidth="2.2" />
          <circle cx="110" cy="14" r="5.5" fill="#a3e635" stroke="#ffffff" strokeWidth="1.8" />
          {/* Central Nexyuga hub */}
          <circle cx="110" cy="39" r="14" fill="#173a25" />
          <circle cx="110" cy="39" r="8" fill="#a3e635" />
          <path d="M107.2 39.2l2 2 4-4.2" stroke="#173a25" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          {/* Tiny twinkling dots */}
          <circle cx="42" cy="34" r="2.2" fill="#2e5e3b" opacity="0.35" />
          <circle cx="179" cy="31" r="2.4" fill="#a3e635" />
        </svg>
      );
  }
}

export default function OurJourneyPage({ onNavigate }) {
  const pageRef = useRef(null);
  const timelineRef = useRef(null);
  const heroStatsRef = useRef(null);
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    let refreshTimer;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // -------------------------------------------------------------------
      // 1. OUR STORY HERO — Coordinated Entrance Timeline
      // -------------------------------------------------------------------
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      heroTl
        .fromTo(
          '.story-hero-header-frame',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.75 }
        )
        .fromTo(
          '.oj-hero-line-inner',
          { yPercent: 110, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.85, stagger: 0.14 },
          0.12
        )
        .fromTo(
          '.story-hero-head__desc',
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.72, ease: 'power2.out' },
          0.38
        )
        .fromTo(
          '.story-hero-head__right > a, .story-hero-head__right > button',
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65 },
          0.52
        )
        .fromTo(
          '.story-hero-banner',
          {
            clipPath: 'inset(8% 3% 8% 3% round 26px)',
            opacity: 0.85,
          },
          {
            clipPath: 'inset(0% 0% 0% 0% round 24px)',
            opacity: 1,
            duration: 1.1,
            ease: 'power3.out',
          },
          0.26
        )
        .fromTo(
          '.story-glass-card',
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, ease: 'power2.out' },
          0.72
        )
        .fromTo(
          '.story-glass-card__fill',
          { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, duration: 0.9, ease: 'power2.out' },
          0.86
        );

      let cleanupStats;
      if (heroStatsRef.current) {
        cleanupStats = animateStatCounters(heroStatsRef.current, '.story-glass-card__val');
      }

      // -------------------------------------------------------------------
      // 2. DESKTOP (>= 768px) — Scroll-Linked Depth, Clip-Path & Staggers
      // -------------------------------------------------------------------
      mm.add('(min-width: 768px)', () => {
        // Subtle parallax on hero banner photo (overscaled to prevent edge gaps)
        gsap.fromTo(
          '.story-hero-banner__img',
          { yPercent: -3, scale: 1.09 },
          {
            yPercent: 3,
            scale: 1.09,
            ease: 'none',
            scrollTrigger: {
              trigger: '.journey-hero',
              start: 'top top',
              end: 'bottom top',
              scrub: 1.2,
            },
          }
        );

        // Our Beginning — Split header + 3-column clip-path tile reveals
        const begTl = gsap.timeline({
          scrollTrigger: {
            trigger: '#our-beginning',
            start: 'top 78%',
            toggleActions: 'play none none reverse',
          },
          defaults: { ease: 'power3.out' },
        });
        begTl
          .fromTo(
            '.beginning-head__title',
            { y: 28, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8 }
          )
          .fromTo(
            '.beginning-head__right > *',
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.72, stagger: 0.14 },
            0.16
          )
          .fromTo(
            '.beginning-tile--photo',
            { clipPath: 'inset(100% 0% 0% 0% round 22px)', opacity: 0.9 },
            {
              clipPath: 'inset(0% 0% 0% 0% round 22px)',
              opacity: 1,
              duration: 1.05,
              stagger: 0.16,
            },
            0.28
          )
          .fromTo(
            '.beginning-tile--dark',
            { y: 34, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.85 },
            0.46
          );

        // Timeline Band — subtle background curve drift + heading/carousel entrance
        gsap.fromTo(
          '.timeline-band__curve',
          { y: -22 },
          {
            y: 22,
            ease: 'none',
            scrollTrigger: {
              trigger: '#journey-timeline',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.3,
            },
          }
        );

        const tlBandTl = gsap.timeline({
          scrollTrigger: {
            trigger: '#journey-timeline',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
          defaults: { ease: 'power3.out' },
        });
        tlBandTl
          .fromTo(
            '.tl-carousel-head__title',
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8 }
          )
          .fromTo(
            '.tl-carousel',
            { y: 28, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.85 },
            0.16
          );

        // Recognised for Our Innovation heading
        gsap.fromTo(
          '.journey-recognised-head .container > *',
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.journey-recognised-head',
              start: 'top 84%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        // Beyond the Recognition — opposite text & clip-path photo + subtle parallax
        const beyondTl = gsap.timeline({
          scrollTrigger: {
            trigger: '.beyond-grid',
            start: 'top 78%',
            toggleActions: 'play none none reverse',
          },
          defaults: { ease: 'power3.out' },
        });
        beyondTl
          .fromTo(
            '.beyond-grid__content > *',
            { x: -32, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.8, stagger: 0.14 }
          )
          .fromTo(
            '.beyond-grid__card',
            { clipPath: 'inset(0% 100% 0% 0% round 20px)', scale: 1.04 },
            {
              clipPath: 'inset(0% 0% 0% 0% round 20px)',
              scale: 1,
              duration: 1.1,
              ease: 'power3.out',
            },
            0.18
          );

        gsap.fromTo(
          '.beyond-grid__img',
          { yPercent: -4, scale: 1.12 },
          {
            yPercent: 4,
            scale: 1.12,
            ease: 'none',
            scrollTrigger: {
              trigger: '.beyond-grid',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.2,
            },
          }
        );

        // The Journey Continues CTA — smooth rise, wave reveal & sequential text
        const ctaTl = gsap.timeline({
          scrollTrigger: {
            trigger: '.journey-cta-wrap',
            start: 'top 84%',
            toggleActions: 'play none none reverse',
          },
          defaults: { ease: 'power3.out' },
        });
        ctaTl
          .fromTo(
            '.journey-cta',
            { y: 36, scale: 0.96, opacity: 0 },
            { y: 0, scale: 1, opacity: 1, duration: 0.85 }
          )
          .fromTo(
            '.journey-cta__cloud',
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.9, ease: 'power2.out' },
            0.18
          )
          .fromTo(
            '.journey-cta__title, .journey-cta__sub, .journey-cta__action',
            { y: 18, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, stagger: 0.12 },
            0.24
          );
      });

      // -------------------------------------------------------------------
      // 3. MOBILE (< 768px) — Lightweight Reveals, Zero Parallax Scrub
      // -------------------------------------------------------------------
      mm.add('(max-width: 767px)', () => {
        gsap.fromTo(
          '.beginning-head__title, .beginning-head__right > *, .beginning-tile',
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '#our-beginning',
              start: 'top 86%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        gsap.fromTo(
          '.tl-carousel-head__title, .tl-carousel',
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '#journey-timeline',
              start: 'top 86%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        gsap.fromTo(
          '.journey-recognised-head .container > *',
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.journey-recognised-head',
              start: 'top 88%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        gsap.fromTo(
          '.beyond-grid__content > *, .beyond-grid__card',
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.beyond-grid',
              start: 'top 86%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        gsap.fromTo(
          '.journey-cta',
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.journey-cta-wrap',
              start: 'top 88%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });

      refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 250);

      return () => {
        window.clearTimeout(refreshTimer);
        cleanupStats?.();
        mm.revert();
      };
    }, pageRef);

    return () => {
      window.clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    if (prefersReducedMotion() || isCarouselPaused) return undefined;
    const timer = window.setInterval(() => {
      setActiveStepIdx((prev) => (prev + 1) % TIMELINE_STEPS.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [isCarouselPaused]);

  const handlePrevStep = () => {
    setActiveStepIdx(
      (prev) => (prev - 1 + TIMELINE_STEPS.length) % TIMELINE_STEPS.length
    );
  };

  const handleNextStep = () => {
    setActiveStepIdx((prev) => (prev + 1) % TIMELINE_STEPS.length);
  };

  const getRelativeOffset = (idx) => {
    const total = TIMELINE_STEPS.length;
    let diff = idx - activeStepIdx;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const scrollToSection = (e, targetId) => {
    e.preventDefault();
    const target = document.getElementById(targetId);
    if (!target) return;

    const navOffset =
      parseFloat(
        window.getComputedStyle(document.documentElement).getPropertyValue('--navbar-height')
      ) || 100;
    const endY = Math.max(
      0,
      target.getBoundingClientRect().top + window.scrollY - navOffset + 8
    );

    window.scrollTo({
      top: endY,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  };

  const handleExploreJourney = (e) => scrollToSection(e, 'journey-timeline');

  return (
    <div className="reveal our-journey-page" ref={pageRef}>
      {/* Slide 1: Our Story Hero (Exact Reference Structure + Nexyuga Content) */}
      <section className="journey-hero journey-slide">
        <div className="journey-hero__shell">
          <div className="journey-hero__inner">
            {/* Inner lime-outlined header frame containing split headline + copy/CTA */}
            <div className="story-hero-header-frame">
              <div className="story-hero-head">
                <h1 className="story-hero-head__title">
                  <span className="oj-hero-line">
                    <span className="oj-hero-line-inner">
                      It Started With a Need,
                    </span>
                  </span>
                  <span className="oj-hero-line">
                    <span className="oj-hero-line-inner">
                      It Grew Into a Purpose.
                    </span>
                  </span>
                </h1>

                <div className="story-hero-head__right">
                  <p className="story-hero-head__desc">
                    Nexyuga began with a belief that every child deserves equal
                    access to education and independence.
                  </p>
                  <ActionButton
                    label="Explore Our Journey"
                    variant="white"
                    href="#journey-timeline"
                    onClick={handleExploreJourney}
                  />
                </div>
              </div>
            </div>

            {/* Large Rounded Full-Width Hero Photo Banner + Frosted Stat Card */}
            <div className="story-hero-banner">
              <SmartImage
                src="/images/our_story_photo.jpg"
                alt="Smiling children of diverse abilities walking and laughing together outdoors"
                loading="eager"
                className="story-hero-banner__img"
                fallbackLabel="Add /images/our_story_photo.jpg"
              />
              <div className="story-hero-banner__scrim" aria-hidden="true" />

              <div className="story-glass-card" ref={heroStatsRef}>
                <div className="story-glass-card__top">
                  <span className="story-glass-card__label">Community united at Vyuga</span>
                  <span className="story-glass-card__val">500+</span>
                </div>
                <div className="story-glass-card__progress">
                  <div className="story-glass-card__bar" aria-hidden="true">
                    <span className="story-glass-card__fill" style={{ width: '80%' }} />
                  </div>
                  <div className="story-glass-card__meta">
                    <span>Differently-abled participants</span>
                    <span>80%</span>
                  </div>
                </div>
                <p className="story-glass-card__note">
                  7 Recognitions · 45+ Teams · 2 Products
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 02: Our Beginning (Editorial Split Header + 3-Card Row) */}
      <section className="journey-slide journey-beginning" id="our-beginning">
        <div className="container beginning-wrap">
          {/* Top Split Header Row */}
          <div className="beginning-head">
            <h2 className="beginning-head__title">
              Every Great Change
              <br />
              Begins With
              <br />
              Understanding.
            </h2>

            <div className="beginning-head__right">
              <p className="beginning-head__desc">
                Nexyuga began with a belief that everyone deserves equal access
                to learning, opportunities, and independence—turning everyday
                challenges into inclusive products and meaningful connections.
              </p>
              <ActionButton
                label="Discover Our Story"
                variant="green"
                href="#journey-timeline"
                onClick={(e) => scrollToSection(e, 'journey-timeline')}
              />
            </div>
          </div>

          {/* Bottom 3-Column Feature Cards Row */}
          <div className="beginning-cards">
            <div className="beginning-tile beginning-tile--photo">
              <SmartImage
                src={ASSETS.home.aboutCards[1]}
                alt="Teacher and student exploring inclusive Braille learning together"
                className="beginning-tile__img"
                fallbackLabel="Inclusive Learning"
              />
              <div className="beginning-tile__scrim" aria-hidden="true" />
              <span className="beginning-tile__label">Inclusive Learning</span>
            </div>

            <div className="beginning-tile beginning-tile--photo">
              <SmartImage
                src={ASSETS.home.aboutCards[0]}
                alt="Accessible learning workshop empowering diverse learners"
                className="beginning-tile__img beginning-tile__img--center"
                fallbackLabel="Assistive Innovation"
              />
              <div className="beginning-tile__scrim" aria-hidden="true" />
              <span className="beginning-tile__label">Assistive Innovation</span>
            </div>

            <a
              href="#journey-timeline"
              className="beginning-tile beginning-tile--dark"
              onClick={(e) => scrollToSection(e, 'journey-timeline')}
            >
              <p className="beginning-tile__statement">
                A Need for Inclusion.
                <br />
                A Purpose for Innovation.
              </p>
              <span className="beginning-tile__link">
                <span>Learn More</span>
                <span className="beginning-tile__arrow" aria-hidden="true">
                  →
                </span>
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Slide 2: 4-Column Timeline + Marquee + Recognised for Our Innovation Title */}
      <section className="journey-slide journey-slide--timeline">
        <div className="timeline-band-group">
          <div className="timeline-band" id="journey-timeline" ref={timelineRef}>
            <svg
              className="timeline-band__curve"
              viewBox="0 0 1080 357"
              preserveAspectRatio="xMidYMid slice"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M-30,115 C70,45 145,-10 185,20 C235,58 175,380 235,385 C295,390 285,35 355,28 C425,22 415,380 495,385 C565,390 555,25 620,25 C685,25 690,380 785,385 C875,390 895,20 970,15 C1025,12 1065,110 1110,220"
                stroke="rgba(0, 15, 4, 0.38)"
                strokeWidth="94"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className="container timeline-band__inner">
              <div className="tl-carousel-head">
                <h2 className="tl-carousel-head__title">
                  From a Spark.
                  <br />
                  To Lasting Impact.
                </h2>
              </div>

              <div
                className="tl-carousel"
                onMouseEnter={() => setIsCarouselPaused(true)}
                onMouseLeave={() => setIsCarouselPaused(false)}
                onFocus={() => setIsCarouselPaused(true)}
                onBlur={() => setIsCarouselPaused(false)}
              >
                <div className="tl-carousel__stage">
                  {TIMELINE_STEPS.map((step, idx) => {
                    const offset = getRelativeOffset(idx);
                    const positionClass =
                      offset === 0
                        ? 'is-center'
                        : offset === -1
                        ? 'is-prev'
                        : offset === 1
                        ? 'is-next'
                        : 'is-hidden';

                    return (
                      <article
                        key={step.number}
                        className={`tl-carousel__card ${positionClass}`}
                        aria-hidden={offset !== 0}
                        onClick={() => {
                          if (offset !== 0) setActiveStepIdx(idx);
                        }}
                      >
                        <div className="tl-carousel__meta">
                          <span className="tl-carousel__num">{step.number}</span>
                          <span className="tl-carousel__tag">{step.tag}</span>
                        </div>
                        <div className="tl-carousel__media" aria-hidden="true">
                          <TimelineIllustration step={step.number} />
                        </div>
                        <h3 className="tl-carousel__title">{step.title}</h3>
                        <p className="tl-carousel__desc">{step.description}</p>
                      </article>
                    );
                  })}
                </div>

                <div className="tl-carousel__controls">
                  <button
                    type="button"
                    className="tl-carousel__arrow"
                    onClick={handlePrevStep}
                    aria-label="Previous milestone"
                  >
                    ←
                  </button>
                  <div className="tl-carousel__dots" role="tablist" aria-label="Journey stages">
                    {TIMELINE_STEPS.map((step, idx) => (
                      <button
                        key={`dot-${step.number}`}
                        type="button"
                        role="tab"
                        aria-selected={idx === activeStepIdx}
                        aria-label={`Show ${step.title}`}
                        className={`tl-carousel__dot ${
                          idx === activeStepIdx ? 'tl-carousel__dot--active' : ''
                        }`}
                        onClick={() => setActiveStepIdx(idx)}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    className="tl-carousel__arrow"
                    onClick={handleNextStep}
                    aria-label="Next milestone"
                  >
                    →
                  </button>
                </div>
              </div>
            </div>
          </div>

          <Marquee />
        </div>

        <div className="journey-recognised-head">
          <div className="container">
            <SectionHeader
              align="split"
              eyebrow="Recognised for Our Innovation"
              title="Achievements That Inspire Inclusive Change Everywhere"
              description="Every milestone celebrates our commitment to inclusive innovation, accessibility, and empowering diverse abilities through technology."
            />
          </div>
        </div>
      </section>

      {/* Slide 3: Our Journey Path Full-Screen Image */}
      <section className="journey-slide journey-slide--path" id="journey-milestones">
        <AwardsShowcase />
      </section>

      {/* Slide 4: Beyond the Recognition + The Journey Continues */}
      <section className="journey-slide journey-slide--beyond">
        <div className="container beyond-grid">
          <div className="beyond-grid__content">
            <PillBadge label="Beyond the Recognition" />
            <h2 className="beyond-grid__title">
              Creating Impact Beyond Possibilities
            </h2>
            <p className="beyond-grid__desc">
              Bringing inclusive innovation to life through accessible products,
              meaningful experiences, and community-driven initiatives.
            </p>
          </div>
          <div
            className="beyond-grid__card"
            aria-label="Community impact visual"
          >
            <SmartImage
              src="/images/beyond_recognition.jpg"
              alt="Creating Impact Beyond Possibilities"
              className="beyond-grid__img"
              fallbackLabel="Add /images/beyond_recognition.jpg"
            />
          </div>
        </div>

        <div className="journey-cta-wrap">
          <div className="container">
            <div className="journey-cta">
              <div className="journey-cta__text">
                <h2 className="journey-cta__title">The Journey Continues...</h2>
                <p className="journey-cta__sub">
                  Together, we are building a world where every ability has the
                  opportunity to thrive.
                </p>
              </div>
              <div className="journey-cta__action">
                <ActionButton
                  label="Be Part of Our Mission"
                  variant="white"
                  onClick={() => onNavigate('events')}
                />
              </div>
              <svg
                className="journey-cta__cloud"
                viewBox="0 0 800 60"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M0,60 L0,46 C22,38 42,36 62,42 C88,20 116,10 150,14 C178,17 196,28 214,34 C244,18 272,16 300,22 C326,27 344,35 362,38 C394,26 424,22 456,28 C482,33 502,41 522,46 C554,24 584,18 614,22 C638,25 654,35 670,42 C698,24 726,20 752,26 C774,31 788,42 800,52 L800,60 Z"
                  fill="var(--bg-page, #fdfdfd)"
                />
              </svg>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
