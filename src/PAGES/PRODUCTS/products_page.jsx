import { useEffect, useRef, useState } from 'react';
import ActionButton from '../../COMPONENTS/action_button';
import {
  gsap,
  prefersReducedMotion,
  ScrollTrigger,
} from '../../COMPONENTS/gsap_helpers';
import {
  BookOpenIcon,
  CompassIcon,
  HeadphonesIcon,
} from '../../COMPONENTS/icons';
import Marquee from '../../COMPONENTS/marquee';
import PillBadge from '../../COMPONENTS/pill_badge';
import ProductContactForm from '../../COMPONENTS/product_contact_form';
import SmartImage from '../../COMPONENTS/smart_image';
import { ASSETS } from '../../DATA/assets';
import './products_page.css';

const BRAILLE_LETTERS = [
  { letter: 'A', dots: [1], label: 'A is Dots 1', speech: 'A. A is dot 1.' },
  { letter: 'B', dots: [1, 2], label: 'B is Dots 1, 2', speech: 'B. B is dots 1 and 2.' },
  { letter: 'C', dots: [1, 4], label: 'C is Dots 1, 4', speech: 'C. C is dots 1 and 4.' },
];

const ENV_SLIDES = [
  {
    id: 'audio-study',
    title: 'Flexible Audio Study',
    desc: 'Includes a headphone jack for private concentration.',
  },
  {
    id: 'tactile',
    title: 'Intuitive Tactile Navigation',
    desc: 'Dedicated physical buttons.',
  },
  {
    id: 'multi-subject',
    title: 'Multi-Subject Learning',
    desc: 'Book-based audio modules support.',
  },
];

function renderEnvSlideIcon(id) {
  if (id === 'audio-study') {
    return (
      <svg width="46" height="46" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <g transform="rotate(-38 24 24)">
          <rect x="20" y="6" width="8" height="10" rx="1.5" fill="#7B6A5B" />
          <rect x="22" y="2" width="4" height="5" rx="1" fill="#A69788" />
          <rect x="17" y="16" width="14" height="18" rx="3" fill="#6D5C4E" />
          <rect x="21" y="34" width="6" height="10" rx="2" fill="#8C7B6B" />
        </g>
      </svg>
    );
  }
  if (id === 'tactile') {
    return (
      <svg width="54" height="46" viewBox="0 0 56 46" fill="none" aria-hidden="true">
        <rect x="2" y="13" width="14" height="20" rx="3" fill="#7B6A5B" />
        <path d="M12 18L6.5 23L12 28V18Z" fill="#EFE7DE" />
        <path d="M22 13L34 23L22 33V13Z" fill="#7B6A5B" />
        <rect x="40" y="13" width="14" height="20" rx="3" fill="#7B6A5B" />
        <path d="M44 18L49.5 23L44 28V18Z" fill="#EFE7DE" />
      </svg>
    );
  }
  return <BookOpenIcon size={46} color="#7B6A5B" />;
}

const ENV_SLIDES_LOOP = [...ENV_SLIDES, ...ENV_SLIDES, ...ENV_SLIDES];
const ENV_LOOP_BASE = ENV_SLIDES.length; // 3 (middle copy: indices 3, 4, 5)
const ENV_STEP_MS = 5600;
const ENV_TRANSITION_MS = 1850;

