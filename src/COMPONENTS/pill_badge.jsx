import { SparkleBadgeIcon } from './icons';

export default function PillBadge({ label, icon }) {
  return (
    <div className="pill-badge">
      <span aria-hidden="true" style={{ display: 'inline-flex', alignItems: 'center' }}>
        {icon || <SparkleBadgeIcon size={16} color="#111111" />}
      </span>
      <span>{label}</span>
    </div>
  );
}
