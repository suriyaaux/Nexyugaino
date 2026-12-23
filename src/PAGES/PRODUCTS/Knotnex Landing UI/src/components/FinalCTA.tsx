import { FormEvent, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { FINAL_CTA_CONTENT, ModalIntent } from '../data/content';
import './FinalCTA.css';

interface FinalCTAProps {
  onOpenModal: (intent: Exclude<ModalIntent, null>) => void;
}

export function FinalCTA({ onOpenModal }: FinalCTAProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@')) {
      setStatus('error');
      return;
    }
    setStatus('success');
  };

  return (
    <section id="contact" className="final-cta" aria-labelledby="final-cta-heading">
      <div className="container">
        <div className="final-cta__box">
          <div className="final-cta__inner">
            <span className="eyebrow-pill" style={{ marginBottom: 0 }}>
              {FINAL_CTA_CONTENT.eyebrow}
            </span>
            <h2 id="final-cta-heading" className="heading-text">
              {FINAL_CTA_CONTENT.headlineLead}{' '}
              <span className="heading-accent">{FINAL_CTA_CONTENT.headlineAccent}</span>
            </h2>
            <p className="body-text">{FINAL_CTA_CONTENT.description}</p>

            <div className="final-cta__actions">
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => onOpenModal('join')}
              >
                <span>{FINAL_CTA_CONTENT.primaryCta}</span>
                <ArrowRight size={17} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="btn btn--secondary"
                onClick={() => onOpenModal('organisation')}
              >
                {FINAL_CTA_CONTENT.secondaryCta}
              </button>
            </div>

            <form className="final-cta__email-bar" onSubmit={handleSubscribe} noValidate>
              <label htmlFor="updates-email" className="sr-only">
                Email address for KnotNex updates
              </label>
              <input
                id="updates-email"
                type="email"
                className="final-cta__input"
                placeholder="Enter your email for launch updates"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="btn btn--primary btn--sm">
                Stay Updated
              </button>
            </form>

            {status === 'error' ? (
              <p className="final-cta__feedback final-cta__feedback--error" role="alert">
                Please enter a valid email address.
              </p>
            ) : null}
            {status === 'success' ? (
              <p className="final-cta__feedback final-cta__feedback--success" role="status">
                Updates interest recorded for {email}. Connect your mailing endpoint to activate
                delivery.
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
