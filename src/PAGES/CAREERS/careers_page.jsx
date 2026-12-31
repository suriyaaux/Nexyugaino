import { useMemo, useRef, useState } from 'react';
import ActionButton from '../../COMPONENTS/action_button';
import Marquee from '../../COMPONENTS/marquee';
import PillBadge from '../../COMPONENTS/pill_badge';
import ScrollReveal from '../../COMPONENTS/scroll_reveal';
import SmartImage from '../../COMPONENTS/smart_image';
import {
  CAREERS_DEPARTMENTS,
  CAREERS_TOTAL_ROLES,
  CAREERS_TRUST_POINTS,
  WHY_JOIN_PILLARS,
} from '../../DATA/careers_data';
import './careers_page.css';

const GENERAL_ROLE = 'General Application / Internship';

function PillarIcon({ id }) {
  switch (id) {
    case 'impact':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 21s-7-4.5-9-9.5C1.5 7.5 4.2 4 8 4c2 0 3.2 1 4 2.2C12.8 5 14 4 16 4c3.8 0 6.5 3.5 5 7.5-2 5-9 9.5-9 9.5Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'cocreate':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="9" cy="8" r="3" stroke="currentColor" strokeWidth="1.8" />
          <path d="M3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="17" cy="9.5" r="2.2" stroke="currentColor" strokeWidth="1.8" />
          <path d="M16.5 14.5c2.2.2 4 1.8 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'ownership':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 17l5-5 4 4 7-8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15 8h5v5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
          <path d="M8.5 12.2l2.4 2.4 4.8-5.1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

function DeptIcon({ id }) {
  switch (id) {
    case 'development':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M8 9l-4 3 4 3M16 9l4 3-4 3M13.5 6l-3 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'design':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 19l7-7-7-7-7 7 7 7Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="2" fill="currentColor" />
        </svg>
      );
    case 'hardware':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="7" y="7" width="10" height="10" rx="2" stroke="currentColor" strokeWidth="1.8" />
          <path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'project-management':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="5" width="16" height="15" rx="2" stroke="currentColor" strokeWidth="1.8" />
          <path d="M8 3v4M16 3v4M4 10h16M8 14h4M8 17h7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );
  }
}

const DEPT_ORDER = ['design', 'development', 'project-management', 'operations', 'hardware'];

export default function CareersPage() {
  const [search, setSearch] = useState('');
  const [selectedDept, setSelectedDept] = useState('all');
  const [openDept, setOpenDept] = useState('');
  const [formPulse, setFormPulse] = useState(false);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    role: CAREERS_DEPARTMENTS[0].roles[0].title,
    portfolio: '',
    message: '',
  });
  const [formError, setFormError] = useState('');
  const [submittedData, setSubmittedData] = useState(null);

  const formCardRef = useRef(null);

  const allRoleOptions = useMemo(
    () => [
      ...CAREERS_DEPARTMENTS.flatMap((dept) =>
        dept.roles.map((r) => ({ title: r.title, dept: dept.name }))
      ),
      { title: GENERAL_ROLE, dept: 'Open Talent' },
    ],
    []
  );

  const orderedDepartments = useMemo(
    () =>
      [...CAREERS_DEPARTMENTS].sort(
        (a, b) => DEPT_ORDER.indexOf(a.id) - DEPT_ORDER.indexOf(b.id)
      ),
    []
  );

  const filteredDepartments = useMemo(() => {
    const query = search.trim().toLowerCase();
    return orderedDepartments
      .map((dept) => {
        if (selectedDept !== 'all' && dept.id !== selectedDept) return null;
        if (!query) return dept;
        const matchesDeptName = dept.name.toLowerCase().includes(query);
        const matchingRoles = dept.roles.filter(
          (role) =>
            role.title.toLowerCase().includes(query) ||
            role.summary.toLowerCase().includes(query) ||
            role.location.toLowerCase().includes(query) ||
            role.skills.some((s) => s.toLowerCase().includes(query))
        );
        if (matchesDeptName) return dept;
        if (matchingRoles.length === 0) return null;
        return {
          ...dept,
          roles: matchingRoles,
          roleLabel: `${matchingRoles.length} ${matchingRoles.length === 1 ? 'Role' : 'Roles'}`,
        };
      })
      .filter(Boolean);
  }, [orderedDepartments, search, selectedDept]);

  const visibleRoleCount = useMemo(
    () => filteredDepartments.reduce((sum, dept) => sum + dept.roles.length, 0),
    [filteredDepartments]
  );

  const scrollToEl = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const navOffset =
      parseFloat(
        window.getComputedStyle(document.documentElement).getPropertyValue('--navbar-height')
      ) || 100;
    const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - navOffset + 8);
    window.scrollTo({ top, behavior: 'smooth' });
  };

  const handleApplyForRole = (roleTitle) => {
    setSubmittedData(null);
    setFormError('');
    setFormData((prev) => ({ ...prev, role: roleTitle }));
    scrollToEl('careers-apply');
    setFormPulse(false);
    window.setTimeout(() => {
      setFormPulse(true);
      const nameInput = document.getElementById('careers-first-name');
      if (nameInput) nameInput.focus({ preventScroll: true });
    }, 520);
  };

  const handleResetFilters = () => {
    setSearch('');
    setSelectedDept('all');
    setOpenDept('development');
  };

  const handleFieldChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (formError) setFormError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const firstName = formData.firstName.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();
    const portfolio = formData.portfolio.trim();

    if (!firstName || !email || !message) {
      setFormError('Please fill in your first name, email address, and a brief message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (portfolio && !/^https?:\/\/.+/i.test(portfolio)) {
      setFormError('Please enter a valid portfolio/LinkedIn URL starting with https://');
      return;
    }

    setFormError('');
    setSubmittedData({
      name: `${firstName} ${formData.lastName.trim()}`.trim(),
      email,
      role: formData.role,
    });
  };

  const handleResetForm = () => {
    setSubmittedData(null);
    setFormError('');
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      role: GENERAL_ROLE,
      portfolio: '',
      message: '',
    });
  };

  return (
    <div className="reveal careers-page">
      {/* 1. Hero — Dark Green Brand Frame + Live Trust Stats + Marquee */}
      <section className="careers-hero">
        <div
          className="careers-hero__ring careers-hero__ring--inner"
          aria-hidden="true"
        />
        <div
          className="careers-hero__ring careers-hero__ring--outer"
          aria-hidden="true"
        />

        <div className="container careers-hero__inner">
          <span className="careers-hero__eyebrow">
            <span className="careers-hero__eyebrow-line" aria-hidden="true" />
            <span>Careers · {CAREERS_TOTAL_ROLES} Open Roles</span>
          </span>

          <h1 className="careers-hero__title">
            Build a Future Where
            <br />
            Every Ability Thrives
          </h1>

          <p className="careers-hero__desc">
            Join Nexyuga to design and engineer assistive products, inclusive
            platforms, and real-world community programs that empower everyday
            independence.
          </p>

          <div className="careers-hero__actions">
            <ActionButton
              label="View Open Positions"
              variant="white"
              href="#open-positions"
              onClick={(e) => {
                e.preventDefault();
                scrollToEl('open-positions');
              }}
            />
            <ActionButton
              label="Send General Application"
              variant="white"
              className="btn-pill--outline-light"
              onClick={() => handleApplyForRole(GENERAL_ROLE)}
            />
          </div>
        </div>

        <div className="careers-hero__marquee">
          <Marquee variant="white" />
        </div>
      </section>

      {/* 2. More Than a Workplace — Balanced Split + Real Photo Collage */}
      <section className="careers-section careers-section--purpose">
        <div className="container purpose-grid">
          <ScrollReveal className="purpose-grid__content" variant="left">
            <PillBadge
              label="Life at Nexyuga"
              icon={
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M12 3l2.2 5.2L19.5 9l-4 3.6 1.2 5.4L12 15.2 7.3 18l1.2-5.4-4-3.6 5.3-.8L12 3Z"
                    stroke="#2e5e3b"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                </svg>
              }
            />
            <h2 className="purpose-grid__title">
              More Than a Workplace.
              <br />A Shared Purpose.
            </h2>
            <p className="purpose-grid__desc">
              Every role at Nexyuga contributes directly to accessible learning
              and daily dignity. You&apos;ll collaborate closely with engineers,
              designers, educators, and the communities we serve.
            </p>

            <ul className="purpose-points">
              {CAREERS_TRUST_POINTS.map((point) => (
                <li className="purpose-points__item" key={point}>
                  <span className="purpose-points__check" aria-hidden="true">
                    <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M3.2 8.2l3.1 3.1 6.5-6.6"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          <ScrollReveal className="purpose-collage" variant="right" delay={80}>
            <div className="purpose-collage__main">
              <SmartImage
                src="/images/beyond_recognition.jpg"
                alt="Nexyuga team presenting Vithara tactile Braille books together"
                className="purpose-collage__img"
                fallbackLabel="Nexyuga Team"
              />
            </div>
            <div className="purpose-collage__row">
              <div className="purpose-collage__sub">
                <SmartImage
                  src="/images/beginning_assistive_innovation.jpg"
                  alt="Innovators presenting assistive technology prototypes"
                  className="purpose-collage__img purpose-collage__img--top"
                  fallbackLabel="Innovation"
                />
              </div>
              <div className="purpose-collage__sub">
                <SmartImage
                  src="/images/beginning_inclusive_learning.jpg"
                  alt="Hands-on Braille learning guided by a Nexyuga team member"
                  className="purpose-collage__img purpose-collage__img--mid"
                  fallbackLabel="Learning"
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. Why Build With Us — 4 Crisp Pillar Cards */}
      <section className="careers-section careers-section--values">
        <div className="container">
          <ScrollReveal className="careers-values-head" variant="up">
            <h2 className="careers-values-head__title">Why Build With Nexyuga</h2>
            <p className="careers-values-head__sub">
              Meaningful engineering, honest user research, and a team that
              cares deeply about what ships.
            </p>
          </ScrollReveal>

          <div className="careers-values-grid">
            {WHY_JOIN_PILLARS.map((pillar, idx) => (
              <ScrollReveal
                key={pillar.id}
                className="value-card"
                variant="up"
                delay={idx * 60}
              >
                <span className="value-card__icon">
                  <PillarIcon id={pillar.id} />
                </span>
                <h3 className="value-card__title">{pillar.title}</h3>
                <p className="value-card__desc">{pillar.description}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Open Positions — Reference Design: Find Your Place at Nexyuga. */}
      <section className="careers-section careers-ref-positions" id="open-positions">
        <div className="container careers-ref-wrap">
          <ScrollReveal className="careers-ref-header" variant="up">
            <h2 className="careers-ref-header__title">
              Find Your Place at Nexyuga.
            </h2>
            <p className="careers-ref-header__sub">
              Discover opportunities to contribute your talents and grow with our mission.
            </p>
          </ScrollReveal>

          <div className="careers-ref-controls">
            <div className="careers-ref-search-wrap">
              <svg
                className="careers-ref-search-icon"
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.9" />
                <path d="M20 20l-3.8-3.8" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
              </svg>
              <input
                type="search"
                className="careers-ref-search"
                placeholder="Search Positions"
                aria-label="Search Positions"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button
                  type="button"
                  className="positions-search-clear"
                  aria-label="Clear search"
                  onClick={() => setSearch('')}
                >
                  ×
                </button>
              )}
            </div>

            <div className="careers-ref-select-wrap">
              <select
                className="careers-ref-select"
                aria-label="Filter by department"
                value={selectedDept}
                onChange={(e) => {
                  const val = e.target.value;
                  setSelectedDept(val);
                  if (val !== 'all') setOpenDept(val);
                }}
              >
                <option value="all">Departments</option>
                {orderedDepartments.map((dept) => (
                  <option key={dept.id} value={dept.id}>
                    {dept.name} ({dept.roles.length})
                  </option>
                ))}
              </select>
              <span className="careers-ref-select-caret" aria-hidden="true">▾</span>
            </div>
          </div>

          <div className="careers-ref-list">
            {filteredDepartments.length === 0 ? (
              <div className="positions-empty">
                <h3 className="positions-empty__title">No matching roles found</h3>
                <p className="positions-empty__desc">
                  Try clearing your search or send a message below.
                </p>
                <div className="positions-empty__actions">
                  <button
                    type="button"
                    className="dept-pill is-active"
                    onClick={handleResetFilters}
                  >
                    Reset Filters
                  </button>
                  <button
                    type="button"
                    className="dept-pill"
                    onClick={() => handleApplyForRole(GENERAL_ROLE)}
                  >
                    Send General Application
                  </button>
                </div>
              </div>
            ) : (
              filteredDepartments.map((dept) => {
                const isOpen =
                  search.trim().length > 0 ||
                  selectedDept !== 'all' ||
                  openDept === dept.id;
                return (
                  <div
                    key={dept.id}
                    className={`careers-ref-item ${isOpen ? 'is-open' : ''}`}
                  >
                    <button
                      type="button"
                      className="careers-ref-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenDept(openDept === dept.id ? '' : dept.id)}
                    >
                      <span className="careers-ref-trigger__title">
                        {dept.name}{' '}
                        <span className="careers-ref-trigger__count">
                          ( {dept.roleLabel} )
                        </span>
                      </span>
                      <span className="careers-ref-trigger__caret" aria-hidden="true">
                        ▾
                      </span>
                    </button>

                    {isOpen && (
                      <div className="careers-ref-panel">
                        {dept.roles.map((role) => (
                          <article className="role-card" key={role.id}>
                            <div className="role-card__main">
                              <div className="role-card__head">
                                <h3 className="role-card__title">{role.title}</h3>
                                <span className="role-card__type">{role.type}</span>
                              </div>
                              <p className="role-card__summary">{role.summary}</p>
                              <div className="role-card__tags">
                                <span className="role-card__loc">
                                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                    <path d="M12 21s7-6 7-11.2a7 7 0 1 0-14 0C5 15 12 21 12 21Z" stroke="currentColor" strokeWidth="1.8" />
                                    <circle cx="12" cy="9.5" r="2.2" stroke="currentColor" strokeWidth="1.8" />
                                  </svg>
                                  {role.location}
                                </span>
                                {role.skills.map((skill) => (
                                  <span className="role-card__skill" key={skill}>
                                    {skill}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <button
                              type="button"
                              className="role-card__apply"
                              onClick={() => handleApplyForRole(role.title)}
                            >
                              <span>Apply Now</span>
                              <span aria-hidden="true">↗</span>
                            </button>
                          </article>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* 5. Contact & Idea Form — Reference 2-Column Stacked Visuals + Clean Form */}
      <section className="careers-section careers-ref-contact" id="careers-apply">
        <ScrollReveal className="container careers-ref-contact-grid" variant="up">
          {/* Left Column: Stacked Rounded Image Frames matching reference layout */}
          <aside className="careers-ref-visuals" aria-label="Nexyuga community highlights">
            <div className="careers-ref-visual careers-ref-visual--tall">
              <SmartImage
                src="/images/impact_inclusion.jpg"
                alt="Community celebration at Vyuga Ability Carnival"
                className="careers-ref-visual__img"
                fallbackLabel="Vyuga Community"
              />
            </div>
            <div className="careers-ref-visual careers-ref-visual--short">
              <SmartImage
                src="/images/our_story_photo.jpg"
                alt="Smiling students walking together outdoors"
                className="careers-ref-visual__img"
                fallbackLabel="Inclusive Impact"
              />
            </div>
          </aside>

          {/* Right Column: Clean Minimal Form matching reference wordings */}
          <div
            ref={formCardRef}
            className={`careers-ref-form-wrap ${formPulse ? 'is-highlighted' : ''}`}
          >
            {submittedData ? (
              <div className="careers-success" role="status">
                <span className="careers-success__icon" aria-hidden="true">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M5 12.5l4.5 4.5L19 7.5"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <h3 className="careers-success__title">
                  Message received, {submittedData.name}!
                </h3>
                <p className="careers-success__desc">
                  Thank you for reaching out about <strong>{submittedData.role}</strong>.
                  Our team will reply to <strong>{submittedData.email}</strong> shortly.
                </p>
                <button
                  type="button"
                  className="careers-ref-submit"
                  onClick={handleResetForm}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form className="careers-ref-form" onSubmit={handleSubmit} noValidate>
                <div className="careers-ref-form__head">
                  <h2 className="careers-ref-form__title">
                    &ldquo;Have a Question or an Idea?
                    <br />
                    Let&apos;s Make It Happen Together.&rdquo;
                  </h2>
                  <p className="careers-ref-form__sub">
                    Share your career interests and explore opportunities
                    <br className="careers-ref-sub-break" />{' '}
                    with our team.
                  </p>
                </div>

                <div className="careers-ref-form__row">
                  <label className="careers-ref-field">
                    <span className="careers-ref-field__label">First name</span>
                    <input
                      id="careers-first-name"
                      type="text"
                      required
                      placeholder="First name"
                      className="careers-ref-field__input"
                      value={formData.firstName}
                      onChange={handleFieldChange('firstName')}
                    />
                  </label>

                  <label className="careers-ref-field">
                    <span className="careers-ref-field__label">Last name</span>
                    <input
                      type="text"
                      placeholder="Last name"
                      className="careers-ref-field__input"
                      value={formData.lastName}
                      onChange={handleFieldChange('lastName')}
                    />
                  </label>
                </div>

                <div className="careers-ref-form__row">
                  <label className="careers-ref-field">
                    <span className="careers-ref-field__label">Email Address</span>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="careers-ref-field__input"
                      value={formData.email}
                      onChange={handleFieldChange('email')}
                    />
                  </label>

                  <label className="careers-ref-field">
                    <span className="careers-ref-field__label">Phone Number</span>
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      className="careers-ref-field__input"
                      value={formData.phone}
                      onChange={handleFieldChange('phone')}
                    />
                  </label>
                </div>

                <label className="careers-ref-field">
                  <span className="careers-ref-field__label">Message</span>
                  <textarea
                    required
                    placeholder="Share your career interests or message..."
                    className="careers-ref-field__textarea"
                    value={formData.message}
                    onChange={handleFieldChange('message')}
                  />
                </label>

                {formError && (
                  <p className="careers-form__error" role="alert">
                    {formError}
                  </p>
                )}

                <button type="submit" className="careers-ref-submit">
                  Send Message
                </button>
              </form>
            )}
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
