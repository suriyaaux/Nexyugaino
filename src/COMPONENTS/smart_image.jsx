import { useState } from 'react';

export default function SmartImage({
  src,
  alt = '',
  className = '',
  style,
  loading = 'lazy',
  fallbackLabel,
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={className}
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'var(--bg-soft-green)',
          color: 'var(--text-secondary)',
          fontSize: '12px',
          fontWeight: 500,
          textAlign: 'center',
          padding: '8px',
          ...style,
        }}
        role={alt ? 'img' : undefined}
        aria-label={alt || undefined}
      >
        {fallbackLabel || alt || ''}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      loading={loading}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
