import { useEffect, useRef, useState } from 'react';
import ActionButton from '../../COMPONENTS/action_button';
import AwardsShowcase from '../../COMPONENTS/awards_showcase';
import { gsap, prefersReducedMotion } from '../../COMPONENTS/gsap_helpers';
import Marquee from '../../COMPONENTS/marquee';
import PillBadge from '../../COMPONENTS/pill_badge';
import ScrollReveal from '../../COMPONENTS/scroll_reveal';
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
  const timelineRef = useRef(null);
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);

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
    <div className="reveal our-journey-page">
      {/* Slide 1: Our Story Hero (Exact Reference Structure + Nexyuga Content) */}
      <section className="journey-hero journey-slide">
        <div className="journey-hero__shell">
          <div className="journey-hero__inner">
            {/* Inner lime-outlined header frame containing split headline + copy/CTA */}
            <div className="story-hero-header-frame">
              <div className="story-hero-head">
                <h1 className="story-hero-head__title">
                  It Started With a Need,
                  <br />
                  It Grew Into a Purpose.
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

              <div className="story-glass-card">
                <div className="story-glass-card__top">
                  <span className="story-glass-card__label">Learners we empower</span>
                  <span className="story-glass-card__val">21.5L+</span>
                </div>
                <div className="story-glass-card__progress">
                  <div className="story-glass-card__bar" aria-hidden="true">
                    <span className="story-glass-card__fill" style={{ width: '86%' }} />
                  </div>
                  <div className="story-glass-card__meta">
                    <span>1.39Cr+ PWD Community</span>
                    <span>100%</span>
                  </div>
                </div>
                <p className="story-glass-card__note">
                  Affordable, Accessible Learning Solutions
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 02: Our Beginning (2-Column Editorial Layout) */}
      <section className="journey-slide journey-beginning" id="our-beginning">
        <div className="container beginning-grid">
          {/* Left Column: Soft Rounded Card (#F3F4F3) */}
          <ScrollReveal className="beginning-card" variant="left">
            <span className="beginning-card__label">Our Beginning</span>
            <h2 className="beginning-card__title">
              A Need for Inclusion.
              <br />
              A Purpose for Innovation.
            </h2>

            <div className="beginning-card__media">
              <SmartImage
                src={ASSETS.home.aboutCards[1]}
                alt="Inclusive learning environment with teacher and student exploring Braille"
                className="beginning-card__img"
                fallbackLabel="Inclusive learning environment"
              />
              <div className="beginning-card__scrim" aria-hidden="true" />
              <div className="beginning-card__caption" aria-hidden="true">
                <span className="beginning-card__caption-title">
                  Designed around real everyday needs
                </span>
                <span className="beginning-card__caption-sub">
                  Co-created with learners, families &amp; educators
                </span>
              </div>
            </div>

            <div className="beginning-card__tags" aria-label="Core principles">
              <span className="beginning-card__tag beginning-card__tag--accent">
                Accessibility First
              </span>
              <span className="beginning-card__tag">Inclusive Innovation</span>
              <span className="beginning-card__tag">Equal Opportunities</span>
              <span className="beginning-card__tag">Empowerment</span>
            </div>
          </ScrollReveal>

          {/* Right Column: Open Editorial Narrative + Dual CTAs */}
          <ScrollReveal className="beginning-content" variant="right" delay={80}>
            <h2 className="beginning-content__title">
              Every Great Change Begins With Understanding.
            </h2>

            <div className="beginning-content__desc">
              <p>
                Nexyuga began with a belief that everyone deserves equal access
                to learning, opportunities, and independence.
              </p>
              <p>
                What started as a purpose to address everyday challenges faced
                by specially-abled individuals evolved into a journey of
                creating inclusive products, meaningful connections, and
                accessible opportunities.
              </p>
            </div>

            <div className="beginning-content__actions">
              <ActionButton
                label="Discover Our Story"
                variant="green"
                href="#journey-timeline"
                onClick={(e) => scrollToSection(e, 'journey-timeline')}
              />
            </div>
          </ScrollReveal>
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
            <ScrollReveal variant="up">
              <SectionHeader
                align="split"
                eyebrow="Recognised for Our Innovation"
                title="Achievements That Inspire Inclusive Change Everywhere"
                description="Every milestone celebrates our commitment to inclusive innovation, accessibility, and empowering diverse abilities through technology."
              />
            </ScrollReveal>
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
          <ScrollReveal className="beyond-grid__content" variant="left">
            <PillBadge label="Beyond the Recognition" />
            <h2 className="beyond-grid__title">
              Creating Impact Beyond Possibilities
            </h2>
            <p className="beyond-grid__desc">
              Bringing inclusive innovation to life through accessible products,
              meaningful experiences, and community-driven initiatives.
            </p>
          </ScrollReveal>
          <ScrollReveal
            className="beyond-grid__card"
            variant="right"
            delay={100}
            aria-label="Community impact visual"
          >
            <SmartImage
              src="/images/beyond_recognition.jpg"
              alt="Creating Impact Beyond Possibilities"
              className="beyond-grid__img"
              fallbackLabel="Add /images/beyond_recognition.jpg"
            />
          </ScrollReveal>
        </div>

        <div className="journey-cta-wrap">
          <div className="container">
            <ScrollReveal className="journey-cta" variant="scale">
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
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
