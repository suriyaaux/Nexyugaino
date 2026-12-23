export function ArrowUpRightIcon({ size = 14, color = 'currentColor' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ChevronRightIcon({ size = 14, color = 'currentColor' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M6 3.5L10.5 8L6 12.5"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SparkleBadgeIcon({ size = 16, color = '#111111' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M8 2.1C8.35 2.1 8.67 2.29 8.84 2.6L10.02 4.7C10.35 5.3 9.92 6.03 9.24 6.03H6.76C6.08 6.03 5.65 5.3 5.98 4.7L7.16 2.6C7.33 2.29 7.65 2.1 8 2.1Z"
        fill={color}
      />
      <circle cx="4.6" cy="10.7" r="2.6" fill={color} />
      <rect x="8.6" y="8.1" width="5.2" height="5.2" rx="1.3" fill={color} />
    </svg>
  );
}

export function LightningBadgeIcon({
  size = 17,
  color = '#292524',
  rotated = false,
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      style={rotated ? { transform: 'rotate(90deg)' } : undefined}
    >
      <path
        d="M9.4 1.6L3.4 9.1H7.6L6.6 14.4L12.6 6.9H8.4L9.4 1.6Z"
        fill={color}
        stroke={color}
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MedalIcon({ size = 22 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path d="M7 13L5 21L10 18.5L12 22V14" fill="#D31D1C" />
      <path d="M17 13L19 21L14 18.5L12 22V14" fill="#B91515" />
      <circle cx="12" cy="9" r="6.5" fill="#FDEA34" stroke="#E3980D" strokeWidth="1" />
      <circle cx="12" cy="9" r="4.5" fill="#FDEA34" stroke="#F8B818" strokeWidth="1" />
    </svg>
  );
}

export function HostPinIcon({ size = 12, color = '#2E5E3C' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="6" fill={color} />
    </svg>
  );
}

export function MenuIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 7H20M4 12H20M4 17H20"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CloseIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6 6L18 18M18 6L6 18"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BookOpenIcon({ size = 24, color = '#2E5E3B', strokeWidth = 2.2 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M2 5.5C2 4.67 2.67 4 3.5 4H9C10.66 4 12 5.34 12 7V19C12 17.9 11.1 17 10 17H3.5C2.67 17 2 16.33 2 15.5V5.5Z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <path
        d="M22 5.5C22 4.67 21.33 4 20.5 4H15C13.34 4 12 5.34 12 7V19C12 17.9 12.9 17 14 17H20.5C21.33 17 22 16.33 22 15.5V5.5Z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BrailleIcon({ size = 24, color = '#2E5E3B' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="6.5" cy="7.5" r="1.4" fill={color} />
      <circle cx="6.5" cy="12" r="1.4" stroke={color} strokeWidth="1.8" />
      <circle cx="6.5" cy="16.5" r="1.4" fill={color} />
      <circle cx="11.5" cy="7.5" r="1.4" stroke={color} strokeWidth="1.8" />
      <circle cx="11.5" cy="12" r="1.4" fill={color} />
      <circle cx="11.5" cy="16.5" r="1.4" stroke={color} strokeWidth="1.8" />
      <circle cx="17" cy="7.5" r="1.4" fill={color} />
      <circle cx="17" cy="12" r="1.4" fill={color} />
      <circle cx="17" cy="16.5" r="1.4" stroke={color} strokeWidth="1.8" />
    </svg>
  );
}

export function HeadphonesIcon({ size = 24, color = '#2E5E3B' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 13V12C4 7.58 7.58 4 12 4C16.42 4 20 7.58 20 12V13"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <rect x="3" y="13" width="4" height="6.5" rx="2" stroke={color} strokeWidth="2.2" />
      <rect x="17" y="13" width="4" height="6.5" rx="2" stroke={color} strokeWidth="2.2" />
    </svg>
  );
}

export function CompassIcon({ size = 24, color = '#2E5E3B' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="2.2" />
      <polygon
        points="15.5,8.5 13.5,13.5 8.5,15.5 10.5,10.5"
        stroke={color}
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="1" fill={color} />
    </svg>
  );
}

export function CalendarIcon({ size = 16, color = '#2E5E3B' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="4.5" width="18" height="16.5" rx="2.5" stroke={color} strokeWidth="2.4" />
      <path d="M8 2.5V6M16 2.5V6M3 9.5H21" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="8" cy="13.2" r="1.1" fill={color} />
      <circle cx="12" cy="13.2" r="1.1" fill={color} />
      <circle cx="16" cy="13.2" r="1.1" fill={color} />
      <circle cx="8" cy="17" r="1.1" fill={color} />
      <circle cx="12" cy="17" r="1.1" fill={color} />
      <circle cx="16" cy="17" r="1.1" fill={color} />
    </svg>
  );
}

export function HandshakeIcon({ size = 16, color = '#FEFEFE' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12.5 6.5L15.2 4.3C16.1 3.6 17.4 3.7 18.2 4.5L20.5 6.8C21.3 7.6 21.3 8.9 20.5 9.7L18 12.2M11.5 6.5L8.8 4.3C7.9 3.6 6.6 3.7 5.8 4.5L3.5 6.8C2.7 7.6 2.7 8.9 3.5 9.7L6 12.2"
        stroke={color}
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.2 12.4L10.8 17C11.5 17.7 12.5 17.7 13.2 17L17.8 12.4"
        stroke={color}
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 10.2L12 12.7L14.5 10.2"
        stroke={color}
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function StarburstDecor({ size = 76, color = '#164021' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <g fill={color}>
        <rect x="33" y="4" width="14" height="28" rx="1" />
        <rect x="33" y="48" width="14" height="28" rx="1" />
        <rect x="4" y="33" width="28" height="14" rx="1" />
        <rect x="48" y="33" width="28" height="14" rx="1" />
        <rect x="33" y="4" width="14" height="28" rx="1" transform="rotate(45 40 40)" />
        <rect x="33" y="48" width="14" height="28" rx="1" transform="rotate(45 40 40)" />
        <rect x="4" y="33" width="28" height="14" rx="1" transform="rotate(45 40 40)" />
        <rect x="48" y="33" width="28" height="14" rx="1" transform="rotate(45 40 40)" />
      </g>
    </svg>
  );
}

export function PeopleGroupIcon({ size = 16, color = '#2F3715' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="9" cy="8" r="3" fill={color} />
      <path d="M3.5 18.5C3.5 15.5 6 13.5 9 13.5C12 13.5 14.5 15.5 14.5 18.5" fill={color} />
      <circle cx="16.5" cy="9" r="2.4" fill={color} />
      <path d="M15 14C17.5 14 20 15.6 20.5 18.5H15.5" fill={color} />
    </svg>
  );
}

export function CameraIcon({ size = 16, color = '#111111' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M9 4.5H15L16.8 7H20C21.1 7 22 7.9 22 9V18.5C22 19.6 21.1 20.5 20 20.5H4C2.9 20.5 2 19.6 2 18.5V9C2 7.9 2.9 7 4 7H7.2L9 4.5Z"
        fill={color}
      />
      <circle cx="12" cy="13.5" r="3.6" fill="#E6FEE6" />
      <circle cx="12" cy="13.5" r="2" fill={color} />
    </svg>
  );
}

export function RoadPathIcon({ size = 16, color = '#2F3715' }) {
  return (
    <svg width={Math.round(size * 1.25)} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M15.5 3.5C12.5 5 11.2 7 13.4 9.2C15.8 11.6 15.2 14 10.6 16.5C7.6 18.1 6.8 19.8 7.5 21H3.2C2.4 18.6 4.2 15.8 8.8 13.8C12 12.4 12.6 10.8 10.5 8.8C8.6 7 10.2 4.6 14.5 3.5H15.5Z"
        fill={color}
      />
    </svg>
  );
}

export function TrophyIcon({ size = 22, color = '#164021', strokeWidth = 2.3 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7 4H17V10C17 12.76 14.76 15 12 15C9.24 15 7 12.76 7 10V4Z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <path
        d="M7 6H4.5C3.67 6 3 6.67 3 7.5V8.5C3 10.43 4.57 12 6.5 12H7M17 6H19.5C20.33 6 21 6.67 21 7.5V8.5C21 10.43 19.43 12 17.5 12H17"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path d="M12 15V19M8.5 19.5H15.5" stroke={color} strokeWidth="2.3" strokeLinecap="round" />
    </svg>
  );
}

export function CpuChipIcon({ size = 22, color = '#164021', strokeWidth = 2.3 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="6" y="6" width="12" height="12" rx="2" stroke={color} strokeWidth={strokeWidth} />
      <rect x="9.5" y="9.5" width="5" height="5" rx="0.8" stroke={color} strokeWidth={strokeWidth} />
      <path
        d="M9 3V6M12 3V6M15 3V6M9 18V21M12 18V21M15 18V21M3 9H6M3 12H6M3 15H6M18 9H21M18 12H21M18 15H21"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  );
}
