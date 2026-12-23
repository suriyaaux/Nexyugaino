import { ArrowRight, ExternalLink } from 'lucide-react';
import { ModalIntent, OPPORTUNITIES_CONTENT } from '../data/content';
import './PlatformFeatures.css';

interface PlatformFeaturesProps {
  onOpenModal: (intent: Exclude<ModalIntent, null>) => void;
}

export function PlatformFeatures({ onOpenModal }: PlatformFeaturesProps) {
  return (
    <section id="opportunities" className="opps-section" aria-labelledby="opportunities-heading">
      <div className="container">
        <div className="opps-pastel-container">
          <div className="opps-pastel__copy">
            <span className="eyebrow-pill" style={{ marginBottom: 0 }}>
              {OPPORTUNITIES_CONTENT.eyebrow}
            </span>
            <h2 id="opportunities-heading" className="heading-text">
              {OPPORTUNITIES_CONTENT.headlineLead}{' '}
              <span className="heading-accent">{OPPORTUNITIES_CONTENT.headlineAccent}</span>
            </h2>
            <p className="body-text">{OPPORTUNITIES_CONTENT.description}</p>
            <button
              type="button"
              className="btn btn--primary btn--sm"
              onClick={() => onOpenModal('join')}
            >
              <span>{OPPORTUNITIES_CONTENT.ctaLabel}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>

          <div className="opps-cards-3">
            {OPPORTUNITIES_CONTENT.rows.map((row) => (
              <article key={row.id} className="opps-mini-card">
                <div>
                  <div className="opps-mini-card__insert" aria-label={row.insertLabel}>
                    <span>{row.insertLabel}</span>
                  </div>
                  <div style={{ marginTop: 12 }}>
                    <h3 className="opps-mini-card__title">{row.title}</h3>
                    <p className="opps-mini-card__desc">{row.description}</p>
                  </div>
                </div>

                {row.externalNote ? (
                  <div className="opps-mini-card__note">
                    <ExternalLink size={12} color="#6336EB" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                    <span>{row.externalNote}</span>
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
