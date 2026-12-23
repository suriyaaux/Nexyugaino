import { ArrowRight } from 'lucide-react';
import { ABOUT_CONTENT, ModalIntent } from '../data/content';
import { SectionHeader } from './SectionHeader';
import './Purpose.css';

interface PurposeProps {
  onOpenModal: (intent: Exclude<ModalIntent, null>) => void;
}

export function Purpose({ onOpenModal }: PurposeProps) {
  const [connectionsCard, talentsCard] = ABOUT_CONTENT.cards;

  return (
    <section id="about" className="section section--white" aria-labelledby="about-heading">
      <div className="container">
        <SectionHeader
          eyebrow={ABOUT_CONTENT.eyebrow}
          headlineLead={ABOUT_CONTENT.headlineLead}
          headlineAccent={ABOUT_CONTENT.headlineAccent}
          description={ABOUT_CONTENT.description}
          headingId="about-heading"
        />

        <div className="pastel-stack">
          {/* Pastel Banner 1: Visual Left + Copy Right */}
          <article className="pastel-banner pastel-banner--lavender">
            <div className="pastel-banner__visual">
              <div className="pastel-banner__badge-card">
                <span className="pastel-banner__badge-title">Community</span>
                <span className="pastel-banner__badge-sub">Individuals, families &amp; allies</span>
              </div>
              <div
                className="pastel-banner__insert"
                aria-label={connectionsCard.insertLabel}
              >
                <span className="image-insert-box__hint">{connectionsCard.insertLabel}</span>
              </div>
            </div>

            <div className="pastel-banner__copy">
              <span className="eyebrow-pill" style={{ marginBottom: 0 }}>
                About KnotNex
              </span>
              <h3 className="pastel-banner__title">{connectionsCard.title}</h3>
              <p className="body-text">{connectionsCard.description}</p>
              <button
                type="button"
                className="btn btn--primary btn--sm"
                onClick={() => onOpenModal('join')}
              >
                <span>{connectionsCard.ctaLabel}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          </article>

          {/* Pastel Banner 2: Copy Left + Visual Right */}
          <article className="pastel-banner pastel-banner--lilac pastel-banner--reverse">
            <div className="pastel-banner__visual">
              <div
                className="pastel-banner__insert"
                aria-label={talentsCard.insertLabel}
              >
                <span className="image-insert-box__hint">{talentsCard.insertLabel}</span>
              </div>
            </div>

            <div className="pastel-banner__copy">
              <span className="eyebrow-pill" style={{ marginBottom: 0 }}>
                Talent &amp; Expression
              </span>
              <h3 className="pastel-banner__title">{talentsCard.title}</h3>
              <p className="body-text">{talentsCard.description}</p>
              <a href="#features" className="btn btn--primary btn--sm">
                <span>{talentsCard.ctaLabel}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
