import { useState } from 'react';
import { StarburstDecor } from './icons';
import ScrollReveal from './scroll_reveal';
import './product_contact_form.css';

const PRODUCT_OPTIONS = [
  { id: 'vithara', label: 'Vithara' },
  { id: 'knotknex', label: 'KnotKnex' },
  { id: 'both', label: 'Both' },
];

export default function ProductContactForm({ defaultProduct = 'vithara' }) {
  const [selectedProduct, setSelectedProduct] = useState(defaultProduct);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    whatsapp: '',
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const activeProductLabel =
    PRODUCT_OPTIONS.find((item) => item.id === selectedProduct)?.label || 'Vithara';

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) {
      setError('Please enter your name and email address.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({ name: '', email: '', whatsapp: '' });
  };

  return (
    <section className="product-contact-section" id="product-contact">
      <div className="container">
        <ScrollReveal className="product-contact__shell" variant="up">
          {/* Subtle pixel accent matching reference composition */}
          <div className="product-contact__pixels" aria-hidden="true">
            {Array.from({ length: 14 }).map((_, i) => (
              <span key={i} className={`product-contact__px product-contact__px--${i + 1}`} />
            ))}
          </div>

          {/* Left Column (Dark): Headline, Direct Contact, Status Pill */}
          <div className="product-contact__left">
            <div>
              <h2 className="product-contact__heading">
                Ready?
                <br />
                Let&apos;s talk
              </h2>

              <div className="product-contact__direct">
                <p className="product-contact__direct-text">
                  or contact us
                  <br />
                  to{' '}
                  <a
                    href="mailto:info@nexyuga.com"
                    className="product-contact__email"
                  >
                    info@nexyuga.com
                  </a>
                </p>

                <div className="product-contact__socials">
                  <a
                    href="mailto:info@nexyuga.com"
                    className="product-contact__social-btn"
                    aria-label="Email Nexyuga"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                  <a
                    href="tel:+919000000000"
                    className="product-contact__social-btn"
                    aria-label="Call or WhatsApp Nexyuga"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                  <a
                    href="#footer-cta"
                    className="product-contact__social-btn"
                    aria-label="Connect with Nexyuga"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <rect
                        x="3"
                        y="3"
                        width="18"
                        height="18"
                        rx="5"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      />
                      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
                      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            <div className="product-contact__status-row">
              <div className="product-contact__status-pill">
                <span className="product-contact__status-dot" aria-hidden="true" />
                <span className="product-contact__status-num">01</span>
                <span className="product-contact__status-label">
                  {activeProductLabel}
                  <br />
                  guided demo
                </span>
              </div>

              <div
                className="product-contact__switcher"
                role="tablist"
                aria-label="Select product"
              >
                {PRODUCT_OPTIONS.map((prod) => (
                  <button
                    key={prod.id}
                    type="button"
                    role="tab"
                    aria-selected={selectedProduct === prod.id}
                    onClick={() => setSelectedProduct(prod.id)}
                    className={`product-contact__switch-btn ${
                      selectedProduct === prod.id
                        ? 'product-contact__switch-btn--active'
                        : ''
                    }`}
                  >
                    {prod.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column (Forest Green): Blended Contact Form */}
          <div className="product-contact__right">
            {submitted ? (
              <div className="product-contact__success" role="status">
                <span className="product-contact__success-badge">
                  <StarburstDecor size={14} color="#091f14" />
                  <span>Submitted</span>
                </span>
                <h3 className="product-contact__card-title">
                  Thank you, {formData.name.trim()}.
                </h3>
                <p className="product-contact__success-desc">
                  We&apos;ve received your contacts for{' '}
                  <strong>{activeProductLabel}</strong> and will reach out to{' '}
                  <strong>{formData.email.trim()}</strong> shortly.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="product-contact__submit"
                >
                  <span>Send Another</span>
                </button>
              </div>
            ) : (
              <form className="product-contact__form" onSubmit={handleSubmit} noValidate>
                <h3 className="product-contact__card-title">
                  Leave your contacts
                  <br />
                  and we will contact you
                </h3>

                <div className="product-contact__fields">
                  <div className="product-contact__field">
                    <input
                      id={`pc-name-${defaultProduct}`}
                      type="text"
                      className="product-contact__input"
                      placeholder="Your Name*"
                      aria-label="Your Name"
                      value={formData.name}
                      onChange={handleChange('name')}
                      required
                    />
                  </div>

                  <div className="product-contact__field">
                    <input
                      id={`pc-email-${defaultProduct}`}
                      type="email"
                      className="product-contact__input"
                      placeholder="Email*"
                      aria-label="Email"
                      value={formData.email}
                      onChange={handleChange('email')}
                      required
                    />
                  </div>

                  <div className="product-contact__field">
                    <input
                      id={`pc-wa-${defaultProduct}`}
                      type="tel"
                      className="product-contact__input"
                      placeholder="WhatsApp Number"
                      aria-label="WhatsApp Number"
                      value={formData.whatsapp}
                      onChange={handleChange('whatsapp')}
                    />
                  </div>
                </div>

                {error && (
                  <p className="product-contact__error" role="alert">
                    {error}
                  </p>
                )}

                <button type="submit" className="product-contact__submit">
                  <span>Submit Form</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </form>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
