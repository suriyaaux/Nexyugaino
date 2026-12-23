import { useEffect, useRef, useState } from 'react';
import ProductContactForm from '../../COMPONENTS/product_contact_form';

const SECTION_LABELS = [
  'Overview',
  'Purpose',
  'Features',
  'Ecosystem',
  'Organisations',
  'Community',
  'FAQ',
  'Get Started',
];

export default function ProductTwoPage() {
  const iframeRef = useRef(null);
  const [frameHeight, setFrameHeight] = useState(1200);
  const [scrollPct, setScrollPct] = useState(0);
  const [sectionTops, setSectionTops] = useState([]);
  const [activeSec, setActiveSec] = useState(0);

  const syncHeight = () => {
    const iframe = iframeRef.current;
    if (!iframe) return;
    try {
      const doc = iframe.contentDocument || iframe.contentWindow?.document;
      if (!doc) return;
      const next = Math.max(
        doc.documentElement?.scrollHeight || 0,
        doc.body?.scrollHeight || 0
      );
      if (next > 0) setFrameHeight(next);
    } catch {
      // ignore cross-origin access errors
    }
  };

  const syncScrollIntoIframe = () => {
    const iframe = iframeRef.current;
    if (!iframe) return;
    const rect = iframe.getBoundingClientRect();
    const viewTop = -rect.top;
    const viewBottom = viewTop + window.innerHeight;
    const totalScrollable = Math.max(1, rect.height - window.innerHeight);
    const pct = Math.max(0, Math.min(100, (viewTop / totalScrollable) * 100));
    setScrollPct(pct);

    if (sectionTops.length > 0) {
      let current = 0;
      const probe = viewTop + window.innerHeight * 0.35;
      for (let i = 0; i < sectionTops.length; i += 1) {
        if (probe >= sectionTops[i].top) current = i;
      }
      setActiveSec(current);
    }

    try {
      iframe.contentWindow?.postMessage(
        { type: 'KNOTKNEX_SCROLL_SYNC', viewTop, viewBottom },
        '*'
      );
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    const onMessage = (event) => {
      if (event.data?.type === 'KNOTKNEX_READY' && Array.isArray(event.data.sections)) {
        setSectionTops(event.data.sections);
        syncHeight();
        window.setTimeout(syncScrollIntoIframe, 60);
      }
    };
    window.addEventListener('message', onMessage);
    window.addEventListener('resize', syncHeight);
    window.addEventListener('scroll', syncScrollIntoIframe, { passive: true });
    window.setTimeout(syncScrollIntoIframe, 400);

    return () => {
      window.removeEventListener('message', onMessage);
      window.removeEventListener('resize', syncHeight);
      window.removeEventListener('scroll', syncScrollIntoIframe);
    };
  }, [sectionTops.length]);

  const jumpToSection = (index) => {
    const iframe = iframeRef.current;
    const sec = sectionTops[index];
    if (!iframe || !sec) return;
    const iframeDocTop = iframe.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: Math.max(0, iframeDocTop + sec.top - 84),
      behavior: 'smooth',
    });
  };

  return (
    <div style={{ width: '100%', paddingTop: 'clamp(72px, 8vw, 84px)', background: '#ffffff', position: 'relative' }}>
      {/* Top Scroll Reading Progress Hairline */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          height: '3px',
          width: `${scrollPct}%`,
          background: 'linear-gradient(90deg, #2e5e3b 0%, #7ed957 50%, #9fe870 100%)',
          zIndex: 1200,
          transition: 'width 0.12s linear',
          pointerEvents: 'none',
        }}
      />

      {/* Quick-Jump Section Rail (desktop) */}
      {sectionTops.length > 0 && (
        <nav
          aria-label="KnotKnex sections"
          style={{
            position: 'fixed',
            right: '16px',
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 90,
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            padding: '10px 7px',
            borderRadius: '9999px',
            background: 'rgba(255, 255, 255, 0.88)',
            border: '1px solid rgba(46, 94, 59, 0.16)',
            backdropFilter: 'blur(8px)',
            boxShadow: '0 8px 24px rgba(15, 32, 22, 0.1)',
          }}
          className="knotknex-section-rail"
        >
          {sectionTops.map((sec, idx) => {
            const active = idx === activeSec;
            const label = SECTION_LABELS[idx] || `Section ${idx + 1}`;
            return (
              <button
                key={sec.id || idx}
                type="button"
                title={label}
                aria-label={`Jump to ${label}`}
                aria-current={active ? 'true' : undefined}
                onClick={() => jumpToSection(idx)}
                style={{
                  width: '10px',
                  height: active ? '24px' : '10px',
                  borderRadius: '9999px',
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                  background: active ? '#2e5e3b' : 'rgba(46, 94, 59, 0.28)',
                  transition: 'all 0.28s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />
            );
          })}
        </nav>
      )}

      <style>{`@media (max-width: 1024px) { .knotknex-section-rail { display: none !important; } }`}</style>

      <iframe
        ref={iframeRef}
        src="/knotnex/index.html"
        title="KnotKnex"
        scrolling="no"
        onLoad={() => {
          syncHeight();
          window.setTimeout(() => {
            syncHeight();
            syncScrollIntoIframe();
          }, 280);
        }}
        style={{
          width: '100%',
          height: `${frameHeight}px`,
          border: 'none',
          display: 'block',
          overflow: 'hidden',
        }}
      />
      <ProductContactForm defaultProduct="knotknex" />
    </div>
  );
}
