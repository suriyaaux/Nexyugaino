import { useState } from 'react';
import ActionButton from '../../COMPONENTS/action_button';
import Marquee from '../../COMPONENTS/marquee';
import ScrollReveal from '../../COMPONENTS/scroll_reveal';
import SmartImage from '../../COMPONENTS/smart_image';
import { ASSETS } from '../../DATA/assets';
import { CAREERS_DEPARTMENTS } from '../../DATA/careers_data';
import './careers_page.css';

export default function CareersPage() {
  const [search, setSearch] = useState('');
  const [selectedDept, setSelectedDept] = useState('all');
  const [openDept, setOpenDept] = useState('development');
  const [submitted, setSubmitted] = useState(false);

  const filteredDepartments = CAREERS_DEPARTMENTS.filter((dept) => {
    const matchesDept = selectedDept === 'all' || dept.id === selectedDept;
    const query = search.trim().toLowerCase();
    if (!query) return matchesDept;
    const matchesName = dept.name.toLowerCase().includes(query);
    const matchesRole = dept.roles.some((r) =>
      r.title.toLowerCase().includes(query)
    );
    return matchesDept && (matchesName || matchesRole);
  });

  const handleScrollToPositions = (e) => {
    e.preventDefault();
    const target = document.getElementById('open-positions');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="reveal">
      {/* Hero */}
      <section className="careers-hero">
        <div
          className="careers-hero__ring careers-hero__ring--inner"
          aria-hidden="true"
        />
        <div
          className="careers-hero__ring careers-hero__ring--outer"
          aria-hidden="true"
        />

        <div className="careers-hero__content">
          <h1 className="careers-hero__title">
            Build a Future Where Every Child Thrives
          </h1>
          <p className="careers-hero__desc">
            Join Nexyuga and be part of a team creating meaningful learning
            experiences through innovation, accessibility, and inclusion.
          </p>
          <ActionButton
            label="View opening positions"
            variant="white"
            href="#open-positions"
            onClick={handleScrollToPositions}
          />
        </div>

        <div className="careers-hero__marquee">
          <Marquee variant="white" />
        </div>
      </section>

      {/* More Than a Workplace */}
      <section className="careers-section">
        <div className="container purpose-grid">
          <ScrollReveal className="purpose-grid__content" variant="left">
            <h2 className="purpose-grid__title">
              More Than a Workplace.
              <br />A Purpose.
            </h2>
            <p className="purpose-grid__desc">
              Every contribution matters. At NexYuga, your skills and ideas help
              create a world where everyone gets an equal opportunity to grow.
            </p>
          </ScrollReveal>

          <ScrollReveal className="purpose-grid__media" variant="right" delay={100}>
            <SmartImage
              src={ASSETS.careers.workplacePhoto}
              alt="Team collaborating at Nexyuga"
              fallbackLabel="Add /images/careers-workplace.jpg"
            />
          </ScrollReveal>
        </div>
      </section>

      {/* Find Your Place at Nexyuga */}
      <section className="careers-section" id="open-positions">
        <div className="container">
          <ScrollReveal className="positions-header" variant="up">
            <h2 className="positions-header__title">
              Find Your Place at Nexyuga.
            </h2>
            <p className="positions-header__sub">
              Discover opportunities to contribute your talents and grow with
              our mission.
            </p>
          </ScrollReveal>

          <div className="positions-controls">
            <input
              type="search"
              className="positions-search"
              placeholder="Search Positions"
              aria-label="Search Positions"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select
              className="positions-select"
              aria-label="Filter by department"
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
            >
              <option value="all">Departments</option>
              {CAREERS_DEPARTMENTS.map((dept) => (
                <option key={dept.id} value={dept.id}>
                  {dept.name}
                </option>
              ))}
            </select>
          </div>

          <div className="positions-list">
            {filteredDepartments.map((dept) => {
              const isOpen = openDept === dept.id;
              return (
                <div
                  key={dept.id}
                  className={`dept-accordion ${
                    isOpen ? 'dept-accordion--open' : ''
                  }`}
                >
                  <button
                    type="button"
                    className="dept-accordion__trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenDept(isOpen ? '' : dept.id)}
                  >
                    <div>
                      <span className="dept-accordion__name">{dept.name}</span>
                      <span className="dept-accordion__count">
                        ( {dept.roleLabel} )
                      </span>
                    </div>
                    <span className="dept-accordion__chevron" aria-hidden="true">
                      ▾
                    </span>
                  </button>

                  {isOpen && (
                    <div className="dept-accordion__panel">
                      {dept.roles.map((role) => (
                        <div className="role-row" key={role.title}>
                          <span className="role-row__title">{role.title}</span>
                          <span className="role-row__type">{role.type}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact / Career Interest Form */}
      <section className="careers-section">
        <ScrollReveal className="container careers-contact-grid" variant="up">
          <div className="careers-contact__visuals" aria-hidden="true">
            <div className="careers-contact__dark-card careers-contact__dark-card--tall" />
            <div className="careers-contact__dark-card" />
          </div>

          <form className="careers-form" onSubmit={handleSubmit}>
            <div>
              <h2 className="careers-form__title">
                &quot;Have a Question or an Idea? Let&apos;s Make It Happen
                Together.&quot;
              </h2>
              <p className="careers-form__sub">
                Share your career interests and explore opportunities with our
                team.
              </p>
            </div>

            <div className="careers-form__row">
              <label className="careers-field">
                <span className="careers-field__label">First name</span>
                <input
                  type="text"
                  required
                  placeholder="First name"
                  className="careers-field__input"
                />
              </label>

              <label className="careers-field">
                <span className="careers-field__label">Last name</span>
                <input
                  type="text"
                  required
                  placeholder="Last name"
                  className="careers-field__input"
                />
              </label>
            </div>

            <div className="careers-form__row">
              <label className="careers-field">
                <span className="careers-field__label">Email Address</span>
                <input
                  type="email"
                  required
                  placeholder="Email Address"
                  className="careers-field__input"
                />
              </label>

              <label className="careers-field">
                <span className="careers-field__label">Phone Number</span>
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="careers-field__input"
                />
              </label>
            </div>

            <label className="careers-field">
              <span className="careers-field__label">Message</span>
              <textarea
                required
                placeholder="Tell us about your interests..."
                className="careers-field__textarea"
              />
            </label>

            <button type="submit" className="careers-form__submit">
              Send Message
            </button>

            {submitted && (
              <p className="careers-form__status" role="status">
                Thank you! Your career interest message has been recorded.
              </p>
            )}
          </form>
        </ScrollReveal>
      </section>
    </div>
  );
}
