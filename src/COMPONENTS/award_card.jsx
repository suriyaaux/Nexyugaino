import './award_card.css';

// Exact 8-milestone award content decoded verbatim from the original journey_card_1–8.svg
// and their shared HD sprite sheet (/images/journey_award_emblem.png, 1488x837).
export const MILESTONE_AWARDS = [
  {
    id: 1,
    title: 'Runner-up',
    recognition: 'EMPOWER 2023',
    logoCrop: '0 52 166 109',
    hosts: ['IIT Madras & Research Park'],
    hostCrops: ['1329 26 115 113'],
  },
  {
    id: 2,
    title: 'Top 20 Assistive Tech Startups',
    recognition: 'YOUTH CO:LAB',
    logoCrop: '116 168 131 66',
    hosts: ['AssisTech Foundation', 'UNDP India', 'Citi Foundation'],
    hostCrops: ['1246 144 39 71', '1309 146 119 71'],
  },
  {
    id: 3,
    title: 'Top 15 Social Impact Startups',
    recognition: 'Bharat Impact',
    logoCrop: '177 248 125 72',
    hosts: ['Jubilant Bhartia Foundation', 'IIMA Ventures'],
    hostCrops: ['1181 241 113 110', '1294 264 135 85'],
  },
  {
    id: 4,
    title: 'Best Startup',
    recognition: 'Mudhal Padi 1.0',
    logoCrop: '202 316 166 109',
    hosts: ['StartupTN', 'Yi Indians', 'Nativelead'],
    hostCrops: ['953 356 163 70', '1123 357 100 70', '1236 356 207 71'],
  },
  {
    id: 5,
    title: 'Incubate Launchpad 29',
    recognition: 'Launchpad',
    logoCrop: '204 398 166 109',
    hosts: ['NSRCEL', 'IIM Bangalore'],
    hostCrops: ['1212 440 119 71', '1344 440 85 69'],
  },
  {
    id: 6,
    title: 'AT Hub Seed Grant Programme',
    recognition: 'NCPEDP',
    logoCrop: '178 491 122 109',
    hosts: ['NCPEDP', 'Mphasis Foundation'],
    hostCrops: ['1132 544 82 78', '1235 554 196 68'],
  },
  {
    id: 7,
    title: 'SIA India 2026 Incubation Cohort Member',
    recognition: 'Social Impact Award',
    logoCrop: '122 606 128 84',
    hosts: ['Impact Hub Hyderabad', 'European Union'],
    hostCrops: ['1015 646 168 73', '1184 646 248 65'],
  },
  {
    id: 8,
    title: 'Top 12 Assistive Technology Innovations',
    recognition: 'Zero Project 2026',
    logoCrop: '23 677 166 109',
    hosts: ['Tech Mahindra Foundation', 'Zero Project'],
    hostCrops: ['1021 727 166 73', '1189 725 246 68'],
  },
];

function MedalIcon() {
  return (
    <svg
      className="nx-award-card__medal"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="12" cy="9" r="6" stroke="#E5C16A" strokeWidth="1.8" />
      <path
        d="M12 6.2l.95 1.93 2.13.31-1.54 1.5.36 2.12L12 11.05l-1.9 1.01.36-2.12-1.54-1.5 2.13-.31L12 6.2Z"
        fill="#E5C16A"
      />
      <path
        d="M8.5 14.2L7 21l5-2.6L17 21l-1.5-6.8"
        stroke="#E5C16A"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SpriteLogo({ viewBox, className }) {
  return (
    <svg
      className={className}
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <image
        href="/images/journey_award_emblem.png"
        x="0"
        y="0"
        width="1488"
        height="837"
      />
    </svg>
  );
}

export default function AwardCard({ award, index, total = 8 }) {
  const stepLabel = String(index + 1).padStart(2, '0');
  const totalLabel = String(total).padStart(2, '0');

  return (
    <article className="nx-award-card" aria-label={`${award.title} — ${award.recognition}`}>
      <span className="nx-award-card__top-line" aria-hidden="true" />

      {/* Top Recognition Bar + Original Award Logo */}
      <div className="nx-award-card__head">
        <div className="nx-award-card__badge">
          <MedalIcon />
          <span>{award.recognition}</span>
        </div>
        <span className="nx-award-card__index">
          {stepLabel} / {totalLabel}
        </span>
      </div>

      {/* Primary Award Title + Proportionate Logo Container */}
      <div className="nx-award-card__main">
        <div className="nx-award-card__logo-box">
          <SpriteLogo viewBox={award.logoCrop} className="nx-award-card__logo-svg" />
        </div>
        <h3 className="nx-award-card__title">{award.title}</h3>
      </div>

      {/* Host Organization Chips */}
      <div className="nx-award-card__hosts" aria-label="Host organizations">
        {award.hosts.map((host) => (
          <span key={host} className="nx-award-card__chip">
            {host}
          </span>
        ))}
      </div>

      {/* Subtle Hosted-By Row with Original Host Logos */}
      <div className="nx-award-card__footer">
        <span className="nx-award-card__hosted-label">Hosted by</span>
        <div className="nx-award-card__host-logos">
          {award.hostCrops.map((crop, idx) => (
            <span key={`${award.id}-host-${idx}`} className="nx-award-card__host-logo-pill">
              <SpriteLogo viewBox={crop} className="nx-award-card__host-logo-svg" />
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
