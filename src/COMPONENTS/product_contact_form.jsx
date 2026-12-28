import { useState } from 'react';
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
    phone: '',
    message: '',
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
      setError('Please enter your full name and email address.');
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
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <section className="product-contact-section" id="product-contact">
      <div className="container">
        <ScrollReveal className="pc-bento" variant="up">
          {/* Left Column: Deep Green Brand Narrative & Glass Contact Tiles */}
          <div className="pc-bento__left">
            <div className="pc-bento__head">
              <h2 className="pc-bento__title">
                Let&apos;s build something
                <br />
                <span>inclusive</span> together.
              </h2>
              <p className="pc-bento__sub">
                Book a guided demo, explore partnerships, or ask us anything
                about <strong>{activeProductLabel}</strong>.
              </p>
            </div>

            <div className="pc-bento__channels">
              <a href="mailto:info@nexyuga.com" className="pc-channel">
                <span className="pc-channel__icon" aria-hidden="true">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
                    <rect x="3" y="5" width="18" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.75" />
                    <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="pc-channel__text">
                  <span className="pc-channel__lbl">Email us</span>
                  <span className="pc-channel__val">info@nexyuga.com</span>
                </span>
              </a>

              <a href="tel:+919000000000" className="pc-channel">
                <span className="pc-channel__icon" aria-hidden="true">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="pc-channel__text">
                  <span className="pc-channel__lbl">Call / WhatsApp</span>
                  <span className="pc-channel__val">+91 90000 00000</span>
                </span>
              </a>

              <div className="pc-channel">
                <span className="pc-channel__icon" aria-hidden="true">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21Z"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinejoin="round"
                    />
                    <circle cx="12" cy="9.5" r="2.5" stroke="currentColor" strokeWidth="1.75" />
                  </svg>
                </span>
                <span className="pc-channel__text">
                  <span className="pc-channel__lbl">Location</span>
                  <span className="pc-channel__val">Tamil Nadu, India</span>
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Elevated Crisp White Form Card */}
          <div className="pc-form-card">
            {submitted ? (
              <div className="pc-success" role="status">
                <span className="pc-success__icon" aria-hidden="true">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M5 12.5l4.5 4.5L19 7.5"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <h3 className="pc-success__title">
                  Message sent, {formData.name.trim()}.
                </h3>
                <p className="pc-success__desc">
                  Thanks for reaching out about <strong>{activeProductLabel}</strong>.
                  Our team will reply to <strong>{formData.email.trim()}</strong> shortly.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="pc-submit"
                >
                  <span>Send Another Message</span>
                  <span className="pc-submit__arrow" aria-hidden="true">→</span>
                </button>
              </div>
            ) : (
              <form className="pc-form" onSubmit={handleSubmit} noValidate>
                <div className="pc-form__top">
                  <span className="pc-form__label">I&apos;m interested in</span>
                  <div
                    className="pc-pills"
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
                        className={`pc-pill ${
                          selectedProduct === prod.id ? 'pc-pill--active' : ''
                        }`}
                      >
                        {prod.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pc-row">
                  <div className="pc-field">
                    <label htmlFor={`pc-name-${defaultProduct}`} className="pc-form__label">
                      Full Name
                    </label>
                    <input
                      id={`pc-name-${defaultProduct}`}
                      type="text"
                      className="pc-input"
                      placeholder="Aarav Kumar"
                      value={formData.name}
                      onChange={handleChange('name')}
                      required
                    />
                  </div>

                  <div className="pc-field">
                    <label htmlFor={`pc-phone-${defaultProduct}`} className="pc-form__label">
                      Phone
                    </label>
                    <input
                      id={`pc-phone-${defaultProduct}`}
                      type="tel"
                      className="pc-input"
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={handleChange('phone')}
                    />
                  </div>
                </div>

                <div className="pc-field">
                  <label htmlFor={`pc-email-${defaultProduct}`} className="pc-form__label">
                    Email Address
                  </label>
                  <input
                    id={`pc-email-${defaultProduct}`}
                    type="email"
                    className="pc-input"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange('email')}
                    required
                  />
                </div>

                <div className="pc-field">
                  <label htmlFor={`pc-msg-${defaultProduct}`} className="pc-form__label">
                    How can we help?
                  </label>
                  <textarea
                    id={`pc-msg-${defaultProduct}`}
                    rows={3}
                    className="pc-input pc-textarea"
                    placeholder="Tell us about your team, school, or demo request..."
                    value={formData.message}
                    onChange={handleChange('message')}
                  />
                </div>

                {error && (
                  <p className="pc-error" role="alert">
                    {error}
                  </p>
                )}

                <button type="submit" className="pc-submit">
                  <span>Send Message</span>
                  <span className="pc-submit__arrow" aria-hidden="true">→</span>
                </button>

                <p className="pc-note">Usually replies within 24 hours.</p>
              </form>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
