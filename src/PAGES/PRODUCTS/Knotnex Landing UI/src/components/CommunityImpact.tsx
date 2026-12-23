import { ArrowRight } from 'lucide-react';
import { COMMUNITY_CONTENT, ModalIntent } from '../data/content';
import { SectionHeader } from './SectionHeader';
import './CommunityImpact.css';

interface CommunityImpactProps {
  onOpenModal: (intent: Exclude<ModalIntent, null>) => void;
}

export function CommunityImpact({ onOpenModal }: CommunityImpactProps) {
  return (
    <section
      id="community"
      className="section community-section"
      aria-labelledby="community-heading"
    >
      <div className="container">
        <SectionHeader
          eyebrow={COMMUNITY_CONTENT.eyebrow}
          headlineLead={COMMUNITY_CONTENT.headlineLead}
          headlineAccent={COMMUNITY_CONTENT.headlineAccent}
          description={COMMUNITY_CONTENT.description}
          headingId="community-heading"
        />

        <div className="community-cards-3">
          {COMMUNITY_CONTENT.highlights.map((item) => (
            <article key={item.title} className="community-card">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div
                  className="image-insert-box community-card__insert"
                  aria-label={item.insertLabel}
                >
                  <span className="image-insert-box__hint">{item.insertLabel}</span>
                </div>

                <div className="community-card__body">
                  <span className="community-card__tag">{item.tag}</span>
                  <h3 className="community-card__title">{item.title}</h3>
                  <p className="body-text">{item.description}</p>
                </div>
              </div>

              <button
                type="button"
                className="community-card__action"
                onClick={() => onOpenModal('join')}
              >
                <span>{COMMUNITY_CONTENT.ctaLabel}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
