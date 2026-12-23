import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { ModalIntent } from '../data/content';
import './AuthActionModal.css';

interface AuthActionModalProps {
  intent: ModalIntent;
  onChangeIntent: (intent: Exclude<ModalIntent, null>) => void;
  onClose: () => void;
}

export function AuthActionModal({ intent, onChangeIntent, onClose }: AuthActionModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('Specially-abled individual');
  const [orgType, setOrgType] = useState('NGO / Non-profit');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setError('');
    setSubmitted(false);
  }, [intent]);

  useEffect(() => {
    if (!intent) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [intent, onClose]);

  if (!intent) return null;

  const titles: Record<Exclude<ModalIntent, null>, { title: string; subtitle: string }> = {
    join: {
      title: 'Join the KnotNex Community',
      subtitle: 'Register your interest to create a profile and explore opportunities.',
    },
    login: {
      title: 'Log In to KnotNex',
      subtitle: 'Access your KnotNex profile, community feed, and saved opportunities.',
    },
    organisation: {
      title: 'Join as an Organisation',
      subtitle: 'Connect your NGO, special school, service, or CSR initiative with KnotNex.',
    },
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (intent !== 'login' && name.trim().length < 2) {
      setError(
        intent === 'organisation'
          ? 'Please enter your organisation name.'
          : 'Please enter your full name.'
      );
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="knotnex-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="modal-header">
          <div>
            <h2 id="knotnex-modal-title" className="modal-title">
              {titles[intent].title}
            </h2>
            <p className="modal-subtitle">{titles[intent].subtitle}</p>
          </div>
          <button
            type="button"
            className="modal-close"
            aria-label="Close dialog"
            onClick={onClose}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="modal-tabs" role="tablist" aria-label="Choose account action">
          <button
            type="button"
            role="tab"
            aria-selected={intent === 'join'}
            className={`modal-tab${intent === 'join' ? ' modal-tab--active' : ''}`}
            onClick={() => onChangeIntent('join')}
          >
            Join Community
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={intent === 'organisation'}
            className={`modal-tab${intent === 'organisation' ? ' modal-tab--active' : ''}`}
            onClick={() => onChangeIntent('organisation')}
          >
            Organisation
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={intent === 'login'}
            className={`modal-tab${intent === 'login' ? ' modal-tab--active' : ''}`}
            onClick={() => onChangeIntent('login')}
          >
            Log In
          </button>
        </div>

        {submitted ? (
          <div className="form-success" role="status">
            <CheckCircle2 size={24} aria-hidden="true" />
            <p className="form-success__title">
              {intent === 'login'
                ? 'Sign-in flow preview ready'
                : intent === 'organisation'
                  ? 'Organisation enquiry recorded'
                  : 'Community registration recorded'}
            </p>
            <p className="form-success__desc">
              {intent === 'login'
                ? `This landing preview validates inputs locally. Connect your KnotNex authentication endpoint to sign in ${email}.`
                : `Thank you${name ? `, ${name}` : ''}. Your details for ${email} are validated and ready to connect to KnotNex's onboarding backend.`}
            </p>
            <button type="button" className="btn btn--primary btn--sm" onClick={onClose}>
              Return to Page
            </button>
          </div>
        ) : (
          <form className="modal-form" onSubmit={handleSubmit} noValidate>
            {error ? (
              <div className="form-error" role="alert">
                {error}
              </div>
            ) : null}

            {intent !== 'login' ? (
              <div className="form-field">
                <label className="form-label" htmlFor="modal-name">
                  {intent === 'organisation' ? 'Organisation Name' : 'Full Name'}
                </label>
                <input
                  id="modal-name"
                  type="text"
                  className="form-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={
                    intent === 'organisation' ? 'e.g., Horizon Inclusive Foundation' : 'Your name'
                  }
                  required
                />
              </div>
            ) : null}

            <div className="form-field">
              <label className="form-label" htmlFor="modal-email">
                Email Address
              </label>
              <input
                id="modal-email"
                type="email"
                className="form-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.org"
                required
              />
            </div>

            {intent === 'join' ? (
              <div className="form-field">
                <label className="form-label" htmlFor="modal-role">
                  How are you joining?
                </label>
                <select
                  id="modal-role"
                  className="form-select"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                >
                  <option>Specially-abled individual</option>
                  <option>Caretaker or family member</option>
                  <option>Creator or mentor</option>
                  <option>Community ally</option>
                </select>
              </div>
            ) : null}

            {intent === 'organisation' ? (
              <>
                <div className="form-field">
                  <label className="form-label" htmlFor="modal-org-type">
                    Organisation Category
                  </label>
                  <select
                    id="modal-org-type"
                    className="form-select"
                    value={orgType}
                    onChange={(e) => setOrgType(e.target.value)}
                  >
                    <option>NGO / Non-profit</option>
                    <option>Special School / Training Centre</option>
                    <option>Service Provider</option>
                    <option>Inclusive Employer / CSR Partner</option>
                  </select>
                </div>
                <div className="form-field">
                  <label className="form-label" htmlFor="modal-notes">
                    How would you like to participate?
                  </label>
                  <textarea
                    id="modal-notes"
                    rows={3}
                    className="form-textarea"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Events, career listings, schemes, or community initiatives"
                  />
                </div>
              </>
            ) : null}

            <button type="submit" className="btn btn--primary">
              {intent === 'login'
                ? 'Continue to Log In'
                : intent === 'organisation'
                  ? 'Submit Organisation Enquiry'
                  : 'Create Community Account'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
