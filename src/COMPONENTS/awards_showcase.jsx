import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AwardCard, { MILESTONE_AWARDS } from './award_card';
import './awards_showcase.css';

gsap.registerPlugin(ScrollTrigger);

// Uniform transition timings matched to Screen Recording 2026-12-17 103806.mp4
const TRANSITION = {
  travelVia: 1.15,
  travelSettle: 1.45,
  glowOut: 1.45,
  glowIn: 1.2,
  glowInDelay: 1.65, // Emerges right as the camera settles on the next stone
  cardFade: 2.0,
  crossfadeOffset: 0.9, // Next card starts fading in while previous card is halfway fading out
  milestoneHold: 1.4,
};

// Exact stone centers (% of our_journey_full.svg 1080x1532)
// Round tilted #124E36 discs inspired by our_jouney_stone_fade.svg, centered directly BEHIND each stone
const MILESTONES = [
  { id: 1, sx: 54.54, sy: 87.42, side: 'right', zoom: 1.22, stoneScale: 1.0, oval: { cx: 589.0, cy: 1339.3, rx: 78, ry: 48, rotate: -14 } },
  { id: 2, sx: 33.52, sy: 75.92, side: 'left', zoom: 1.24, stoneScale: 0.94, oval: { cx: 362.0, cy: 1163.1, rx: 72, ry: 44, rotate: -14 } },
  { id: 3, sx: 51.55, sy: 65.23, side: 'right', zoom: 1.26, stoneScale: 0.84, oval: { cx: 556.8, cy: 999.3, rx: 62, ry: 38, rotate: -14 } },
  { id: 4, sx: 58.01, sy: 49.72, side: 'right', zoom: 1.26, stoneScale: 0.8, oval: { cx: 626.5, cy: 761.7, rx: 58, ry: 36, rotate: -14 } },
  { id: 5, sx: 40.59, sy: 43.52, side: 'left', zoom: 1.26, stoneScale: 0.76, oval: { cx: 438.3, cy: 666.7, rx: 54, ry: 34, rotate: -14 } },
  { id: 6, sx: 43.89, sy: 32.75, side: 'left', zoom: 1.28, stoneScale: 0.68, oval: { cx: 474.0, cy: 501.7, rx: 46, ry: 29, rotate: -14 } },
  { id: 7, sx: 60.46, sy: 26.21, side: 'right', zoom: 1.28, stoneScale: 0.64, oval: { cx: 653.0, cy: 401.5, rx: 44, ry: 27, rotate: -14 } },
  { id: 8, sx: 49.45, sy: 18.44, side: 'right', zoom: 1.24, stoneScale: 0.56, oval: { cx: 534.0, cy: 282.5, rx: 32, ry: 20, rotate: -14 } },
];

