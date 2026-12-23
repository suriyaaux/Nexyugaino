import { useState } from 'react';
import { ArrowRight, ChevronDown, ChevronRight } from 'lucide-react';
import { ModalIntent, ORGANISATIONS_CONTENT } from '../data/content';
import { HeroAdminMockup } from './HeroAdminMockup';
import { SectionHeader } from './SectionHeader';
import './ForOrganisations.css';

interface ForOrganisationsProps {
  onOpenModal: (intent: Exclude<ModalIntent, null>) => void;
}

export function ForOrganisations({ onOpenModal }: ForOrganisationsProps) {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section
      id="organisations"
      className="section orgs-section"
      aria-labelledby="organisations-heading"
    >
      <div className="container">
        <SectionHeader
          eyebrow={ORGANISATIONS_CONTENT.eyebrow}
          headlineLead={ORGANISATIONS_CONTENT.headlineLead}
          headlineAccent={ORGANISATIONS_CONTENT.headlineAccent}
          description={ORGANISATIONS_CONTENT.description}
          headingId="organisations-heading"
        />

        <div className="orgs-bento-3">
          {/* Left Portrait Image Insert */}
          <div
            className="image-insert-box orgs-insert-slot"
            aria-label={ORGANISATIONS_CONTENT.insertLabel}
          >
            <span className="image-insert-box__hint">{ORGANISATIONS_CONTENT.insertLabel}</span>
          </div>

          {/* Center White Card with Steps & CTA */}
          <div className="orgs-center-card">
            <div className="orgs-steps-list">
              {ORGANISATIONS_CONTENT.steps.map((item, idx) => {
                const isOpen = activeStep === idx;
                return (
                  <button
                    key={item.step}
                    type="button"
                    aria-expanded={isOpen}
                    className={`orgs-step-btn${isOpen ? ' orgs-step-btn--active' : ''}`}
                    onClick={() => setActiveStep(idx)}
                  >
                    <div className="orgs-step-btn__row">
                      <span className="orgs-step-btn__left">
                        <span className="orgs-step-btn__num">{item.step}</span>
                        <span className="orgs-step-btn__title">{item.title}</span>
                      </span>
                      {isOpen ? (
                        <ChevronDown size={16} color="#6336EB" aria-hidden="true" />
                      ) : (
                        <ChevronRight size={16} color="#706C80" aria-hidden="true" />
                      )}
                    </div>
                    {isOpen ? <p className="orgs-step-btn__detail">{item.detail}</p> : null}
                  </button>
                );
              })}
            </div>

            <div>
              <button
                type="button"
                className="btn btn--primary btn--sm"
                onClick={() => onOpenModal('organisation')}
              >
                <span>{ORGANISATIONS_CONTENT.ctaLabel}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Soft Lavender Highlights Panel */}
          <div className="orgs-lavender-panel">
            {ORGANISATIONS_CONTENT.steps.map((item) => (
              <div key={item.step} className="orgs-lavender-panel__item">
                <h3 className="orgs-lavender-panel__title">{item.title}</h3>
                <p className="orgs-lavender-panel__sub">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* KnotNex Admin / Organisation Workspace Mockup */}
        <div className="orgs-admin-showcase">
          <div className="orgs-admin-showcase__bar">
            <span className="orgs-admin-showcase__label">
              KnotNex Platform Admin &amp; Event Management Workspace
            </span>
            <span className="eyebrow-pill" style={{ marginBottom: 0 }}>
              Live UI Preview
            </span>
          </div>
          <HeroAdminMockup />
        </div>
      </div>
    </section>
  );
}
