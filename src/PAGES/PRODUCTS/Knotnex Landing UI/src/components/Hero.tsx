import { ArrowUpRight, Compass, Globe, Users } from 'lucide-react';
import { HERO_CONTENT, ModalIntent } from '../data/content';
import { HeroPhoneMockup } from './HeroPhoneMockup';
import './Hero.css';

interface HeroProps {
  onOpenModal: (intent: Exclude<ModalIntent, null>) => void;
}

export function Hero({ onOpenModal }: HeroProps) {
  return (
    <div className="hero-wrap">
      <section id="top" className="hero" aria-labelledby="hero-heading">
        <div className="container">
          <div className="hero__intro">
            <span className="eyebrow-pill">{HERO_CONTENT.eyebrow}</span>
            <h1 id="hero-heading" className="heading-tagline">
              {HERO_CONTENT.headlinePrefix}
              <br />
              <span className="heading-accent">{HERO_CONTENT.headlineAccent}</span>
            </h1>
            <p className="body-text">{HERO_CONTENT.description}</p>
            <div className="hero__cta-group">
              <button
                type="button"
                className="hero__cta-pill"
                onClick={() => onOpenModal('join')}
              >
                <span>{HERO_CONTENT.primaryCta}</span>
                <span className="hero__cta-circle" aria-hidden="true">
                  <ArrowUpRight size={18} strokeWidth={2.2} />
                </span>
              </button>
              <a href="#about" className="btn btn--secondary hero__cta-secondary">
                {HERO_CONTENT.secondaryCta}
              </a>
            </div>
          </div>

          <div className="hero__stage">
            <div className="hero__arch" aria-hidden="true" />

            <div className="hero__stage-grid">
              {/* Left Floating Cards */}
              <div className="hero__float-col hero__float-col--left">
                <article className="hero-stat-card">
                  <span className="hero-stat-card__icon" aria-hidden="true">
                    <Users size={18} />
                  </span>
                  <h2 className="hero-stat-card__title">Connect</h2>
                  <p className="hero-stat-card__desc">
                    Build meaningful connections with people and communities.
                  </p>
                </article>

                <article className="hero-mini-card">
                  <div className="hero-mini-card__thumb" aria-label="Creator spotlight image insert area">
                    Image Insert
                  </div>
                  <div>
                    <h3 className="hero-mini-card__title">Showcase your talents &amp; stories</h3>
                    <a href="#features" className="btn btn--primary btn--sm" style={{ minHeight: 32, padding: '6px 14px', fontSize: '0.78rem' }}>
                      Explore Feed
                    </a>
                  </div>
                </article>
              </div>

              {/* Central Phone Mockup */}
              <div className="hero__phone-center">
                <HeroPhoneMockup onOpenModal={onOpenModal} />
              </div>

              {/* Right Floating Cards */}
              <div className="hero__float-col hero__float-col--right">
                <article className="hero-mini-card hero-mini-card--vertical">
                  <div className="hero-mini-card__thumb" aria-label="Opportunities preview image insert area">
                    Image Insert Area
                  </div>
                  <div>
                    <h3 className="hero-mini-card__title">Events &amp; Careers</h3>
                    <span className="hero-mini-card__meta">Inclusive opportunities</span>
                  </div>
                </article>

                <article className="hero-stat-card hero-stat-card--primary">
                  <span className="hero-stat-card__icon" aria-hidden="true">
                    <Globe size={18} />
                  </span>
                  <h2 className="hero-stat-card__title">Participate</h2>
                  <p className="hero-stat-card__desc">
                    <Compass size={13} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 5 }} aria-hidden="true" />
                    Take part in events, careers, and schemes.
                  </p>
                </article>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="hero-strip" aria-label="Core KnotNex ecosystem areas">
        <div className="container">
          <div className="hero-strip__row">
            {HERO_CONTENT.stripItems.map((item) => (
              <span key={item} className="hero-strip__item">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
