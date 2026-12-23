import { useEffect, useRef, useState } from 'react';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

/**
 * Attaches a one-shot IntersectionObserver to an element and returns
 * [ref, shouldHide] where `shouldHide` is true only while waiting to enter
 * the viewport in a browser that supports IntersectionObserver.
 */
export function useScrollReveal({
  threshold = 0.14,
  rootMargin = '0px 0px -64px 0px',
} = {}) {
  const ref = useRef(null);
  const [status, setStatus] = useState('idle'); // 'idle' | 'pending' | 'visible'

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    if (
      typeof window === 'undefined' ||
      !('IntersectionObserver' in window) ||
      window.matchMedia?.(REDUCED_MOTION_QUERY).matches
    ) {
      setStatus('visible');
      return undefined;
    }

    // If the element is already in view on mount, reveal immediately.
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
      setStatus('visible');
      return undefined;
    }

    setStatus('pending');

    let observer;
    try {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setStatus('visible');
              observer.unobserve(entry.target);
            }
          }
        },
        { threshold, rootMargin }
      );
      observer.observe(node);
    } catch {
      setStatus('visible');
    }

    return () => {
      observer?.disconnect();
    };
  }, [threshold, rootMargin]);

  return { ref, status };
}

/**
 * Reusable scroll-reveal wrapper that renders directly as the target tag (`as`)
 * so it preserves existing CSS grid, flex, width, and responsive rules without
 * introducing extra wrapper DOM nodes.
 */
export default function ScrollReveal({
  as: Component = 'div',
  variant = 'up',
  delay = 0,
  threshold = 0.14,
  rootMargin = '0px 0px -64px 0px',
  className = '',
  style,
  children,
  ...rest
}) {
  const { ref, status } = useScrollReveal({ threshold, rootMargin });

  const stateClass =
    status === 'pending'
      ? 'scroll-reveal--pending'
      : status === 'visible'
      ? 'scroll-reveal--visible'
      : '';

  const mergedStyle =
    delay > 0 ? { ...style, '--reveal-delay': `${delay}ms` } : style;

  return (
    <Component
      ref={ref}
      className={`scroll-reveal scroll-reveal--${variant} ${stateClass} ${className}`.trim()}
      style={mergedStyle}
      {...rest}
    >
      {children}
    </Component>
  );
}
