import { useEffect, useRef } from 'react';
import ActionButton from '../../COMPONENTS/action_button';
import {
  gsap,
  prefersReducedMotion,
  ScrollTrigger,
} from '../../COMPONENTS/gsap_helpers';
import ProductContactForm from '../../COMPONENTS/product_contact_form';
import './product_two_page.css';

// Replace with the live Google Play URL once published
const PLAY_STORE_URL = '';

const QUICK_STEPS = [
  {
    num: '01',
    title: 'Install',
    desc: 'Download KnotKnex on Android in seconds.',
  },
  {
    num: '02',
    title: 'Pick Interests',
    desc: 'Choose events, jobs, stories, or schemes.',
  },
  {
    num: '03',
    title: 'Connect',
    desc: 'Join circles, share craft, and RSVP live.',
  },
];

function GooglePlayBadge({ onClick }) {
  const content = (
    <>
      <svg width="20" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M3.6 2.3C3.2 2.7 3 3.3 3 4.1V19.9C3 20.7 3.2 21.3 3.6 21.7L3.8 21.8L13.1 12.5V12.2V12L3.8 2.2L3.6 2.3Z" fill="#32BBFF" />
        <path d="M16.2 15.6L13.1 12.5V12.2V12L16.2 8.9L16.4 9L20 11.1C21 11.7 21 12.7 20 13.3L16.4 15.4L16.2 15.6Z" fill="#FFCE00" />
        <path d="M16.4 15.4L13.1 12.2L3.6 21.7C4 22.1 4.6 22.1 5.4 21.7L16.4 15.4Z" fill="#F14336" />
        <path d="M16.4 9L5.4 2.7C4.6 2.3 4 2.3 3.6 2.7L13.1 12.2L16.4 9Z" fill="#00D95F" />
      </svg>
      <span className="kx2-store-badge__text">
        <small>{PLAY_STORE_URL ? 'GET IT ON' : 'EARLY ACCESS ON'}</small>
        <strong>Google Play</strong>
      </span>
    </>
  );

  if (PLAY_STORE_URL) {
    return (
      <a
        href={PLAY_STORE_URL}
        target="_blank"
        rel="noreferrer"
        className="kx2-store-badge"
      >
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className="kx2-store-badge">
      {content}
    </button>
  );
}

function MiniIcon({ name, size = 14 }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '2',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  };

  if (name === 'check') {
    return (
      <svg {...common}>
        <polyline points="20 6 9 17 4 12" />
      </svg>
    );
  }
  if (name === 'calendar') {
    return (
      <svg {...common}>
        <rect x="3" y="4" width="18" height="18" rx="3" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </svg>
    );
  }
  if (name === 'briefcase') {
    return (
      <svg {...common}>
        <rect x="2" y="7" width="20" height="14" rx="2.5" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      </svg>
    );
  }
  if (name === 'heart') {
    return (
      <svg {...common}>
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

export default function ProductTwoPage() {
  const pageRef = useRef(null);

  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    let refreshTimer;
    const ctx = gsap.context(() => {
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      heroTl
        .fromTo(
          '.kx2-hero__eyebrow, .kx2-hero__title, .kx2-hero__sub, .kx2-hero__actions',
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, stagger: 0.08 }
        )
        .fromTo(
          '.kx2-hero__phone',
          { y: 36, opacity: 0, scale: 0.96 },
          { y: 0, opacity: 1, scale: 1, duration: 0.85 },
          0.18
        )
        .fromTo(
          '.kx2-float-ui',
          { y: 14, opacity: 0, scale: 0.94 },
          { y: 0, opacity: 1, scale: 1, duration: 0.58, stagger: 0.09 },
          0.38
        );

      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px)', () => {
        gsap.utils.toArray('.kx2-reveal').forEach((el) => {
          gsap.fromTo(
            el,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.68,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 86%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        });
      });

      refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 240);
    }, pageRef);

    return () => {
      window.clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, []);

  return (
    <div className="kx2-page" ref={pageRef}>
      {/* =================================================================
          1. APP INSTALL HERO — Focused Product Showcase
         ================================================================= */}
      <section className="kx2-hero" id="kk-hero" aria-labelledby="kx2-hero-title">
        <div className="container kx2-hero__inner">
          <span className="kx2-hero__eyebrow">KnotKnex Mobile App</span>

          <h1 className="kx2-hero__title" id="kx2-hero-title">
            Your Community.
            <br />
            In Your Pocket.
          </h1>

          <p className="kx2-hero__sub">
            Connect, RSVP to accessible events, and apply to inclusive roles —
            all in one app.
          </p>

          <div className="kx2-hero__actions">
            <ActionButton
              label="Install KnotKnex"
              variant="green"
              className="kx2-btn-purple"
              onClick={() => scrollToId('kk-download')}
            />
            <ActionButton
              label="See what's inside"
              variant="white"
              className="kx2-btn-white"
              onClick={() => scrollToId('kk-inside')}
            />
          </div>

          {/* Conceptual Floating UI Craft Stage */}
          <div className="kx2-hero__stage">
            <div className="kx2-hero__phone">
              <img
                src="/knotnex/images/hero-app-phone.png"
                alt="KnotKnex mobile app home screen preview"
                width="290"
                height="590"
                loading="eager"
              />
            </div>

            {/* Conceptual Event Notification Card */}
            <div className="kx2-float-ui kx2-float-card fl-left-top" aria-hidden="true">
              <span className="kx2-float-icon">
                <MiniIcon name="calendar" size={14} />
              </span>
              <div>
                <strong>Vyuga Carnival</strong>
                <small>Accessible · RSVP Open</small>
              </div>
            </div>

            {/* Conceptual Trust Pill */}
            <div className="kx2-float-ui kx2-float-pill fl-left-bot" aria-hidden="true">
              <span className="kx2-check-dot">
                <MiniIcon name="check" size={11} />
              </span>
              <span>45+ Partner Hubs</span>
            </div>

            {/* Conceptual Role Match Card */}
            <div className="kx2-float-ui kx2-float-card fl-right-top" aria-hidden="true">
              <span className="kx2-float-icon is-dark">
                <MiniIcon name="briefcase" size={14} />
              </span>
              <div>
                <strong>Inclusive Role</strong>
                <small>UI Intern · Hybrid</small>
              </div>
            </div>

            {/* Conceptual Access Pill */}
            <div className="kx2-float-ui kx2-float-pill fl-right-bot" aria-hidden="true">
              <span className="kx2-check-dot">
                <MiniIcon name="shield" size={11} />
              </span>
              <span>Verified Schemes</span>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          2. INSIDE THE APP — 4 Conceptual UI Craft Cards (Short Copy)
         ================================================================= */}
      <section className="kx2-section" id="kk-inside" aria-labelledby="kx2-inside-title">
        <div className="container">
          <div className="kx2-head kx2-reveal">
            <h2 className="kx2-h2" id="kx2-inside-title">
              Made for Everyday Use
            </h2>
            <p className="kx2-sub">Everything inclusive — one tap away.</p>
          </div>

          <div className="kx2-showcase kx2-reveal">
            {/* 01: Conceptual Feed UI */}
            <article className="kx2-ui-card">
              <div className="kx2-ui-card__head">
                <h3>Community Feed</h3>
                <p>Share wins. Connect with peers who get you.</p>
              </div>
              <div className="kx2-mock-feed" aria-hidden="true">
                <div className="kx2-mock-feed__row">
                  <img src="/images/testimonial_akshay.jpg" alt="" />
                  <div>
                    <strong>Akshay · Creator</strong>
                    <small>Shared a new tactile design guide</small>
                  </div>
                </div>
                <div className="kx2-mock-feed__meta">
                  <span>
                    <MiniIcon name="heart" size={12} /> 128
                  </span>
                  <span className="kx2-mini-chip">View Post</span>
                </div>
              </div>
            </article>

            {/* 02: Conceptual Event Ticket UI */}
            <article className="kx2-ui-card">
              <div className="kx2-ui-card__head">
                <h3>Inclusive Events</h3>
                <p>Accessible workshops. RSVP in two taps.</p>
              </div>
              <div className="kx2-mock-event" aria-hidden="true">
                <div className="kx2-mock-date">
                  <strong>18</strong>
                  <small>JAN</small>
                </div>
                <div className="kx2-mock-event__info">
                  <strong>Ability Carnival</strong>
                  <small>Ramp + Sign Support</small>
                </div>
                <span className="kx2-mini-pill">Going ✓</span>
              </div>
            </article>

            {/* 03: Conceptual Job Alert UI (Flat Deep Purple) */}
            <article className="kx2-ui-card kx2-ui-card--dark">
              <div className="kx2-ui-card__head">
                <h3>Verified Careers</h3>
                <p>Inclusive roles from committed employers.</p>
              </div>
              <div className="kx2-mock-job" aria-hidden="true">
                <div>
                  <strong>Product Support Intern</strong>
                  <small>Remote · Flexible Hours</small>
                </div>
                <span className="kx2-apply-pill">Apply</span>
              </div>
            </article>

            {/* 04: Conceptual Schemes Checklist UI */}
            <article className="kx2-ui-card">
              <div className="kx2-ui-card__head">
                <h3>Schemes in Plain Words</h3>
                <p>Clear eligibility. Direct official links.</p>
              </div>
              <div className="kx2-mock-list" aria-hidden="true">
                <div>
                  <span>Disability Scholarship</span>
                  <small>Open</small>
                </div>
                <div>
                  <span>Assistive Device Aid</span>
                  <small>Verified</small>
                </div>
                <div>
                  <span>Skill Grant Guide</span>
                  <small>Ready</small>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* =================================================================
          3. COMPACT 3-TAP ONBOARDING STRIP
         ================================================================= */}
      <section className="kx2-steps-band" id="kk-steps" aria-labelledby="kx2-steps-title">
        <div className="container">
          <div className="kx2-head kx2-head--tight kx2-reveal">
            <h2 className="kx2-h2" id="kx2-steps-title">
              Ready in 3 Taps
            </h2>
          </div>

          <div className="kx2-steps-row kx2-reveal">
            {QUICK_STEPS.map((step) => (
              <div key={step.num} className="kx2-step-chip">
                <span className="kx2-step-chip__num">{step.num}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          4. PRIMARY APP INSTALL BANNER (Flat #160B3B + Real Scannable QR)
         ================================================================= */}
      <section className="kx2-section kx2-download-wrap" id="kk-download" aria-labelledby="kx2-dl-title">
        <div className="container">
          <div className="kx2-download kx2-reveal">
            <div className="kx2-download__copy">
              <span className="kx2-download__eyebrow">Install Now</span>
              <h2 id="kx2-dl-title">Get KnotKnex on Your Phone</h2>
              <p>
                One app for inclusive events, talent, jobs, and verified support.
              </p>
              <GooglePlayBadge onClick={() => scrollToId('product-contact')} />
              {!PLAY_STORE_URL && (
                <small className="kx2-download__note">
                  Tap above to request early Android access.
                </small>
              )}
            </div>

            <div className="kx2-download__qr" aria-label="Scan QR code to visit Nexyuga Innovations">
              <img
                src="/images/knotknex_qr.svg"
                alt="Scannable QR code for Nexyuga Innovations"
                width="104"
                height="104"
                className="kx2-download__qr-img"
              />
              <span>Scan to Visit</span>
            </div>

            <div className="kx2-download__phone">
              <img
                src="/knotnex/images/hero-app-phone.png"
                alt="KnotKnex mobile app preview"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          5. CONTACT / EARLY ACCESS FORM
         ================================================================= */}
      <div className="kk-contact-band">
        <ProductContactForm defaultProduct="knotknex" />
      </div>
    </div>
  );
}
