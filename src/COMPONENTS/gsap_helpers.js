import gsap from 'gsap';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

export function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Animates numeric stat values inside `triggerEl` from 0 to their rendered target
 * once when `triggerEl` enters the viewport. Preserves prefixes, decimals, and suffixes,
 * and is safe under React StrictMode double-invocation.
 */
export function animateStatCounters(triggerEl, selector) {
  if (!triggerEl) return undefined;
  const nodes = triggerEl.querySelectorAll(selector);
  const cleanups = [];

  nodes.forEach((el, idx) => {
    const raw = el.dataset.statTarget || el.textContent?.trim() || '';
    if (!raw) return;
    el.dataset.statTarget = raw;

    const match = raw.match(/^([^0-9]*)([0-9]+(?:\.[0-9]+)?)(.*)$/);
    if (!match) return;

    const [, prefix, numStr, suffix] = match;
    const target = parseFloat(numStr);
    const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0;
    const counter = { val: 0 };
    let tween;

    const st = ScrollTrigger.create({
      trigger: triggerEl,
      start: 'top 88%',
      once: true,
      onEnter: () => {
        tween = gsap.fromTo(
          counter,
          { val: 0 },
          {
            val: target,
            duration: 1.8,
            delay: idx * 0.15,
            ease: 'power2.out',
            onUpdate: () => {
              const formatted =
                decimals > 0
                  ? counter.val.toFixed(decimals)
                  : Math.round(counter.val).toString();
              el.textContent = `${prefix}${formatted}${suffix}`;
            },
            onComplete: () => {
              el.textContent = raw;
            },
          }
        );
      },
    });

    cleanups.push(() => {
      st.kill();
      tween?.kill();
      el.textContent = raw;
    });
  });

  return () => cleanups.forEach((fn) => fn());
}

export { gsap, MotionPathPlugin, ScrollTrigger };
