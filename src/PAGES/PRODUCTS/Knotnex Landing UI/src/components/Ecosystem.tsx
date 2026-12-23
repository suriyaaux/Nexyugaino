import { Compass, Handshake, Share2, Users } from 'lucide-react';
import { WHAT_YOU_CAN_DO_CONTENT } from '../data/content';
import './Ecosystem.css';

const FEATURE_ICONS = {
  connect: Users,
  share: Share2,
  discover: Compass,
  participate: Handshake,
} as const;

export function Ecosystem() {
  return (
    <section
      id="features"
      className="section benchmarks-section"
      aria-labelledby="features-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="eyebrow-pill">{WHAT_YOU_CAN_DO_CONTENT.eyebrow}</span>
          <h2 id="features-heading" className="heading-text">
            {WHAT_YOU_CAN_DO_CONTENT.headlineLead}{' '}
            <span className="heading-accent">{WHAT_YOU_CAN_DO_CONTENT.headlineAccent}</span>
          </h2>
          <p className="body-text">{WHAT_YOU_CAN_DO_CONTENT.description}</p>
          <span className="benchmarks-badge">Built as one inclusive ecosystem</span>
        </div>

        <div className="benchmarks-grid-2x2">
          {WHAT_YOU_CAN_DO_CONTENT.features.map((feature) => {
            const Icon = FEATURE_ICONS[feature.id as keyof typeof FEATURE_ICONS];
            return (
              <article key={feature.id} className="benchmark-card">
                <span className="benchmark-card__icon" aria-hidden="true">
                  <Icon size={19} />
                </span>
                <div>
                  <h3 className="benchmark-card__title">{feature.title}</h3>
                  <p className="body-text">{feature.summary}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
