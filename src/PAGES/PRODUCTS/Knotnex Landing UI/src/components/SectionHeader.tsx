interface SectionHeaderProps {
  eyebrow: string;
  headlineLead: string;
  headlineAccent: string;
  description?: string;
  align?: 'center' | 'left';
  headingId?: string;
}

export function SectionHeader({
  eyebrow,
  headlineLead,
  headlineAccent,
  description,
  align = 'center',
  headingId,
}: SectionHeaderProps) {
  return (
    <div
      className="section-header"
      style={align === 'left' ? { textAlign: 'left', margin: '0 0 36px' } : undefined}
    >
      <span className="eyebrow-pill">{eyebrow}</span>
      <h2 id={headingId} className="heading-text">
        {headlineLead} <span className="heading-accent">{headlineAccent}</span>
      </h2>
      {description ? <p className="body-text">{description}</p> : null}
    </div>
  );
}
