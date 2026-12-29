import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '../../COMPONENTS/gsap_helpers';
import PillBadge from '../../COMPONENTS/pill_badge';
import ProductContactForm from '../../COMPONENTS/product_contact_form';
import ScrollReveal from '../../COMPONENTS/scroll_reveal';
import SmartImage from '../../COMPONENTS/smart_image';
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
  { id: 'kk-about', label: 'About' },
  { id: 'kk-opportunities', label: 'Opportunities' },
  { id: 'kk-organisations', label: 'Organisations' },
  { id: 'kk-community', label: 'Community' },
  { id: 'kk-faq', label: 'FAQ' },
  { id: 'product-contact', label: 'Contact' },
];

function FeatureIcon({ id }) {
  switch (id) {
    case 'connect':
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case 'share':
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 2l2.4 5.2L20 9.6l-5.6 2.4L12 17.2 9.6 12 4 9.6l5.6-2.4L12 2Z" />
        </svg>
      );
    case 'discover':
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <polygon points="16.2 7.8 14.1 14.1 7.8 16.2 9.9 9.9 16.2 7.8" />
        </svg>
      );
    default:
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
        </svg>
      );
  }
}

export default function ProductTwoPage() {
  const [scrollPct, setScrollPct] = useState(0);
  const [activeSec, setActiveSec] = useState(0);
  const [activeFeature, setActiveFeature] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const features = WHAT_YOU_CAN_DO_CONTENT.features;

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
    if (prefersReducedMotion() || isPaused) return undefined;
    const timer = window.setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % features.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [isPaused, features.length]);

  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
  };

  const getOffset = (idx) => {
    const total = features.length;
    let diff = idx - activeFeature;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <div className="reveal kk-page">
      {/* Top Scroll Progress Hairline */}
      <div
        className="kk-progress"
        style={{ width: `${scrollPct}%` }}
        aria-hidden="true"
      />

      {/* Right Quick-Jump Section Rail (desktop) */}
      <nav className="kk-rail" aria-label="KnotKnex sections">
        {SECTIONS.map((sec, idx) => (
          <button
            key={sec.id}
            type="button"
            title={sec.label}
            aria-label={`Jump to ${sec.label}`}
            aria-current={idx === activeSec ? 'true' : undefined}
            className={`kk-rail__dot ${idx === activeSec ? 'kk-rail__dot--active' : ''}`}
            onClick={() => scrollToId(sec.id)}
          />
        ))}
      </nav>

      {/* 1. Hero Section */}
      <section className="kk-hero" id="kk-hero">
        <div className="container kk-hero__inner">
          <div className="kk-hero__brand">
            <img
              src="/knotnex/images/knotnex-logo.png"
              alt="KnotKnex logo"
              className="kk-hero__logo"
            />
            <span className="kk-hero__eyebrow">{HERO_CONTENT.eyebrow}</span>
          </div>

          <h1 className="kk-hero__title">
            {HERO_CONTENT.headlinePrefix}
            <br />
            <span>{HERO_CONTENT.headlineAccent}</span>
          </h1>

          <p className="kk-hero__desc">{HERO_CONTENT.description}</p>

          <div className="kk-hero__actions">
            <button
              type="button"
              className="kk-btn kk-btn--dark"
              onClick={() => scrollToId('product-contact')}
            >
              <span>{HERO_CONTENT.primaryCta}</span>
              <span aria-hidden="true">→</span>
            </button>
            <button
              type="button"
              className="kk-btn kk-btn--ghost"
              onClick={() => scrollToId('kk-features')}
            >
              {HERO_CONTENT.secondaryCta}
            </button>
          </div>

          <div className="kk-hero__stage">
            <article className="kk-hero__float kk-hero__float--left">
              <span className="kk-hero__float-icon">
                <FeatureIcon id="connect" />
              </span>
              <h3>Connect</h3>
              <p>Build meaningful connections with people and communities.</p>
            </article>

            <div className="kk-phone" aria-label="KnotKnex app preview">
              <span className="kk-phone__island" aria-hidden="true" />
              <div className="kk-phone__screen">
                <SmartImage
                  src="/images/home_wwd_knotknex_app.jpg"
                  alt="KnotKnex mobile app onboarding screen"
                  fallbackLabel="KnotKnex App"
                  className="kk-phone__img"
                  loading="eager"
                />
              </div>
            </div>

            <article className="kk-hero__float kk-hero__float--right kk-hero__float--dark">
              <span className="kk-hero__float-icon">
                <FeatureIcon id="participate" />
              </span>
              <h3>Participate</h3>
              <p>Take part in inclusive events, careers, and government schemes.</p>
            </article>
          </div>
        </div>

        <div className="kk-strip" aria-label="Core KnotKnex ecosystem areas">
          <div className="container kk-strip__row">
            {HERO_CONTENT.stripItems.map((item) => (
              <span key={item} className="kk-strip__item">
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Signature Spotlight Carousel (Calendly-style animation) */}
      <section className="kk-spotlight" id="kk-features">
        <div className="container">
          <div className="kk-spotlight__head">
            <span className="kk-spotlight__eyebrow">{WHAT_YOU_CAN_DO_CONTENT.eyebrow}</span>
            <h2 className="kk-spotlight__title">
              {WHAT_YOU_CAN_DO_CONTENT.headlineLead}{' '}
              <span>{WHAT_YOU_CAN_DO_CONTENT.headlineAccent}</span>
            </h2>
            <p className="kk-spotlight__desc">{WHAT_YOU_CAN_DO_CONTENT.description}</p>
          </div>

          <div
            className="kk-carousel"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
          >
            <div className="kk-carousel__stage">
              {features.map((feat, idx) => {
                const offset = getOffset(idx);
                const posClass =
                  offset === 0
                    ? 'is-center'
                    : offset === -1
                    ? 'is-prev'
                    : offset === 1
                    ? 'is-next'
                    : 'is-hidden';

                return (
                  <article
                    key={feat.id}
                    className={`kk-carousel__card ${posClass}`}
                    aria-hidden={offset !== 0}
                    onClick={() => {
                      if (offset !== 0) setActiveFeature(idx);
                    }}
                  >
                    <span className="kk-carousel__step">
                      {String(idx + 1).padStart(2, '0')} / {String(features.length).padStart(2, '0')}
                    </span>
                    <span className="kk-carousel__icon">
                      <FeatureIcon id={feat.id} />
                    </span>
                    <h3>{feat.title}</h3>
                    <p>{feat.summary}</p>
                  </article>
                );
              })}
            </div>

            <div className="kk-carousel__controls">
              <button
                type="button"
                className="kk-carousel__arrow"
                aria-label="Previous feature"
                onClick={() =>
                  setActiveFeature((prev) => (prev - 1 + features.length) % features.length)
                }
              >
                ←
              </button>
              <div className="kk-carousel__dots" role="tablist" aria-label="KnotKnex features">
                {features.map((feat, idx) => (
                  <button
                    key={`dot-${feat.id}`}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeFeature}
                    aria-label={`Show ${feat.title}`}
                    className={`kk-carousel__dot ${
                      idx === activeFeature ? 'kk-carousel__dot--active' : ''
                    }`}
                    onClick={() => setActiveFeature(idx)}
                  />
                ))}
              </div>
              <button
                type="button"
                className="kk-carousel__arrow"
                aria-label="Next feature"
                onClick={() => setActiveFeature((prev) => (prev + 1) % features.length)}
              >
                →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. About KnotKnex */}
      <section className="kk-section" id="kk-about">
        <div className="container">
          <ScrollReveal className="kk-head" variant="up">
            <PillBadge label={ABOUT_CONTENT.eyebrow} />
            <h2 className="kk-title">
              {ABOUT_CONTENT.headlineLead} <span>{ABOUT_CONTENT.headlineAccent}</span>
            </h2>
            <p className="kk-desc">{ABOUT_CONTENT.description}</p>
          </ScrollReveal>

          <div className="kk-about-grid">
            {ABOUT_CONTENT.cards.map((card, idx) => (
              <ScrollReveal
                key={card.title}
                className="kk-about-card"
                variant="up"
                delay={idx * 90}
              >
                <div className="kk-about-card__media">
                  <SmartImage
                    src={
                      idx === 0
                        ? '/knotnex/images/hero-character.png'
                        : '/knotnex/images/hero-app-phone.png'
                    }
                    alt={card.title}
                    fallbackLabel={card.title}
                    className="kk-about-card__img"
                  />
                </div>
                <div className="kk-about-card__body">
                  <h3 className="kk-about-card__title">{card.title}</h3>
                  <p className="kk-about-card__desc">{card.description}</p>
                  <button
                    type="button"
                    className="kk-btn kk-btn--dark"
                    onClick={() =>
                      scrollToId(idx === 0 ? 'product-contact' : 'kk-opportunities')
                    }
                  >
                    <span>{card.ctaLabel}</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Explore Opportunities */}
      <section className="kk-section kk-section--soft" id="kk-opportunities">
        <div className="container">
          <ScrollReveal className="kk-head" variant="up">
            <PillBadge label={OPPORTUNITIES_CONTENT.eyebrow} />
            <h2 className="kk-title">
              {OPPORTUNITIES_CONTENT.headlineLead}{' '}
              <span>{OPPORTUNITIES_CONTENT.headlineAccent}</span>
            </h2>
            <p className="kk-desc">{OPPORTUNITIES_CONTENT.description}</p>
          </ScrollReveal>

          <div className="kk-opps-grid">
            {OPPORTUNITIES_CONTENT.rows.map((row, idx) => (
              <ScrollReveal
                key={row.id}
                className={`kk-opp-card ${row.darkBand ? 'kk-opp-card--dark' : ''}`}
                variant="up"
                delay={idx * 80}
              >
                <span className="kk-opp-card__tag">{row.tag}</span>
                <h3 className="kk-opp-card__title">{row.title}</h3>
                <p className="kk-opp-card__desc">{row.description}</p>
                <ul className="kk-opp-card__list">
                  {row.bullets.map((bullet) => (
                    <li key={bullet}>
                      <span className="kk-opp-card__bullet" aria-hidden="true">
                        •
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                {row.externalNote && (
                  <p className="kk-opp-card__note">{row.externalNote}</p>
                )}
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. For Organisations */}
      <section className="kk-section" id="kk-organisations">
        <div className="container kk-orgs">
          <div>
            <div className="kk-head kk-head--left">
              <PillBadge label={ORGANISATIONS_CONTENT.eyebrow} />
              <h2 className="kk-title">
                {ORGANISATIONS_CONTENT.headlineLead}{' '}
                <span>{ORGANISATIONS_CONTENT.headlineAccent}</span>
              </h2>
              <p className="kk-desc">{ORGANISATIONS_CONTENT.description}</p>
            </div>

            <div className="kk-orgs__steps">
              {ORGANISATIONS_CONTENT.steps.map((step) => (
                <article key={step.step} className="kk-org-step">
                  <span className="kk-org-step__num">{step.step}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.detail}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <ScrollReveal className="kk-orgs__panel" variant="right">
            <span className="kk-orgs__panel-badge">
              {ORGANISATIONS_CONTENT.banner.eyebrow}
            </span>
            <h3>{ORGANISATIONS_CONTENT.banner.title}</h3>
            <p>{ORGANISATIONS_CONTENT.banner.description}</p>
            <button
              type="button"
              className="kk-btn kk-btn--lime"
              onClick={() => scrollToId('product-contact')}
            >
              <span>{ORGANISATIONS_CONTENT.ctaLabel}</span>
              <span aria-hidden="true">→</span>
            </button>
          </ScrollReveal>
        </div>
      </section>

      {/* 6. Community Impact */}
      <section className="kk-section kk-section--soft" id="kk-community">
        <div className="container">
          <ScrollReveal className="kk-head" variant="up">
            <PillBadge label={COMMUNITY_CONTENT.eyebrow} />
            <h2 className="kk-title">
              {COMMUNITY_CONTENT.headlineLead}{' '}
              <span>{COMMUNITY_CONTENT.headlineAccent}</span>
            </h2>
            <p className="kk-desc">{COMMUNITY_CONTENT.description}</p>
          </ScrollReveal>

          <div className="kk-comm-grid">
            {COMMUNITY_CONTENT.highlights.map((item, idx) => (
              <ScrollReveal
                key={item.title}
                className="kk-comm-card"
                variant="up"
                delay={idx * 80}
              >
                <span className="kk-comm-card__tag">{item.tag}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ Accordion */}
      <section className="kk-section" id="kk-faq">
        <div className="container kk-faq-grid">
          <div className="kk-head kk-head--left">
            <PillBadge label={FAQ_CONTENT.eyebrow} />
            <h2 className="kk-title">
              {FAQ_CONTENT.headlineLead} <span>{FAQ_CONTENT.headlineAccent}</span>
            </h2>
            <p className="kk-desc">{FAQ_CONTENT.description}</p>
            <button
              type="button"
              className="kk-btn kk-btn--dark"
              onClick={() => scrollToId('product-contact')}
            >
              <span>{FAQ_CONTENT.ctaLabel}</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>

          <div className="kk-faq-list">
            {FAQ_CONTENT.items.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.question}
                  className={`kk-faq-item ${isOpen ? 'kk-faq-item--open' : ''}`}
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
      </section>

      {/* 8. Shared Contact Form */}
      <ProductContactForm defaultProduct="knotknex" />
    </div>
  );
}
