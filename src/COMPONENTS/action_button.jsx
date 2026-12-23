import { ArrowUpRightIcon } from './icons';

export default function ActionButton({
  label,
  variant = 'green',
  href,
  onClick,
  icon,
  showIcon = variant !== 'soft',
  className = '',
}) {
  const classes = `btn-pill btn-pill--${variant} ${className}`.trim();

  const content = (
    <>
      <span>{label}</span>
      {showIcon && (
        <span className="btn-pill__icon" aria-hidden="true">
          {icon || (
            <ArrowUpRightIcon
              size={14}
              color={variant === 'green' ? 'var(--color-brand-primary)' : 'var(--color-surface-offwhite)'}
            />
          )}
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={classes} onClick={onClick}>
      {content}
    </button>
  );
}
