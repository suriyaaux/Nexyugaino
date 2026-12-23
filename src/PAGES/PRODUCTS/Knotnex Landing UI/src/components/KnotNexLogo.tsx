interface KnotNexLogoProps {
  inverted?: boolean;
}

export function KnotNexLogo({ inverted = false }: KnotNexLogoProps) {
  return (
    <span className="knotnex-logo">
      <img
        src={inverted ? '/images/knotnex-logo-white.png' : '/images/knotnex-logo.png'}
        alt=""
        width={34}
        height={29}
        style={{ width: 34, height: 29, objectFit: 'contain' }}
        aria-hidden="true"
      />
      <span
        className="knotnex-logo__wordmark"
        style={inverted ? { color: '#FEFEFE' } : { color: '#14121D' }}
      >
        KnotNex
      </span>
    </span>
  );
}
