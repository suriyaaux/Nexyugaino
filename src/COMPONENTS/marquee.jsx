import './marquee.css';

const MARQUEE_ITEMS = [
  'Braille Literacy',
  'Vithara System',
  'Knotnex Community',
  'Independent Exploration',
  'CSR Partnerships',
  'Methodology',
  'Insights',
  'Research',
  'Tactile-Audio Learning',
];

export default function Marquee({ variant = 'green' }) {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      className={`marquee ${variant === 'white' ? 'marquee--white' : ''}`}
      role="region"
      aria-label="Key focus areas"
    >
      <div className="marquee__track">
        {repeated.map((label, idx) => (
          <div className="marquee__item" key={`${label}-${idx}`}>
            <span className="marquee__label">{label}</span>
            <span className="marquee__dot" aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  );
}
