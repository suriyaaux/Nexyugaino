import { ModalIntent } from '../data/content';

interface HeroPhoneMockupProps {
  onOpenModal: (intent: Exclude<ModalIntent, null>) => void;
}

export function HeroPhoneMockup({ onOpenModal }: HeroPhoneMockupProps) {
  return (
    <div className="hero__phone-bezel" aria-label="KnotNex mobile app onboarding screen mockup">
      <div className="hero__phone-viewport">
        <div className="hero__phone-island" aria-hidden="true" />

        <div className="hero__phone-canvas">
          <div
            style={{
              width: 412,
              height: 917,
              position: 'relative',
              background: '#6336EB',
              overflow: 'hidden',
            }}
          >
            {/* Concentric rings */}
            <div
              style={{
                width: 253,
                height: 253,
                left: 80,
                top: 21,
                position: 'absolute',
                borderRadius: 9999,
                outline: '2px rgba(254, 254, 254, 0.2) solid',
              }}
            />
            <div
              style={{
                width: 419,
                height: 419,
                left: -3,
                top: -62,
                position: 'absolute',
                borderRadius: 9999,
                outline: '2px rgba(254, 254, 254, 0.16) solid',
              }}
            />
            <div
              style={{
                width: 589,
                height: 589,
                left: -88,
                top: -147,
                position: 'absolute',
                borderRadius: 9999,
                outline: '2px rgba(254, 254, 254, 0.12) solid',
              }}
            />

            {/* App Logo */}
            <img
              src="/images/knotnex-logo-white.png"
              alt="KnotNex logo"
              width={126}
              height={113}
              style={{
                width: 126,
                height: 113,
                left: 143,
                top: 91,
                position: 'absolute',
                objectFit: 'contain',
              }}
            />

            {/* Character Illustration */}
            <img
              src="/images/hero-character.png"
              alt="KnotNex inclusive community character illustration"
              width={194}
              height={243}
              style={{
                width: 194,
                height: 243,
                left: 110,
                top: 269,
                position: 'absolute',
                objectFit: 'contain',
              }}
            />

            {/* Lower gradient & copy overlay */}
            <div
              style={{
                width: 412,
                height: 508,
                left: 0,
                top: 439,
                position: 'absolute',
                background: 'linear-gradient(360deg, #6336EB 48%, rgba(99, 54, 235, 0) 100%)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: 37,
                  height: 6,
                  left: 168,
                  top: 324,
                  position: 'absolute',
                  background: '#FEFEFE',
                  borderRadius: 48,
                }}
              />
              <div
                style={{
                  width: 16,
                  height: 6,
                  left: 209,
                  top: 324,
                  position: 'absolute',
                  background: '#CFC1F9',
                  borderRadius: 48,
                }}
              />
              <div
                style={{
                  width: 16,
                  height: 6,
                  left: 228,
                  top: 324,
                  position: 'absolute',
                  background: '#CFC1F9',
                  borderRadius: 48,
                }}
              />

              <div
                style={{
                  width: 304,
                  left: 54,
                  top: 134,
                  position: 'absolute',
                  textAlign: 'center',
                  lineHeight: 1.18,
                }}
              >
                <span
                  style={{
                    color: '#FEFEFE',
                    fontSize: 32,
                    fontFamily: "'Google Sans', 'Poppins', sans-serif",
                    fontWeight: 700,
                    overflowWrap: 'break-word',
                  }}
                >
                  Empowering
                  <br />
                </span>
                <span
                  style={{
                    color: '#FEFEFE',
                    fontSize: 32,
                    fontFamily: "'Scaver', Georgia, serif",
                    fontWeight: 800,
                    overflowWrap: 'break-word',
                  }}
                >
                  Every
                </span>
                <span
                  style={{
                    color: '#FEFEFE',
                    fontSize: 32,
                    fontFamily: "'Google Sans', 'Poppins', sans-serif",
                    fontWeight: 700,
                    overflowWrap: 'break-word',
                  }}
                >
                  {' '}
                  Ability
                </span>
              </div>

              <div
                style={{
                  width: 304,
                  left: 54,
                  top: 238,
                  position: 'absolute',
                  textAlign: 'center',
                  color: '#FEFEFE',
                  fontSize: 14,
                  lineHeight: 1.45,
                  fontFamily: "'Google Sans', 'Poppins', sans-serif",
                  fontWeight: 400,
                  overflowWrap: 'break-word',
                }}
              >
                Connect specially abled individuals with NGOs, service providers, volunteers, and
                organizations—all in one inclusive platform.
              </div>

              <button
                type="button"
                onClick={() => onOpenModal('join')}
                style={{
                  width: 364,
                  paddingLeft: 24,
                  paddingRight: 24,
                  paddingTop: 20,
                  paddingBottom: 20,
                  left: 24,
                  top: 362,
                  position: 'absolute',
                  background: '#FEFEFE',
                  borderRadius: 32,
                  border: 'none',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: 10,
                  display: 'inline-flex',
                  cursor: 'pointer',
                }}
              >
                <span
                  style={{
                    color: '#6336EB',
                    fontSize: 16,
                    fontFamily: "'Google Sans', 'Poppins', sans-serif",
                    fontWeight: 500,
                  }}
                >
                  Get Started
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
