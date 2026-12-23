import PillBadge from './pill_badge';

export default function SectionHeader({
  eyebrow,
  eyebrowIcon,
  title,
  description,
  align = 'left',
  className = '',
  titleClassName = '',
  descClassName = '',
}) {
  if (align === 'split') {
    return (
      <div className={className}>
        {eyebrow && <PillBadge label={eyebrow} icon={eyebrowIcon} />}
        <div className="section-split">
          {title && (
            <h2 className={`section-split__title ${titleClassName}`.trim()}>
              {title}
            </h2>
          )}
          {description && (
            <p className={`section-split__desc ${descClassName}`.trim()}>
              {description}
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className={className}
      style={
        align === 'center'
          ? { display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 14 }
          : { display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 16 }
      }
    >
      {eyebrow && <PillBadge label={eyebrow} icon={eyebrowIcon} />}
      {title && <h2 className={`type-h2 ${titleClassName}`.trim()}>{title}</h2>}
      {description && (
        <p className={`type-body ${descClassName}`.trim()}>{description}</p>
      )}
    </div>
  );
}
