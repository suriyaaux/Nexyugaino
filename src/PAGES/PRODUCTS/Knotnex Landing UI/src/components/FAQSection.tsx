import { useState } from 'react';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import { FAQ_CONTENT, ModalIntent } from '../data/content';
import './FAQSection.css';

interface FAQSectionProps {
  onOpenModal: (intent: Exclude<ModalIntent, null>) => void;
}

export function FAQSection({ onOpenModal }: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section faq-section" aria-labelledby="faq-heading">
      <div className="container">
        <div className="faq-layout">
          <div className="faq-intro">
            <span className="eyebrow-pill">{FAQ_CONTENT.eyebrow}</span>
            <h2 id="faq-heading" className="heading-text">
              {FAQ_CONTENT.headlineLead}{' '}
              <span className="heading-accent">{FAQ_CONTENT.headlineAccent}</span>
            </h2>
            <p className="body-text">{FAQ_CONTENT.description}</p>
            <button
              type="button"
              className="btn btn--primary btn--sm"
              onClick={() => onOpenModal('join')}
            >
              <span>{FAQ_CONTENT.ctaLabel}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>

          <div className="faq-list">
            {FAQ_CONTENT.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question} className="faq-item">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    className="faq-item__trigger"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                  >
                    <span className="faq-item__question">{item.question}</span>
                    <span className="faq-item__icon" aria-hidden="true">
                      {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                    </span>
                  </button>
                  {isOpen ? (
                    <div className="faq-item__answer">
                      <p className="body-text">{item.answer}</p>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