const VITHARA_TESTIMONIALS = [
  {
    id: 'akshay-saxena',
    name: 'Akshay Saxena',
    role: 'Co-Founder, Avanti Fellows',
    org: 'Avanti Fellows',
    avatar: '/images/testimonial_akshay.jpg',
    quote:
      'I see how this can bridge gaps in access and empower every child to learn with confidence.',
  },
  {
    id: 'librarian-chetna',
    name: 'Librarian',
    role: 'Chetna Trust',
    org: 'Chetna Trust',
    avatar: '/images/testimonial_librarian.jpg',
    quote:
      'As a librarian, I’m amazed — these tactile books make reading more inclusive and joyful for all learners. It will help our children a lot.',
  },
  {
    id: 'dr-tk-bansal',
    name: 'Dr. T K Bansal',
    role: 'Trustee & Founder, Blind to Visionaries Trust',
    org: 'Blind to Visionaries',
    avatar: '/images/testimonial_bansal.jpg',
    quote:
      'Out of a scale of 10, I’ll give it an 11 — it’s that impactful! I truly love this product.',
  },
  {
    id: 'dr-suman-jinger',
    name: 'Dr. Suman Jinger',
    role: 'Founder & Director, Nurturing Tatvas Agrocare',
    org: 'Nurturing Tatvas',
    avatar: '/images/testimonial_suman.jpg',
    quote:
      'A brilliant idea that makes inclusive education a reality for learners who need it most.',
  },
  {
    id: 'menaga',
    name: 'Menaga',
    role: 'Psychologist, Agam Wellness Center',
    org: 'Agam Wellness',
    avatar: '/images/testimonial_menaga.jpg',
    quote:
      'This is what true inclusive education really means — thoughtful, practical, and empowering.',
  },
  {
    id: 'kaviraj-prithvi',
    name: 'Kaviraj Prithvi',
    role: 'Founder, Udot',
    org: 'Udot',
    avatar: '/images/testimonial_kaviraj.jpg',
    quote:
      'This will help children learn easily and independently — such a meaningful product.',
  },
  {
    id: 'phalgun-nagendran',
    name: 'Phalgun Nagendran',
    role: 'HR Leader, Renault Nissan Tech & Business Center',
    org: 'Renault Nissan Tech',
    avatar: '/images/testimonial_phalgun.jpg',
    quote:
      'Wow, this is such a cool and thoughtfully engineered assistive product.',
  },
];

const STORY_AUTO_DELAY_MS = 4800;

function QuoteMarkIcon({ size = 24, color = '#173a25' }) {
  return (
    <svg width={size} height={size * 0.78} viewBox="0 0 28 22" fill="none" aria-hidden="true">
      <path
        d="M0 22V12.4C0 5.3 4.1 1.2 10.6 0L12.1 3.2C8.1 4.2 6.2 6.7 6 10.4H11.2V22H0ZM16.8 22V12.4C16.8 5.3 20.9 1.2 27.4 0L28.9 3.2C24.9 4.2 23 6.7 22.8 10.4H28V22H16.8Z"
        fill={color}
      />
    </svg>
  );
}

// Standard 6-dot Braille grid order: left column (1,2,3), right column (4,5,6)
const BRAILLE_GRID_DOTS = [1, 4, 2, 5, 3, 6];

