import { useEffect, useRef, useState } from 'react';
import ActionButton from '../../COMPONENTS/action_button';
import {
  animateStatCounters,
  gsap,
  prefersReducedMotion,
} from '../../COMPONENTS/gsap_helpers';
import {
  BookOpenIcon,
  BrailleIcon,
  CalendarIcon,
  CameraIcon,
  CompassIcon,
  CpuChipIcon,
  HandshakeIcon,
  HeadphonesIcon,
  PeopleGroupIcon,
  RoadPathIcon,
  StarburstDecor,
  TrophyIcon,
} from '../../COMPONENTS/icons';
import Marquee from '../../COMPONENTS/marquee';
import PillBadge from '../../COMPONENTS/pill_badge';
import ScrollReveal from '../../COMPONENTS/scroll_reveal';
import SectionHeader from '../../COMPONENTS/section_header';
import SmartImage from '../../COMPONENTS/smart_image';
import { ASSETS } from '../../DATA/assets';
import {
  CARNIVAL_GALLERY,
  GLIMPSE_PHOTOS,
  IMPACT_PILLARS,
  VITHARA_FEATURES,
  VYUGA_STATS,
} from '../../DATA/events_data';
import './events_page.css';

const VITHARA_ICONS = {
  tactile: BookOpenIcon,
  braille: BrailleIcon,
  audio: HeadphonesIcon,
  independent: CompassIcon,
};

const IMPACT_ICONS = {
  inclusion: TrophyIcon,
  innovation: CpuChipIcon,
  'independent-education': BookOpenIcon,
};

const IMPACT_IMAGES = {
  inclusion: {
    src: '/images/impact_inclusion.jpg',
    alt: 'Diverse performers joyfully dancing and celebrating together on stage at the Vyuga Ability Carnival',
    pos: 'center center',
  },
  innovation: {
    src: '/images/impact_innovation.jpg',
    alt: 'Student innovation team presenting an assistive technology solution with laptop and projector at Vyuga',
    pos: 'center 25%',
  },
  'independent-education': {
    src: '/images/impact_independent_education.jpg',
    alt: 'Visually impaired learner exploring an open spiral-bound Braille book independently at Vyuga',
    pos: 'center center',
  },
};

const TESTIMONIALS = [
  {
    id: 'librarian-chetna',
    name: 'Librarian',
    role: 'Chetna Trust',
    initials: 'CT',
    avatar: '/images/testimonial_librarian.jpg',
    quote:
      'As a librarian, I’m amazed — these tactile books make reading more inclusive and joyful for all learners. It will help our children a lot.',
  },
  {
    id: 'dr-tk-bansal',
    name: 'Dr. T K Bansal',
    role: 'Trustee & Founder, Blind to Visionaries Trust',
    initials: 'TB',
    avatar: '/images/testimonial_bansal.jpg',
    quote:
      'Out of scale 10, I’ll give 11 — it’s that impactful! I love this product.',
  },
  {
    id: 'kaviraj-prithvi',
    name: 'Kaviraj Prithvi',
    role: 'Founder, Udot',
    initials: 'KP',
    avatar: '/images/testimonial_kaviraj.jpg',
    quote:
      'This will help children learn easily — such a nice product!',
  },
  {
    id: 'akshay-saxena',
    name: 'Akshay Saxena',
    role: 'Co-Founder, Avanti Fellows',
    initials: 'AS',
    avatar: '/images/testimonial_akshay.jpg',
    quote:
      'I see how this can bridge gaps in access and empower every child to learn.',
  },
  {
    id: 'dr-suman-jinger',
    name: 'Dr. Suman Jinger',
    role: 'Founder & Director, Nurturing Tatvas Agrocare Pvt. Ltd.',
    initials: 'SJ',
    avatar: '/images/testimonial_suman.jpg',
    quote:
      'A brilliant idea that makes inclusive education a reality.',
  },
  {
    id: 'menaga',
    name: 'Menaga',
    role: 'Psychologist, Agam Wellness Center',
    initials: 'MN',
    avatar: '/images/testimonial_menaga.jpg',
    quote:
      'This is what true inclusive education really means — a great product!',
  },
  {
    id: 'phalgun-nagendran',
    name: 'Phalgun Nagendran',
    role: 'HR Leader, Renault Nissan Tech & Business Center India',
    initials: 'PN',
    avatar: '/images/testimonial_phalgun.jpg',
    quote:
      'Wow, this is such a cool product.',
  },
];

