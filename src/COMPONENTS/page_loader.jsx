import './page_loader.css';

export default function PageLoader({ visible }) {
  return (
    <div
      className={`page-loader ${visible ? 'page-loader--visible' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading page"
      aria-hidden={!visible}
    >
      <div className="page-loader__mark" aria-hidden="true">
        <svg
          width="54"
          height="54"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Left blue chevron/triangle */}
          <path
            d="M8 32L32 12V52L8 32Z"
            fill="#0284C7"
          />
          {/* Right green chevron/triangle */}
          <path
            d="M56 32L32 12V52L56 32Z"
            fill="#5ACB2A"
          />
          {/* Center teal overlap diamond */}
          <path
            d="M32 12L43 32L32 52L21 32L32 12Z"
            fill="#0D9488"
          />
          {/* White N letterform */}
          <path
            d="M25.5 40.5V23.5H28.8L35.4 34.4V23.5H38.5V40.5H35.2L28.6 29.6V40.5H25.5Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>
    </div>
  );
}