export default function ProductsPage({ onNavigate }) {
  const [letterIdx, setLetterIdx] = useState(0);
  const [trackIdx, setTrackIdx] = useState(ENV_LOOP_BASE);
  const [isInstant, setIsInstant] = useState(false);
  const [spotlightBook, setSpotlightBook] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [activeStoryIdx, setActiveStoryIdx] = useState(0);
  const [isStoryPaused, setIsStoryPaused] = useState(false);

  useEffect(() => {
    if (isStoryPaused || prefersReducedMotion()) return undefined;
    const timer = window.setTimeout(() => {
      setActiveStoryIdx((prev) => (prev + 1) % VITHARA_TESTIMONIALS.length);
    }, STORY_AUTO_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [activeStoryIdx, isStoryPaused]);
  const pageRef = useRef(null);
  const scrollRafRef = useRef(0);
  const spotlightTimerRef = useRef(0);
  const bookRef = useRef(null);
  const speakTimerRef = useRef(0);
  const autoSpokeRef = useRef(false);

  const currentLetter = BRAILLE_LETTERS[letterIdx];
  const slideIdx = ((trackIdx % ENV_LOOP_BASE) + ENV_LOOP_BASE) % ENV_LOOP_BASE;

  const stopSpeaking = () => {
    if (speakTimerRef.current) {
      window.clearTimeout(speakTimerRef.current);
      speakTimerRef.current = 0;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore browser cancel errors
      }
    }
    setIsSpeaking(false);
  };

  const speakLetter = (item) => {
    if (!item || typeof window === 'undefined') return;
    stopSpeaking();

    if ('speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function') {
      try {
        const synth = window.speechSynthesis;
        const utterance = new window.SpeechSynthesisUtterance(item.speech || item.label);
        const voices = synth.getVoices?.() || [];
        const preferred =
          voices.find((v) => v.lang === 'en-IN') ||
          voices.find((v) => v.lang === 'en-GB') ||
          voices.find((v) => v.lang === 'en-US') ||
          voices.find((v) => v.lang?.toLowerCase().startsWith('en'));
        if (preferred) utterance.voice = preferred;
        utterance.lang = preferred?.lang || 'en-US';
        utterance.rate = 0.88;
        utterance.pitch = 1.0;
        utterance.volume = 1.0;

        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => {
          if (speakTimerRef.current) {
            window.clearTimeout(speakTimerRef.current);
            speakTimerRef.current = 0;
          }
          setIsSpeaking(false);
        };
        utterance.onerror = () => {
          if (speakTimerRef.current) {
            window.clearTimeout(speakTimerRef.current);
            speakTimerRef.current = 0;
          }
          setIsSpeaking(false);
        };

        setIsSpeaking(true);
        // Safari/Chrome safety: resume in case synth is paused
        if (synth.paused) synth.resume();
        synth.speak(utterance);

        // Safety fallback so indicator never stays stuck
        speakTimerRef.current = window.setTimeout(() => {
          setIsSpeaking(false);
          speakTimerRef.current = 0;
        }, 3200);
        return;
      } catch {
        setIsSpeaking(false);
      }
    }

    // Minimal Web Audio chime fallback if SpeechSynthesis is unavailable
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = 523.25;
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      setIsSpeaking(true);
      osc.start();
      osc.stop(ctx.currentTime + 0.36);
      speakTimerRef.current = window.setTimeout(() => {
        setIsSpeaking(false);
        ctx.close?.();
      }, 400);
    } catch {
      setIsSpeaking(false);
    }
  };

  const selectLetter = (nextIdx) => {
    const normalized = ((nextIdx % BRAILLE_LETTERS.length) + BRAILLE_LETTERS.length) % BRAILLE_LETTERS.length;
    setLetterIdx(normalized);
    speakLetter(BRAILLE_LETTERS[normalized]);
  };

  // Micro-transition on Braille letter & active dots when switching letters
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const node = bookRef.current;
    if (!node) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.braille-book__letter',
        { scale: 0.84, opacity: 0.35, y: 8 },
        { scale: 1, opacity: 1, y: 0, duration: 0.42, ease: 'power3.out' }
      );
      gsap.fromTo(
        '.braille-dot--active',
        { scale: 0.65 },
        { scale: 1.1, duration: 0.36, stagger: 0.06, ease: 'back.out(2)' }
      );
    }, node);

    return () => ctx.revert();
  }, [letterIdx]);

  // Coordinated GSAP & ScrollTrigger choreography across the entire Vithara page
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    let refreshTimer;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // -----------------------------------------------------------------
      // 1. HERO ENTRANCE TIMELINE (all viewports)
      // -----------------------------------------------------------------
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      heroTl
        .fromTo(
          '.vithara-hero__badge',
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.62 }
        )
        .fromTo(
          '.vh-line-inner',
          { yPercent: 108, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.85, stagger: 0.14 },
          0.1
        )
        .fromTo(
          '.vithara-hero__desc',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.72, ease: 'power2.out' },
          0.34
        )
        .fromTo(
          '.vithara-hero__actions > *',
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.62, stagger: 0.1 },
          0.48
        )
        .fromTo(
          '.vithara-hero__caption',
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5 },
          0.62
        )
        .fromTo(
          '.vithara-hero__media',
          {
            clipPath: 'inset(10% 6% 10% 6% round 26px)',
            opacity: 0.8,
          },
          {
            clipPath: 'inset(0% 0% 0% 0% round 24px)',
            opacity: 1,
            duration: 1.05,
            ease: 'power3.out',
          },
          0.2
        )
        .fromTo(
          '.vithara-hero__media img',
          { scale: 1.09 },
          { scale: 1, duration: 1.15, ease: 'power2.out' },
          0.2
        )
        .fromTo(
          '.vithara-hero__media-meta',
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55 },
          0.74
        )
        .fromTo(
          '.vithara-pillar',
          { y: 22, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.68, stagger: 0.11 },
          0.56
        );

      // Subtle continuous floating on the 3D open book
      gsap.to('.braille-book-float', {
        y: -8,
        duration: 3.8,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      });

      // -----------------------------------------------------------------
      // 2. DESKTOP (>= 768px) — Directional Reveals, Clip-Path & Parallax
      // -----------------------------------------------------------------
      mm.add('(min-width: 768px)', () => {
        // Subtle parallax zoom on hero visual as user scrolls away
        gsap.fromTo(
          '.vithara-hero__media-wrap',
          { y: 0 },
          {
            y: -26,
            ease: 'none',
            scrollTrigger: {
              trigger: '.vithara-hero',
              start: 'top top',
              end: 'bottom top',
              scrub: 1.1,
            },
          }
        );

        // Open 3D Book entrance + switcher + opposite-side heading/CTA split
        const bookTl = gsap.timeline({
          scrollTrigger: {
            trigger: '#vithara-book-demo',
            start: 'top 78%',
            toggleActions: 'play none none reverse',
          },
          defaults: { ease: 'power3.out' },
        });
        bookTl
          .fromTo(
            '.braille-book',
            { scale: 0.9, opacity: 0, y: 28 },
            { scale: 1, opacity: 1, y: 0, duration: 0.95 }
          )
          .fromTo(
            '.letter-switcher__btn',
            { y: 14, opacity: 0, scale: 0.88 },
            { y: 0, opacity: 1, scale: 1, duration: 0.55, stagger: 0.06 },
            0.35
          )
          .fromTo(
            '.vithara-demo-head__left > *',
            { x: -32, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.78, stagger: 0.12 },
            0.28
          )
          .fromTo(
            '.vithara-demo-head__right',
            { x: 32, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.75 },
            0.42
          );

        // Adaptive Learning Environment — header from left, clip-path card, parallax bg
        const envTl = gsap.timeline({
          scrollTrigger: {
            trigger: '#vithara-env',
            start: 'top 78%',
            toggleActions: 'play none none reverse',
          },
          defaults: { ease: 'power3.out' },
        });
        envTl
          .fromTo(
            '.adaptive-header',
            { x: -36, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.78 }
          )
          .fromTo(
            '.adaptive-card',
            {
              clipPath: 'inset(6% 0% 6% 0% round 22px)',
              scale: 0.98,
              opacity: 0.85,
            },
            {
              clipPath: 'inset(0% 0% 0% 0% round 20px)',
              scale: 1,
              opacity: 1,
              duration: 1.05,
            },
            0.16
          )
          .fromTo(
            '.adaptive-card__stage',
            { x: 28, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.75 },
            0.42
          )
          .fromTo(
            '.adaptive-card__dots',
            { y: 12, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5 },
            0.56
          );

        gsap.fromTo(
          '.adaptive-card__bg img',
          { yPercent: -3, scale: 1.08 },
          {
            yPercent: 3,
            scale: 1.08,
            ease: 'none',
            scrollTrigger: {
              trigger: '#vithara-env',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.2,
            },
          }
        );

        // Testimonials bento reveal
        const storyTl = gsap.timeline({
          scrollTrigger: {
            trigger: '#vithara-testimonials',
            start: 'top 78%',
            toggleActions: 'play none none reverse',
          },
          defaults: { ease: 'power3.out' },
        });
        storyTl
          .fromTo(
            '.vt-header > *',
            { y: 18, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, stagger: 0.08 }
          )
          .fromTo(
            '.vt-feature, .vt-card',
            { y: 22, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.68, stagger: 0.07 },
            0.16
          );

        // Contact Form — opposite left/right reveal
        const contactTl = gsap.timeline({
          scrollTrigger: {
            trigger: '#product-contact',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
          defaults: { ease: 'power3.out' },
        });
        contactTl
          .fromTo(
            '.pc-bento__left',
            { x: -30, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.78 }
          )
          .fromTo(
            '.pc-form-card',
            { x: 30, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.78 },
            0.12
          );
      });

      // -----------------------------------------------------------------
      // 3. MOBILE (< 768px) — Shorter-Distance Entrances, No Scrub
      // -----------------------------------------------------------------
      mm.add('(max-width: 767px)', () => {
        gsap.fromTo(
          '.braille-book, .letter-switcher, .vithara-demo-head__left, .vithara-demo-head__right',
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '#vithara-book-demo',
              start: 'top 86%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        gsap.fromTo(
          '.adaptive-header, .adaptive-card',
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.12,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '#vithara-env',
              start: 'top 86%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        gsap.fromTo(
          '.vt-header, .vt-feature, .vt-card',
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.62,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '#vithara-testimonials',
              start: 'top 88%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        gsap.fromTo(
          '.pc-bento__left, .pc-form-card',
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.12,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '#product-contact',
              start: 'top 88%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });

      refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 250);
      return () => {
        window.clearTimeout(refreshTimer);
        mm.revert();
      };
    }, pageRef);

    return () => {
      window.clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const timer = window.setInterval(() => {
      setIsInstant(false);
      setTrackIdx((prev) => prev + 1);
    }, ENV_STEP_MS);

    return () => {
      window.clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    if (trackIdx < ENV_LOOP_BASE * 2) return undefined;

    const resetTimer = window.setTimeout(() => {
      setIsInstant(true);
      setTrackIdx((prev) => prev - ENV_LOOP_BASE);
    }, ENV_TRANSITION_MS);

    return () => window.clearTimeout(resetTimer);
  }, [trackIdx]);

  useEffect(() => {
    if (!isInstant) return undefined;
    const raf = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => setIsInstant(false));
    });
    return () => window.cancelAnimationFrame(raf);
  }, [isInstant]);

  useEffect(() => {
    const node = bookRef.current;
    if (!node || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !autoSpokeRef.current) {
            autoSpokeRef.current = true;
            // Attempt automatic pronunciation when the letter first appears (browsers may require prior interaction)
            speakLetter(BRAILLE_LETTERS[0]);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.45 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      stopSpeaking();
      if (scrollRafRef.current) window.cancelAnimationFrame(scrollRafRef.current);
      if (spotlightTimerRef.current) window.clearTimeout(spotlightTimerRef.current);
    };
  }, []);

  const smoothScrollToSection = (e, targetId, onArrive) => {
    e.preventDefault();
    const target = document.getElementById(targetId);
    if (!target) return;

    const getEndY = () => {
      const navOffset =
        parseFloat(
          window.getComputedStyle(document.documentElement).getPropertyValue('--navbar-height')
        ) || 100;
      return Math.max(
        0,
        target.getBoundingClientRect().top + window.scrollY - navOffset + 12
      );
    };

    const endY = getEndY();

    if (prefersReducedMotion()) {
      window.scrollTo(0, endY);
      return;
    }

    if (scrollRafRef.current) window.cancelAnimationFrame(scrollRafRef.current);
    if (spotlightTimerRef.current) window.clearTimeout(spotlightTimerRef.current);

    const startY = window.scrollY;
    const distance = Math.abs(endY - startY);
    const duration = Math.min(1100, Math.max(680, distance * 0.38));
    let startTime = 0;

    // Gentle ease-out cubic scroll; recomputes target Y on each frame in case content-visibility expands
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const currentEndY = getEndY();
      window.scrollTo(0, startY + (currentEndY - startY) * eased);

      if (t < 1) {
        scrollRafRef.current = window.requestAnimationFrame(step);
      } else {
        scrollRafRef.current = 0;
        if (onArrive) onArrive(target);
      }
    };

    scrollRafRef.current = window.requestAnimationFrame(step);
  };

  const handleExploreClick = (e) => {
    smoothScrollToSection(e, 'vithara-book-demo', () => {
      setSpotlightBook(false);
      window.requestAnimationFrame(() => {
        setSpotlightBook(true);
        // Trigger audible pronunciation when arriving via user click
        autoSpokeRef.current = true;
        speakLetter(currentLetter);
        spotlightTimerRef.current = window.setTimeout(() => {
          setSpotlightBook(false);
        }, 950);
      });
    });
  };

  const handleEnquireClick = (e) => {
    smoothScrollToSection(e, 'product-contact', (section) => {
      const shell = section.querySelector('.product-contact__shell');
      if (!shell) return;
      shell.classList.remove('product-contact__shell--spotlight');
      void shell.offsetWidth;
      shell.classList.add('product-contact__shell--spotlight');
      spotlightTimerRef.current = window.setTimeout(() => {
        shell.classList.remove('product-contact__shell--spotlight');
      }, 950);
    });
  };

  const selectSlide = (idx) => {
    setIsInstant(false);
    setTrackIdx(ENV_LOOP_BASE + idx);
  };

  return (
    <div className="vithara-page" ref={pageRef}>
      {/* Hero Frame (Hero + Marquee locked to a single desktop viewport) */}
      <div className="vithara-hero-frame">
        <section className="vithara-hero">
        <div className="container">
          <div className="vithara-hero__grid">
            <div className="vithara-hero__left">
              <div className="vithara-hero__content">
                <div className="vithara-hero__badge">
                  <PillBadge label="NEXYUGA PRODUCT · VITHARA" />
                </div>
                <h1 className="vithara-hero__title">
                  <span className="vh-line">
                    <span className="vh-line-inner">Learning Beyond Sight.</span>
                  </span>
                  <span className="vh-line">
                    <span className="vh-line-inner vithara-hero__italic">
                      Exploring Through Touch.
                    </span>
                  </span>
                </h1>
                <p className="vithara-hero__desc">
                  Vithara combines tactile Braille and synchronized audio to make
                  learning more accessible for visually impaired learners.
                </p>
                <div className="vithara-hero__actions">
                  <ActionButton
                    label="Explore Vithara"
                    variant="green"
                    href="#vithara-book-demo"
                    onClick={handleExploreClick}
                  />
                  <a
                    href="#product-contact"
                    className="btn-outline-pill"
                    onClick={handleEnquireClick}
                  >
                    Enquire About Vithara
                  </a>
                </div>
                <span className="vithara-hero__caption">
                  Touch · Listen · Learn
                </span>
              </div>

              <div className="vithara-pillars">
                <div className="vithara-pillar">
                  <span className="vithara-pillar__icon" aria-hidden="true">
                    <CompassIcon size={20} color="#2E5E3B" />
                  </span>
                  <h2 className="vithara-pillar__title">Touch</h2>
                  <p className="vithara-pillar__desc">Explore tactile content</p>
                </div>
                <div className="vithara-pillar">
                  <span className="vithara-pillar__icon" aria-hidden="true">
                    <HeadphonesIcon size={20} color="#2E5E3B" />
                  </span>
                  <h2 className="vithara-pillar__title">Listen</h2>
                  <p className="vithara-pillar__desc">Hear synchronized audio</p>
                </div>
                <div className="vithara-pillar">
                  <span className="vithara-pillar__icon" aria-hidden="true">
                    <BookOpenIcon size={20} color="#2E5E3B" />
                  </span>
                  <h2 className="vithara-pillar__title">Learn</h2>
                  <p className="vithara-pillar__desc">Build understanding</p>
                </div>
              </div>
            </div>

            <div className="vithara-hero__media-wrap">
              <div className="vithara-hero__media">
                <SmartImage
                  src={ASSETS.products.vitharaHero}
                  alt="Braille Learning Book and Audio Device"
                  loading="eager"
                  fallbackLabel="Add /images/products_vithara_hero.svg"
                />
              </div>
              <div className="vithara-hero__media-meta">
                <span>Tactile + Audio Learning</span>
                <span>01 / 04</span>
              </div>
            </div>
          </div>
        </div>
        </section>

        <Marquee />
      </div>

      {/* Interactive Braille Book Demo */}
      <section className="vithara-section" id="vithara-book-demo">
        <div className="container">
          <div className="vithara-demo-book-wrap" ref={bookRef}>
            <div className="braille-book-float">
            <div
              className={`braille-book${spotlightBook ? ' braille-book--spotlight' : ''}`}
            >
              <SmartImage
                src={ASSETS.products.vitharaBook}
                alt="Vithara open Braille learning book"
                className="braille-book__bg"
                fallbackLabel="Vithara Book"
              />
              <div className="braille-book__overlay">
                <div className="braille-book__letter-slot" aria-live="polite">
                  <span className="braille-book__letter">
                    {currentLetter.letter}
                  </span>
                </div>

                <div
                  className="braille-cell"
                  aria-label={`Braille pattern for ${currentLetter.letter}`}
                >
                  {BRAILLE_GRID_DOTS.map((dotNum) => (
                    <span
                      key={dotNum}
                      className={`braille-dot ${
                        currentLetter.dots.includes(dotNum)
                          ? 'braille-dot--active'
                          : ''
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  className={`braille-audio-pill${
                    isSpeaking ? ' braille-audio-pill--playing' : ''
                  }`}
                  aria-live="polite"
                  aria-pressed={isSpeaking}
                  aria-label={`Play pronunciation: ${currentLetter.label}`}
                  title="Click to hear pronunciation"
                  onClick={() => speakLetter(currentLetter)}
                >
                  <svg
                    className="braille-audio-pill__icon"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M11 5L6 9H2v6h4l5 4V5z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      className="braille-wave-1"
                      d="M15.54 8.46a5 5 0 0 1 0 7.07"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      className="braille-wave-2"
                      d="M19.07 4.93a10 10 0 0 1 0 14.14"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span>{currentLetter.label}</span>
                </button>
              </div>
            </div>
            </div>

            <div className="letter-switcher" aria-label="Select Braille letter">
              <button
                type="button"
                className="letter-switcher__btn"
                aria-label="Previous letter"
                onClick={() => selectLetter(letterIdx - 1)}
              >
                ‹
              </button>
              {BRAILLE_LETTERS.map((item, idx) => (
                <button
                  key={item.letter}
                  type="button"
                  className={`letter-switcher__btn ${
                    idx === letterIdx ? 'letter-switcher__btn--active' : ''
                  }`}
                  onClick={() => selectLetter(idx)}
                >
                  {item.letter}
                </button>
              ))}
              <button
                type="button"
                className="letter-switcher__btn"
                aria-label="Next letter"
                onClick={() => selectLetter(letterIdx + 1)}
              >
                ›
              </button>
            </div>
          </div>

          <div className="vithara-demo-head">
            <div className="vithara-demo-head__left">
              <h2 className="vithara-demo-head__title">
                Turning Every Touch Into a Learning Experience.
              </h2>
              <p className="vithara-demo-head__sub">
                Explore innovative products designed to empower abilities and
                make everyday experiences more accessible.
              </p>
            </div>

            <div className="vithara-demo-head__right">
              <ActionButton
                label="Contact Us"
                variant="green"
                onClick={() => {
                  const target = document.getElementById('product-contact');
                  if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Adaptive Learning */}
      <section className="vithara-section" id="vithara-env">
        <div className="container">
          <div className="adaptive-header">
            <div className="adaptive-header__eyebrow">
              HOW VITHARA TRANSFORMS LEARNING
            </div>
            <h2 className="adaptive-header__title">
              Adaptive learning in every environment.
            </h2>
          </div>

          <div className="adaptive-card">
            <div className="adaptive-card__bg">
              <SmartImage
                src={ASSETS.products.vitharaEnv}
                alt="Vithara adaptive learning environment"
                fallbackLabel="Add /images/products_vithara_env.svg"
              />
            </div>

            <div
              className="adaptive-card__stage"
              aria-live="polite"
              style={{ '--track-idx': trackIdx }}
            >
              <div
                className={`adaptive-card__track ${
                  isInstant ? 'adaptive-card__track--instant' : ''
                }`}
              >
                {ENV_SLIDES_LOOP.map((slide, idx) => {
                  const isActive = idx === trackIdx;
                  return (
                    <button
                      key={`${slide.id}-${idx}`}
                      type="button"
                      onClick={() => selectSlide(idx % ENV_LOOP_BASE)}
                      className={`adaptive-card__slide ${
                        isActive
                          ? 'adaptive-card__slide--active'
                          : 'adaptive-card__slide--ghost'
                      }`}
                    >
                      <div className="adaptive-card__icon-box">
                        {renderEnvSlideIcon(slide.id)}
                      </div>
                      <div className="adaptive-card__slide-text">
                        <h3>{slide.title}</h3>
                        <p>{slide.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="adaptive-card__dots">
              {ENV_SLIDES.map((slide, idx) => (
                <button
                  key={slide.title}
                  type="button"
                  className={`adaptive-card__dot ${
                    idx === slideIdx ? 'adaptive-card__dot--active' : ''
                  }`}
                  aria-label={`Show ${slide.title}`}
                  onClick={() => selectSlide(idx)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* User Stories / Testimonials Bento */}
      {(() => {
        const total = VITHARA_TESTIMONIALS.length;
        const featured = VITHARA_TESTIMONIALS[activeStoryIdx];
        const surrounding = [1, 2, 3, 4].map((offset) => {
          const idx = (activeStoryIdx + offset) % total;
          return { ...VITHARA_TESTIMONIALS[idx], index: idx };
        });
        const leftCards = surrounding.slice(0, 2);
        const rightCards = surrounding.slice(2, 4);
        const baseProgressPct = (activeStoryIdx / total) * 100;
        const segmentPct = (1 / total) * 100;

        const goStory = (nextIdx) => {
          setActiveStoryIdx(((nextIdx % total) + total) % total);
        };

        return (
          <section className="vithara-section vt-section" id="vithara-testimonials">
            <div
              className="container vt-shell"
              onMouseEnter={() => setIsStoryPaused(true)}
              onMouseLeave={() => setIsStoryPaused(false)}
              onFocus={() => setIsStoryPaused(true)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) {
                  setIsStoryPaused(false);
                }
              }}
            >
              <div className="vt-header">
                <div className="vt-header__left">
                  <span className="vt-pill">User Stories</span>
                  <h2 className="vt-title">
                    Trusted by Educators
                    <br />
                    &amp; Inclusive Leaders
                  </h2>
                </div>
                <p className="vt-lead">
                  Hear how educators, librarians, founders, and accessibility
                  advocates experience Vithara in real learning spaces.
                </p>
              </div>

              <div className="vt-bento">
                {/* Left Column — 2 White Quote Cards */}
                <div className="vt-side-col">
                  {leftCards.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="vt-card"
                      onClick={() => goStory(item.index)}
                      aria-label={`Highlight testimonial from ${item.name}`}
                    >
                      <span className="vt-card__quote-mark">
                        <QuoteMarkIcon size={22} color="#173a25" />
                      </span>
                      <p className="vt-card__quote">“{item.quote}”</p>
                      <div className="vt-card__author">
                        <img
                          src={item.avatar}
                          alt={item.name}
                          className="vt-card__avatar"
                          loading="lazy"
                        />
                        <div className="vt-card__author-text">
                          <span className="vt-card__name">{item.name}</span>
                          <span className="vt-card__role">{item.role}</span>
                        </div>
                        <span className="vt-card__org" title={item.org}>
                          ↗
                        </span>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Center Column — Tall Dark-Green Spotlight + Controls */}
                <div className="vt-center-col">
                  <article className="vt-feature" aria-live="polite">
                    <div className="vt-feature__rings" aria-hidden="true" />
                    <div className="vt-feature__top">
                      <div className="vt-feature__portrait-wrap">
                        <img
                          key={`portrait-${featured.id}`}
                          src={featured.avatar}
                          alt={featured.name}
                          className="vt-feature__portrait vt-anim-portrait"
                        />
                      </div>
                      <span className="vt-feature__counter">
                        0{activeStoryIdx + 1} / 0{total}
                      </span>
                    </div>

                    <div className="vt-feature__body" key={featured.id}>
                      <span className="vt-feature__quote-mark">
                        <QuoteMarkIcon size={20} color="#9fe870" />
                      </span>
                      <p className="vt-feature__quote">“{featured.quote}”</p>
                      <div className="vt-feature__author">
                        <div className="vt-feature__author-text">
                          <span className="vt-feature__name">{featured.name}</span>
                          <span className="vt-feature__role">{featured.role}</span>
                        </div>
                        <span className="vt-feature__org">{featured.org}</span>
                      </div>
                    </div>
                  </article>

                  <div className="vt-controls" aria-label="Browse user stories">
                    <button
                      type="button"
                      className="vt-controls__btn"
                      onClick={() => goStory(activeStoryIdx - 1)}
                      aria-label="Previous testimonial"
                    >
                      ‹
                    </button>
                    <div className="vt-controls__track" aria-hidden="true">
                      <span
                        className="vt-controls__fill-done"
                        style={{ width: `${baseProgressPct}%` }}
                      />
                      <span
                        key={`vt-timer-${activeStoryIdx}`}
                        className={`vt-controls__fill-active ${
                          isStoryPaused ? 'is-paused' : ''
                        }`}
                        style={{
                          left: `${baseProgressPct}%`,
                          width: `${segmentPct}%`,
                          animationDuration: `${STORY_AUTO_DELAY_MS}ms`,
                        }}
                      />
                    </div>
                    <button
                      type="button"
                      className="vt-controls__btn vt-controls__btn--primary"
                      onClick={() => goStory(activeStoryIdx + 1)}
                      aria-label="Next testimonial"
                    >
                      ›
                    </button>
                  </div>
                </div>

                {/* Right Column — 2 White Quote Cards */}
                <div className="vt-side-col">
                  {rightCards.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="vt-card"
                      onClick={() => goStory(item.index)}
                      aria-label={`Highlight testimonial from ${item.name}`}
                    >
                      <span className="vt-card__quote-mark">
                        <QuoteMarkIcon size={22} color="#173a25" />
                      </span>
                      <p className="vt-card__quote">“{item.quote}”</p>
                      <div className="vt-card__author">
                        <img
                          src={item.avatar}
                          alt={item.name}
                          className="vt-card__avatar"
                          loading="lazy"
                        />
                        <div className="vt-card__author-text">
                          <span className="vt-card__name">{item.name}</span>
                          <span className="vt-card__role">{item.role}</span>
                        </div>
                        <span className="vt-card__org" title={item.org}>
                          ↗
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>
        );
      })()}

      <ProductContactForm defaultProduct="vithara" />
    </div>
  );
}