export default function EventsPage({ onNavigate }) {
  const heroImages = [
    '/images/events_background.svg',
    '/images/events_background.svg',
  ];
  const statsRef = useRef(null);
  const impactHoverTimerRef = useRef(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [isTestimonialPaused, setIsTestimonialPaused] = useState(false);
  const [activeImpact, setActiveImpact] = useState('independent-education');

  const scheduleImpact = (id) => {
    window.clearTimeout(impactHoverTimerRef.current);
    impactHoverTimerRef.current = window.setTimeout(() => {
      setActiveImpact(id);
    }, 55);
  };

  const selectImpactNow = (id) => {
    window.clearTimeout(impactHoverTimerRef.current);
    setActiveImpact(id);
  };

  useEffect(() => () => window.clearTimeout(impactHoverTimerRef.current), []);

  const currentTestimonial = TESTIMONIALS[activeTestimonial];

  useEffect(() => {
    if (prefersReducedMotion() || isTestimonialPaused) return undefined;
    const timer = window.setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 7200);
    return () => window.clearInterval(timer);
  }, [isTestimonialPaused]);

  useEffect(() => {
    if (prefersReducedMotion() || !statsRef.current) return undefined;
    const ctx = gsap.context(() => {
      animateStatCounters(statsRef.current, '.stats-bar__value');
    }, statsRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="reveal">
      {/* Slide 1: Hero + Marquee */}
      <div className="events-slide events-slide--hero">
        <section className="events-hero">
        <div className="events-hero__bg-strip" aria-hidden="true">
          <div className="events-hero__bg-track">
            {heroImages.map((src, idx) => (
              <div className="events-hero__bg-track-item" key={`${src}-${idx}`}>
                <SmartImage src={src} alt="" loading="eager" />
              </div>
            ))}
          </div>
        </div>
        <div className="events-hero__overlay" aria-hidden="true" />

        <div className="events-hero__content">
          <div className="events-hero__logo-box">
            <SmartImage
              src={ASSETS.brand.vyugaLogo}
              alt="VYUGA logo"
              loading="eager"
              fallbackLabel="Add /images/vyuga-logo.png"
            />
          </div>
          <h1 className="events-hero__title">
            Where Every Ability
            <br />
            Finds Its Stage.
          </h1>
          <p className="events-hero__desc">
            VYUGA gathered people with disabilities, creators, learners and
            communities to recognise talents, promote inclusive innovation and
            open doors to opportunities that create lasting impact today.
          </p>
          <ActionButton
            label="Explore Vyuga"
            variant="green"
            href="#ability-carnival"
          />
        </div>
      </section>

        {/* Marquee */}
        <Marquee />
      </div>

      {/* Slide 2: The Ability Carnival */}
      <section className="events-section events-slide events-slide--carnival" id="ability-carnival">
        <div className="container">
          <ScrollReveal variant="up">
            <SectionHeader
              align="split"
              eyebrow="The Ability Carnival"
              eyebrowIcon={
                <div style={{ width: 68, height: 20, borderRadius: 4, overflow: 'hidden' }}>
                  <SmartImage
                    src={ASSETS.brand.vyugaBadgeMini}
                    alt=""
                    fallbackLabel="VYUGA"
                  />
                </div>
              }
              title={
                <>
                  Talent Exists Everywhere.
                  <br />
                  Opportunities Should Too.
                </>
              }
              description="Vyuga brought people together to celebrate talent, share ideas, and create inclusive opportunities."
            />
          </ScrollReveal>

          <div className="carnival-gallery">
            {CARNIVAL_GALLERY.map((item, idx) => (
              <ScrollReveal
                className="carnival-gallery__item"
                key={item.id}
                variant="up"
                delay={idx * 90}
                tabIndex={0}
              >
                <SmartImage
                  src={item.src}
                  alt={item.alt}
                  fallbackLabel={item.src}
                />
                <div className="carnival-gallery__overlay">
                  <h3 className="carnival-gallery__title">{item.title}</h3>
                  <p className="carnival-gallery__desc">{item.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div
            className="stats-bar"
            ref={statsRef}
            aria-label="Vyuga event impact statistics"
          >
            {VYUGA_STATS.map((stat) => (
              <div className="stats-bar__item" key={stat.label}>
                <span className="stats-bar__value">{stat.value}</span>
                <span className="stats-bar__label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Slide 3: Our Sponsors */}
      <section className="events-section events-slide events-slide--sponsors">
        <div className="container sponsors-wrap">
          <div className="sponsors-top-bars" aria-hidden="true">
            <span className="sponsors-top-bars__sm" />
            <span className="sponsors-top-bars__lg" />
          </div>

          <div className="sponsors-bottom-star" aria-hidden="true">
            <StarburstDecor size={72} color="#164021" />
          </div>

          <div className="sponsors-card">
            <div className="sponsors-card__blob" aria-hidden="true" />
            <div className="sponsors-card__lead">
              <div className="sponsors-card__date">
                <CalendarIcon size={16} color="#2E5E3B" />
                <span>25.06.2026</span>
              </div>
              <div className="sponsors-card__heading-row">
                <span className="sponsors-card__brand">VYUGA</span>
                <h2 className="sponsors-card__title">Ability Carnival &apos;26</h2>
              </div>
              <p className="sponsors-card__sub">
                We extend our heartfelt gratitude to our sponsors for supporting
                Vyuga and making this celebration of talent and inclusion
                possible.
              </p>
            </div>

            <div className="sponsors-card__right">
              <ActionButton
                label="Our Sponsors"
                variant="white"
                icon={<HandshakeIcon size={16} color="#FEFEFE" />}
                onClick={() => onNavigate('our-journey')}
              />
              <div className="sponsors-card__logos">
                <SmartImage
                  src={ASSETS.events.sponsorGroup}
                  alt="Vyuga Ability Carnival Sponsors"
                  className="sponsors-card__logos-img"
                  fallbackLabel="Add /images/events_sponsor.svg"
                />
              </div>
            </div>

            <svg
              className="sponsors-card__wave"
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
      </section>

      {/* Slide 4: A Step Towards Inclusion / Introduced Vithara */}
      <section className="events-section vithara-section events-slide events-slide--vithara">
        <div className="container vithara-section__inner">
          <div className="vithara-grid">
            <img
              src={ASSETS.events.vitharaCurve}
              alt=""
              className="vithara-section__curve"
              aria-hidden="true"
            />
            <ScrollReveal className="vithara-grid__content" variant="left">
              <PillBadge label="A Step Towards Inclusion" />
              <h2 className="vithara-grid__title">
                A New Chapter in Accessible Education.
              </h2>
              <p className="vithara-grid__serif">Introduced Vithara.</p>
              <p className="vithara-grid__desc">
                Without accessible learning resources, visually impaired children
                struggle to learn independently.
              </p>
              <ActionButton
                label="Explore Vithara"
                variant="green"
                onClick={() => onNavigate('our-journey')}
              />
            </ScrollReveal>

            <ScrollReveal className="vithara-grid__visual" variant="right" delay={100}>
              <SmartImage
                src={ASSETS.events.vitharaPreview}
                alt="Vithara accessible learning preview"
                fallbackLabel="Add /images/vithara-preview.jpg"
              />
            </ScrollReveal>

            <img
              src={ASSETS.events.vitharaBookDecor}
              alt=""
              className="vithara-grid__book"
              aria-hidden="true"
            />
          </div>

          <div className="vithara-features-row">
            <div className="vithara-features">
              {VITHARA_FEATURES.map((feat) => {
                const IconComp = VITHARA_ICONS[feat.id] || BookOpenIcon;
                return (
                  <div className="vithara-feature-card" key={feat.id}>
                    <div className="vithara-feature-card__icon" aria-hidden="true">
                      <IconComp size={22} color="#2E5E3B" />
                    </div>
                    <div>
                      <h3 className="vithara-feature-card__title">{feat.title}</h3>
                      <p className="vithara-feature-card__desc">{feat.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="vithara-features-decor" aria-hidden="true">
              <svg width="64" height="136" viewBox="0 0 64 136" fill="none">
                <path
                  d="M28 4 H58 V36 C58 52 46 62 30 62 V45 C36 45 40 41 40 34 H28 V4 Z"
                  fill="#164021"
                />
                <path
                  d="M38 132 H8 V100 C8 84 20 74 36 74 V91 C30 91 26 95 26 102 H38 V132 Z"
                  fill="#2E5E3B"
                />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Voices of Experience */}
      <section className="events-section events-slide events-slide--voices">
        <div className="container voices-grid">
          <div className="voices-grid__content">
            <div className="voices-grid__intro">
              <PillBadge
                label="Voices of Experience"
                icon={<PeopleGroupIcon size={16} color="#2F3715" />}
              />
              <h2 className="voices-grid__title">
                Not Just Introduced.
                <br />
                Experienced. Explored. Reviewed.
              </h2>
              <p className="voices-grid__desc">
                Vithara reached specially-abled learners, helping Nexyuga shape
                more inclusive learning through real experiences and feedback.
              </p>
            </div>

            <div
              className="testimonial-carousel"
              onMouseEnter={() => setIsTestimonialPaused(true)}
              onMouseLeave={() => setIsTestimonialPaused(false)}
              onFocus={() => setIsTestimonialPaused(true)}
              onBlur={() => setIsTestimonialPaused(false)}
            >
              <blockquote
                key={currentTestimonial.id}
                className="testimonial-card testimonial-card--animated"
              >
                <div className="testimonial-card__head">
                  <span className="testimonial-card__quote-mark" aria-hidden="true">
                    “
                  </span>
                </div>
                <p className="testimonial-card__quote">
                  {currentTestimonial.quote}
                </p>
                <footer className="testimonial-card__footer">
                  <div className="testimonial-card__avatar">
                    {currentTestimonial.avatar ? (
                      <SmartImage
                        src={currentTestimonial.avatar}
                        alt={`${currentTestimonial.name} — ${currentTestimonial.role}`}
                        fallbackLabel={currentTestimonial.initials}
                      />
                    ) : (
                      <span>{currentTestimonial.initials}</span>
                    )}
                  </div>
                  <div className="testimonial-card__meta">
                    <div className="testimonial-card__role">{currentTestimonial.name}</div>
                    <div className="testimonial-card__org">{currentTestimonial.role}</div>
                  </div>
                </footer>
              </blockquote>

              <div className="testimonial-controls">
                <button
                  type="button"
                  className="testimonial-controls__btn"
                  aria-label="Previous testimonial"
                  onClick={() =>
                    setActiveTestimonial(
                      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                    )
                  }
                >
                  ←
                </button>
                <div className="testimonial-controls__dots" role="tablist" aria-label="Testimonials">
                  {TESTIMONIALS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeTestimonial}
                      aria-label={`Show testimonial from ${item.name}`}
                      className={`testimonial-controls__dot ${
                        idx === activeTestimonial ? 'testimonial-controls__dot--active' : ''
                      }`}
                      onClick={() => setActiveTestimonial(idx)}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  className="testimonial-controls__btn"
                  aria-label="Next testimonial"
                  onClick={() =>
                    setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length)
                  }
                >
                  →
                </button>
              </div>
            </div>
          </div>

          <div className="voices-grid__visual">
            <div className="voices-star" aria-hidden="true">
              <StarburstDecor size={56} color="#2E5E3B" />
            </div>
            <img
              src={ASSETS.events.voicesCurve}
              alt=""
              className="voices-grid__curve-img"
              aria-hidden="true"
            />
            <div className="voices-grid__photo-card">
              <SmartImage
                src={ASSETS.events.voicesFeature}
                alt="Learners exploring Vithara"
                fallbackLabel="Add /images/voices-feature.jpg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* A Glimpse of Vyuga */}
      <section className="events-section events-slide events-slide--glimpse">
        <div className="container">
          <div className="glimpse-header">
            <PillBadge
              label="A Glimpse of Vyuga"
              icon={<CameraIcon size={16} color="#111111" />}
            />
          </div>

          <div className="glimpse-bento">
            <div className="glimpse-col">
              {[0, 1, 2].map((i) => (
                <ScrollReveal
                  key={GLIMPSE_PHOTOS[i].id}
                  className={`glimpse-bento__item glimpse-left-${i + 1}`}
                  variant="up"
                  delay={i * 75}
                >
                  <SmartImage
                    src={GLIMPSE_PHOTOS[i].src}
                    alt={GLIMPSE_PHOTOS[i].alt}
                    fallbackLabel={GLIMPSE_PHOTOS[i].src}
                  />
                </ScrollReveal>
              ))}
            </div>

            <div className="glimpse-col glimpse-col--center">
              <div className="glimpse-bento__item glimpse-center-top">
                <SmartImage
                  src={GLIMPSE_PHOTOS[3].src}
                  alt={GLIMPSE_PHOTOS[3].alt}
                  fallbackLabel={GLIMPSE_PHOTOS[3].src}
                />
              </div>
              <div className="glimpse-center-bottom">
                {[4, 5].map((i) => (
                  <div
                    key={GLIMPSE_PHOTOS[i].id}
                    className="glimpse-bento__item glimpse-center-sub"
                  >
                    <SmartImage
                      src={GLIMPSE_PHOTOS[i].src}
                      alt={GLIMPSE_PHOTOS[i].alt}
                      fallbackLabel={GLIMPSE_PHOTOS[i].src}
                    />
                  </div>
                ))}
              </div>

              <div className="glimpse-bento__watermark" aria-hidden="true">
                <SmartImage
                  src={ASSETS.brand.vyugaWatermark}
                  alt=""
                  fallbackLabel="VYUGA"
                />
              </div>
            </div>

            <div className="glimpse-col">
              {[6, 7, 8].map((i) => (
                <ScrollReveal
                  key={GLIMPSE_PHOTOS[i].id}
                  className={`glimpse-bento__item glimpse-right-${i - 5}`}
                  variant="up"
                  delay={(i - 6) * 75}
                >
                  <SmartImage
                    src={GLIMPSE_PHOTOS[i].src}
                    alt={GLIMPSE_PHOTOS[i].alt}
                    fallbackLabel={GLIMPSE_PHOTOS[i].src}
                  />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* The Impact Ahead */}
      <section className="events-section events-slide events-slide--impact">
        <div className="container impact-ahead">
          <PillBadge
            label="The Impact Ahead"
            icon={<RoadPathIcon size={22} color="#2F3715" />}
          />
          <h2 className="impact-ahead__title">
            The Event Ended.
            <br />
            The Purpose Continues.
          </h2>
          <p className="impact-ahead__sub">
            VYUGA went beyond bringing people together—it created lasting
            opportunities for inclusion, innovation, and recognition of
            specially-abled individuals.
          </p>

          <div className="impact-cards">
            {IMPACT_PILLARS.map((pillar) => {
              const IconComp = IMPACT_ICONS[pillar.id] || TrophyIcon;
              const imgData = IMPACT_IMAGES[pillar.id];
              const isActive = activeImpact === pillar.id;
              return (
                <article
                  key={pillar.id}
                  className={`impact-card ${isActive ? 'is-active' : ''}`}
                  onMouseEnter={() => scheduleImpact(pillar.id)}
                  onMouseLeave={() => window.clearTimeout(impactHoverTimerRef.current)}
                  onClick={() => selectImpactNow(pillar.id)}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isActive}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      selectImpactNow(pillar.id);
                    }
                  }}
                >
                  <div className="impact-card__body">
                    <span className="impact-card__badge" aria-hidden="true">
                      <IconComp size={18} color="#ffffff" strokeWidth={1.9} />
                    </span>
                    <div className="impact-card__text">
                      <h3 className="impact-card__title">{pillar.title}</h3>
                      <p className="impact-card__desc">{pillar.description}</p>
                    </div>
                  </div>
                  {imgData && (
                    <div className="impact-card__media" aria-hidden={!isActive}>
                      <SmartImage
                        src={imgData.src}
                        alt={imgData.alt}
                        className="impact-card__img"
                        style={{ objectPosition: imgData.pos }}
                        fallbackLabel={pillar.title}
                      />
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