export default function AwardsShowcase() {
  const stageRef = useRef(null);
  const viewportRef = useRef(null);
  const veilRef = useRef(null);
  const cameraRef = useRef(null);
  const path0Ref = useRef(null);
  const timelineRef = useRef(null);
  const progressRef = useRef(0);
  const currentStopIdxRef = useRef(0);
  const activeTweenRef = useRef(null);
  const isInViewRef = useRef(false);
  const glowRefs = useRef([]);
  const cardRefs = useRef([]);
  const mobileCardRefs = useRef([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isSectionActive, setIsSectionActive] = useState(false);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const viewport = viewportRef.current;
    const camera = cameraRef.current;
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!stage || !viewport || !camera || reducedMotion) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 901px)', () => {
      const glows = glowRefs.current.filter(Boolean);
      const cards = cardRefs.current.filter(Boolean);
      const path0 = path0Ref.current;
      const veil = veilRef.current;

      gsap.set(viewport, { scale: 1, borderRadius: 0 });
      if (veil) gsap.set(veil, { autoAlpha: 0 });

      gsap.set(glows, { autoAlpha: 0, scale: 0, svgOrigin: '0 0' });
      gsap.set(cards, { autoAlpha: 0, scale: 0.96 });
      if (path0) gsap.set(path0, { autoAlpha: 1 });
      gsap.set(camera, {
        x: 0,
        y: 0,
        scale: 1,
        transformOrigin: '0% 0%',
      });

      const getPointTransform = (sx, sy, zoom, side = 'right') => {
        const vw = viewport.clientWidth || window.innerWidth;
        const vh = viewport.clientHeight || window.innerHeight;
        const camW = camera.offsetWidth || vw;
        const camH = camera.offsetHeight || (camW * 1532) / 1080;

        const targetVx = side === 'right' ? 0.43 : 0.57;
        const targetVy = 0.64;

        let tx = vw * targetVx - (sx / 100) * camW * zoom;
        let ty = vh * targetVy - (sy / 100) * camH * zoom;

        const minTx = Math.min(0, vw - camW * zoom);
        const minTy = Math.min(0, vh - camH * zoom);
        tx = Math.max(minTx, Math.min(0, tx));
        ty = Math.max(minTy, Math.min(0, ty));

        return { x: tx, y: ty, scale: zoom };
      };

      // Non-pinned paused master timeline: page scrolling always stays 100% normal.
      // Progress is saved in progressRef so leaving and returning resumes right where you left off.
      const tl = gsap.timeline({
        paused: true,
        onUpdate: () => {
          const p = tl.progress();
          progressRef.current = p;
          const total = tl.duration();
          if (!total) return;
          let nearest = 0;
          let minDist = Infinity;
          for (let i = 0; i < MILESTONES.length; i += 1) {
            const t = tl.labels[`milestone-${MILESTONES[i].id}`];
            if (typeof t !== 'number') continue;
            const dist = Math.abs(p - t / total);
            if (dist < minDist) {
              minDist = dist;
              nearest = i;
            }
          }
          setActiveIdx((prev) => (prev === nearest ? prev : nearest));
        },
      });
      timelineRef.current = tl;

      // Resting label 0: Initial wide road composition
      tl.addLabel('intro');

      // Fade out our_journey_path_0.svg as camera leaves starting stage
      if (path0) {
        tl.to(path0, {
          autoAlpha: 0,
          duration: 0.55,
          ease: 'power1.inOut',
        });
      }

      // Reusable milestone transition with simultaneous card crossfade and stone-origin glow
      const addMilestoneTransition = (prevGlow, prevCard, m, nextGlow, nextCard) => {
        const tStart = tl.duration();

        // Outgoing card & stone glow depart simultaneously as camera starts moving
        if (prevCard) {
          tl.to(
            prevCard,
            {
              autoAlpha: 0,
              scale: 0.96,
              duration: TRANSITION.cardFade,
              ease: 'power1.inOut',
            },
            tStart
          );
        }
        if (prevGlow) {
          tl.to(
            prevGlow,
            {
              autoAlpha: 0,
              scale: 0,
              svgOrigin: '0 0',
              duration: TRANSITION.glowOut,
              ease: 'power2.inOut',
            },
            tStart
          );
        }

        // Camera travels continuously along winding road curve to next stone
        if (m.via) {
          tl.to(
            camera,
            {
              x: () => getPointTransform(m.via.sx, m.via.sy, m.via.zoom, m.side).x,
              y: () => getPointTransform(m.via.sx, m.via.sy, m.via.zoom, m.side).y,
              scale: m.via.zoom,
              duration: TRANSITION.travelVia,
              ease: 'sine.inOut',
            },
            tStart
          );
          tl.to(
            camera,
            {
              x: () => getPointTransform(m.sx, m.sy, m.zoom, m.side).x,
              y: () => getPointTransform(m.sx, m.sy, m.zoom, m.side).y,
              scale: m.zoom,
              duration: TRANSITION.travelSettle,
              ease: 'power2.out',
            },
            tStart + TRANSITION.travelVia
          );
        } else {
          tl.to(
            camera,
            {
              x: () => getPointTransform(m.sx, m.sy, m.zoom, m.side).x,
              y: () => getPointTransform(m.sx, m.sy, m.zoom, m.side).y,
              scale: m.zoom,
              duration: TRANSITION.travelVia + TRANSITION.travelSettle,
              ease: 'power2.inOut',
            },
            tStart
          );
        }

        // Incoming card crossfades smoothly; round green stone shadow zooms out from behind the stone
        const tEnter = prevCard ? tStart + TRANSITION.crossfadeOffset : tStart + TRANSITION.travelVia * 0.8;
        const tGlowEnter = prevGlow ? tStart + TRANSITION.glowInDelay : tStart + TRANSITION.travelVia * 0.9;
        tl.to(
          nextGlow,
          {
            autoAlpha: 1,
            scale: 1,
            svgOrigin: '0 0',
            duration: TRANSITION.glowIn,
            ease: 'power2.out',
          },
          tGlowEnter
        );
        tl.to(
          nextCard,
          {
            autoAlpha: 1,
            scale: 1,
            duration: TRANSITION.cardFade,
            ease: 'power1.inOut',
          },
          tEnter
        );

        // Hold phase once settled: steady camera, subtle calm pulse, sharp readable card
        const tHold = Math.max(
          tStart + TRANSITION.travelVia + TRANSITION.travelSettle,
          tEnter + TRANSITION.cardFade,
          tGlowEnter + TRANSITION.glowIn
        );
        tl.addLabel(`milestone-${m.id}`, tHold);
        tl.to(
          nextGlow,
          {
            scale: 1.03,
            svgOrigin: '0 0',
            duration: TRANSITION.milestoneHold * 0.5,
            ease: 'sine.inOut',
          },
          tHold
        );
        tl.to(
          nextGlow,
          {
            scale: 1,
            svgOrigin: '0 0',
            duration: TRANSITION.milestoneHold * 0.5,
            ease: 'sine.inOut',
          },
          tHold + TRANSITION.milestoneHold * 0.5
        );
      };

      MILESTONES.forEach((m, idx) => {
        const nextGlow = glows[idx];
        const nextCard = cards[idx];
        if (!nextGlow || !nextCard) return;
        const prevGlow = idx > 0 ? glows[idx - 1] : null;
        const prevCard = idx > 0 ? cards[idx - 1] : null;
        addMilestoneTransition(prevGlow, prevCard, m, nextGlow, nextCard);
      });

      // Exit final milestone smoothly and return camera to starting stage (path_0)
      const lastGlow = glows[MILESTONES.length - 1];
      const lastCard = cards[MILESTONES.length - 1];
      const tOutro = tl.duration();
      if (lastCard) {
        tl.to(
          lastCard,
          {
            autoAlpha: 0,
            scale: 0.96,
            duration: TRANSITION.cardFade,
            ease: 'power1.inOut',
          },
          tOutro
        );
      }
      if (lastGlow) {
        tl.to(
          lastGlow,
          {
            autoAlpha: 0,
            scale: 0,
            svgOrigin: '0 0',
            duration: TRANSITION.glowOut,
            ease: 'power2.inOut',
          },
          tOutro
        );
      }
      tl.to(
        camera,
        {
          x: 0,
          y: 0,
          scale: 1,
          duration: 1.4,
          ease: 'power2.inOut',
        },
        tOutro + 0.4
      );
      if (path0) {
        tl.to(
          path0,
          {
            autoAlpha: 1,
            duration: 0.65,
            ease: 'power1.inOut',
          },
          tOutro + 1.15
        );
      }
      tl.addLabel('outro');

      // Restore previously saved progress (or start cleanly at intro on first visit)
      const savedProgress = progressRef.current;
      tl.progress(savedProgress > 0 ? savedProgress : 0, true);

      // Section-scoped visibility detection: pause at current state when scrolled away,
      // resume seamlessly at the saved progress when returning.
      const observer = new IntersectionObserver(
        ([entry]) => {
          const visible = entry.isIntersecting;
          isInViewRef.current = visible;
          setIsSectionActive(visible);
          if (!visible) {
            isStepping = false;
            if (stepCooldownTimer) {
              window.clearTimeout(stepCooldownTimer);
              stepCooldownTimer = null;
            }
            if (activeTweenRef.current) {
              activeTweenRef.current.kill();
              activeTweenRef.current = null;
            }
            tl.pause();
          } else {
            // Ensure timeline stays at the saved milestone progress on re-entry
            tl.progress(progressRef.current, true);
          }
        },
        { threshold: 0.25 }
      );
      observer.observe(stage);

      // One scroll = one award card, smooth & momentum-safe
      const stops = [
        'intro',
        ...MILESTONES.map((m) => `milestone-${m.id}`),
        'outro',
      ];
      let isStepping = false;
      let stepCooldownTimer = null;
      let lastWheelTs = 0;
      let lastWheelAbs = 0;

      // Sync explicit stop index from saved timeline position
      const getCurrentStopIndex = () => {
        const curTime = tl.time();
        let bestIdx = 0;
        let bestDist = Infinity;
        stops.forEach((lbl, idx) => {
          const t = tl.labels[lbl];
          if (typeof t !== 'number') return;
          const d = Math.abs(curTime - t);
          if (d < bestDist) {
            bestDist = d;
            bestIdx = idx;
          }
        });
        return bestIdx;
      };
      currentStopIdxRef.current = getCurrentStopIndex();

      // Center-zone wheel handler:
      // - While scrolling over the CENTER path area (22%–78% width), the page and
      //   our_journey_full.svg viewport stay strictly still while stepping awards
      //   EXACTLY one award per scroll gesture.
      // - Scrolling on the LEFT (<22%) or RIGHT (>78%) margins scrolls the page normally.
      const handleWheel = (e) => {
        const rect = viewport.getBoundingClientRect();
        if (!rect.width) return;
        const xRatio = (e.clientX - rect.left) / rect.width;
        if (xRatio < 0.22 || xRatio > 0.78) return;

        // Always keep the page locked still when scrolling in the center zone
        e.preventDefault();
        e.stopPropagation();

        const now = performance.now();
        const absDelta = Math.abs(e.deltaY);
        const dt = now - lastWheelTs;
        const isTrackpadTail = dt < 140 && absDelta <= lastWheelAbs * 1.15;
        lastWheelTs = now;
        lastWheelAbs = absDelta;

        // Align viewport cleanly once if slightly offset (never jitter every tick)
        if (!isStepping && Math.abs(rect.top) > 12) {
          window.scrollTo({
            top: window.scrollY + rect.top,
            behavior: 'smooth',
          });
        }

        if (absDelta < 6 || isStepping || isTrackpadTail) return;

        const dir = e.deltaY > 0 ? 1 : -1;
        const currentIdx = currentStopIdxRef.current;
        const nextIdx = Math.max(0, Math.min(stops.length - 1, currentIdx + dir));
        if (nextIdx === currentIdx) return;

        const targetTime = tl.labels[stops[nextIdx]];
        if (typeof targetTime !== 'number') return;

        isStepping = true;
        currentStopIdxRef.current = nextIdx;
        if (activeTweenRef.current) activeTweenRef.current.kill();
        activeTweenRef.current = tl.tweenTo(targetTime, {
          duration: 1.25,
          ease: 'power2.inOut',
          onComplete: () => {
            progressRef.current = tl.progress();
            activeTweenRef.current = null;
            stepCooldownTimer = window.setTimeout(() => {
              isStepping = false;
            }, 140);
          },
        });
      };
      viewport.addEventListener('wheel', handleWheel, { passive: false });

      const handleResize = () => {
        const keepProgress = progressRef.current;
        tl.invalidate().progress(keepProgress, true);
      };
      window.addEventListener('resize', handleResize);

      return () => {
        observer.disconnect();
        if (stepCooldownTimer) window.clearTimeout(stepCooldownTimer);
        viewport.removeEventListener('wheel', handleWheel);
        window.removeEventListener('resize', handleResize);
        if (activeTweenRef.current) {
          activeTweenRef.current.kill();
          activeTweenRef.current = null;
        }
        if (timelineRef.current === tl) timelineRef.current = null;
        tl.kill();
      };
    });

    mm.add('(max-width: 900px)', () => {
      const mCards = mobileCardRefs.current.filter(Boolean);
      const triggers = [];

      mCards.forEach((el, idx) => {
        gsap.set(el, { autoAlpha: 0.3, y: 18 });
        const tween = gsap.to(el, {
          autoAlpha: 1,
          y: 0,
          duration: 0.55,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            end: 'top 45%',
            scrub: 0.6,
            onEnter: () => setActiveIdx(idx),
            onEnterBack: () => setActiveIdx(idx),
          },
        });
        if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);
      });

      return () => {
        triggers.forEach((st) => st.kill());
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  const goToMilestone = (index) => {
    const clamped = Math.max(0, Math.min(MILESTONES.length - 1, index));
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop =
      typeof window !== 'undefined' && window.matchMedia('(min-width: 901px)').matches;

    setActiveIdx(clamped);
    currentStopIdxRef.current = clamped + 1;

    if (isDesktop && !prefersReduced) {
      const tl = timelineRef.current;
      const labelTime = tl?.labels?.[`milestone-${MILESTONES[clamped].id}`];
      if (tl && typeof labelTime === 'number') {
        if (activeTweenRef.current) {
          activeTweenRef.current.kill();
          activeTweenRef.current = null;
        }
        activeTweenRef.current = tl.tweenTo(labelTime, {
          duration: 1.25,
          ease: 'power2.inOut',
          onComplete: () => {
            activeTweenRef.current = null;
            progressRef.current = tl.progress();
          },
        });
        return;
      }
    }

    const mobileCard = mobileCardRefs.current[clamped];
    if (mobileCard) {
      mobileCard.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'center',
      });
    }
  };

  const handleStageKeyDown = (e) => {
    if (!isSectionActive) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      goToMilestone(activeIdx + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      goToMilestone(activeIdx - 1);
    }
  };

  const formattedProgress = `${String(activeIdx + 1).padStart(2, '0')} / ${String(
    MILESTONES.length
  ).padStart(2, '0')}`;

  return (
    <section
      id="awards"
      ref={stageRef}
      className="journey-path-stage"
      aria-label="Our Journey milestones and awards"
      tabIndex={0}
      onKeyDown={handleStageKeyDown}
    >
      <div ref={viewportRef} className="journey-road__viewport">
        <div ref={cameraRef} className="journey-road__camera">
          <img
            src="/images/our_journey_full.svg"
            alt="Our journey winding road across the hills"
            className="journey-road__bg"
            loading="eager"
            onLoad={() => ScrollTrigger.refresh()}
          />

          {/* Layer 2: Solid #124E36 Elliptical Shadow Behind Stone, clipped strictly to the road path */}
          <svg
            className="journey-road__glows"
            viewBox="0 0 1080 1532"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <clipPath id="journeyRoadClip">
                <path d="M580.742 220.5C580.742 214.591 567.935 206.204 565.604 204.727C565.372 204.579 565.092 204.54 564.827 204.612L554.782 207.316C553.894 207.555 553.671 208.946 554.316 209.601C555.69 210.999 557.242 213.379 557.242 217C557.242 223.5 518.742 241.5 509.742 268C496.948 305.672 615.304 344.605 618.242 385.5C624.242 469 355.742 464 323.242 592C286.894 693.5 626.742 763 635.226 854.5C654.409 958 326.242 989.5 266.227 1144.5C258.743 1170.5 271.255 1208 288.74 1231C330.242 1304.5 838.713 1532 838.713 1532L1340.24 1533.14L1074.76 1462C1074.73 1446 408.785 1267.5 459.284 1143.5C477.254 1061.5 821.754 988.5 795.754 861C766.497 717.5 401.736 669.5 431.261 583.5C453.242 500 690.742 494.5 697.742 408.5C702.855 367.82 562.742 303.5 543.242 268.5C537.671 258.5 580.742 227 580.742 220.5Z" />
              </clipPath>
            </defs>
            <g clipPath="url(#journeyRoadClip)">
              {MILESTONES.map((m, idx) => (
                <g
                  key={`stone-${m.id}`}
                  transform={`translate(${m.oval.cx} ${m.oval.cy}) rotate(${m.oval.rotate})`}
                >
                  <ellipse
                    ref={(el) => {
                      glowRefs.current[idx] = el;
                    }}
                    cx="0"
                    cy="0"
                    rx={m.oval.rx}
                    ry={m.oval.ry}
                    fill="#124E36"
                    className="journey-stone-glow"
                  />
                </g>
              ))}
            </g>
          </svg>

          {/* Layer 2.5: Stones Overlay so solid green oval sits cleanly behind each stone */}
          <img
            src="/images/our_journey_stones_overlay.svg"
            alt=""
            className="journey-road__stones-overlay"
            aria-hidden="true"
            loading="eager"
          />

          {/* Layer 3: Redesigned Dark-Green & Gold Award Showcase Cards */}
          <div className="journey-road__cards">
            {MILESTONES.map((m, idx) => (
              <div
                key={`card-${m.id}`}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className={`journey-card-slot journey-card-slot--${m.side}`}
                style={{ left: `${m.sx}%`, top: `${m.sy}%` }}
              >
                <AwardCard
                  award={MILESTONE_AWARDS[idx]}
                  index={idx}
                  total={MILESTONES.length}
                />
                {/* Speech-bubble pointer connecting card down to its stone */}
                <svg
                  className={`journey-card-pointer journey-card-pointer--${m.side}`}
                  width="32"
                  height="28"
                  viewBox="0 0 32 28"
                  fill="none"
                  aria-hidden="true"
                >
                  {m.side === 'left' ? (
                    <>
                      <path
                        d="M0 0 H30 V24 C30 26.2 27.3 27.2 25.8 25.6 L0 0 Z"
                        fill="#234e33"
                      />
                      <path
                        d="M1 1 L25.8 25.6 C27.3 27.2 30 26.2 30 24 V0"
                        stroke="rgba(229, 193, 106, 0.42)"
                        strokeWidth="1.2"
                        fill="none"
                      />
                    </>
                  ) : (
                    <>
                      <path
                        d="M32 0 H2 V24 C2 26.2 4.7 27.2 6.2 25.6 L32 0 Z"
                        fill="#1b422a"
                      />
                      <path
                        d="M31 1 L6.2 25.6 C4.7 27.2 2 26.2 2 24 V0"
                        stroke="rgba(229, 193, 106, 0.42)"
                        strokeWidth="1.2"
                        fill="none"
                      />
                    </>
                  )}
                </svg>
              </div>
            ))}
          </div>
        </div>

        <img
          ref={path0Ref}
          src="/images/our_journey_path_0.svg"
          alt="Our journey wide hill and winding road"
          className="journey-road__path0"
          loading="eager"
        />

        <div ref={veilRef} className="journey-road__veil" aria-hidden="true" />
      </div>

      {/* Mobile & Reduced-Motion Vertical Milestone Sequence */}
      <div className="journey-awards-mobile">
        {MILESTONES.map((m, idx) => (
          <div
            key={`mobile-card-${m.id}`}
            ref={(el) => {
              mobileCardRefs.current[idx] = el;
            }}
            className={`journey-award-mobile-wrap ${
              idx === activeIdx ? 'journey-award-mobile-wrap--active' : ''
            }`.trim()}
          >
            <AwardCard
              award={MILESTONE_AWARDS[idx]}
              index={idx}
              total={MILESTONES.length}
            />
          </div>
        ))}
      </div>

      {/* Mobile Bottom Milestone Navigation Bar */}
      <nav
        className="journey-mobile-nav"
        aria-label="Mobile milestone navigation"
      >
        <button
          type="button"
          className="journey-mobile-nav__btn"
          onClick={() => goToMilestone(activeIdx - 1)}
          disabled={activeIdx <= 0}
          aria-label="Previous milestone"
        >
          Previous
        </button>
        <span className="journey-mobile-nav__progress" aria-live="polite">
          {formattedProgress}
        </span>
        <button
          type="button"
          className="journey-mobile-nav__btn"
          onClick={() => goToMilestone(activeIdx + 1)}
          disabled={activeIdx >= MILESTONES.length - 1}
          aria-label="Next milestone"
        >
          Next
        </button>
      </nav>
    </section>
  );
}
