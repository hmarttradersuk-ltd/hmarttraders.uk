import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function isCompactViewport(): boolean {
  if (typeof window === 'undefined') return false;
  return window.innerWidth < 768;
}

/**
 * Lightweight IntersectionObserver hook so off-screen animations and
 * interactive loops pause automatically to protect main-thread and battery.
 */
export function useInViewport<T extends HTMLElement>(
  ref: React.RefObject<T | null>,
  options: IntersectionObserverInit = { threshold: 0.08, rootMargin: '80px 0px' }
): boolean {
  const [inView, setInView] = useState<boolean>(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInView(entry.isIntersecting);
        }
      },
      options
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, options.threshold, options.rootMargin]);

  return inView;
}

/**
 * Shared scroll coordinator to batch scroll-linked DOM transform updates
 * inside a single requestAnimationFrame callback with zero React re-renders.
 */
type ScrollSubscriber = () => void;
const scrollSubscribers = new Set<ScrollSubscriber>();
let scrollCoordinatorAttached = false;
let sharedRafId = 0;

function runScrollSubscribers() {
  sharedRafId = 0;
  scrollSubscribers.forEach((fn) => fn());
}

function scheduleScrollSubscribers() {
  if (sharedRafId !== 0) return;
  sharedRafId = window.requestAnimationFrame(runScrollSubscribers);
}

function subscribeSharedScroll(fn: ScrollSubscriber): () => void {
  scrollSubscribers.add(fn);
  if (!scrollCoordinatorAttached && typeof window !== 'undefined') {
    scrollCoordinatorAttached = true;
    window.addEventListener('scroll', scheduleScrollSubscribers, { passive: true });
    window.addEventListener('resize', scheduleScrollSubscribers, { passive: true });
  }
  fn();
  return () => {
    scrollSubscribers.delete(fn);
    if (scrollSubscribers.size === 0 && scrollCoordinatorAttached && typeof window !== 'undefined') {
      window.removeEventListener('scroll', scheduleScrollSubscribers);
      window.removeEventListener('resize', scheduleScrollSubscribers);
      if (sharedRafId !== 0) {
        window.cancelAnimationFrame(sharedRafId);
        sharedRafId = 0;
      }
      scrollCoordinatorAttached = false;
    }
  };
}

/**
 * Initializes gentle Lenis wheel smoothing on desktop while preserving native
 * scrollbar dragging, keyboard navigation, touch scrolling, and reduced-motion.
 */
export function useLenisScroll(layoutKey?: string | null) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) {
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      lerp: 0.12,
      wheelMultiplier: 0.8,
      gestureOrientation: 'vertical',
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            lenis.resize();
          })
        : null;

    if (resizeObserver && document.body) {
      resizeObserver.observe(document.body);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      lenisRef.current?.resize();
    });
    return () => window.cancelAnimationFrame(id);
  }, [layoutKey]);

  const scrollToTop = () => {
    if (lenisRef.current && !prefersReducedMotion()) {
      lenisRef.current.scrollTo(0, { duration: 1.0 });
      return;
    }
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  };

  const scrollToElement = (el: HTMLElement) => {
    if (lenisRef.current && !prefersReducedMotion()) {
      lenisRef.current.scrollTo(el, { offset: -72, duration: 0.95 });
      return;
    }
    el.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return { scrollToTop, scrollToElement };
}

/**
 * Scroll-linked Hero showcase frame expansion / exit scale settle.
 * Uses pure compositor transforms (`translate3d` + `scale3d`) gated by viewport visibility.
 */
export function HeroScrollTrack({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const frame = frameRef.current;
    if (!track || !frame) return;

    if (prefersReducedMotion()) {
      frame.style.transform = 'translate3d(0, 0, 0)';
      frame.style.opacity = '1';
      return;
    }

    let isVisible = true;
    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              isVisible = entries[0]?.isIntersecting ?? true;
            },
            { rootMargin: '120px 0px' }
          )
        : null;
    io?.observe(track);

    const update = () => {
      if (!isVisible) return;
      const rect = track.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const enterTravel = Math.max(240, vh * 0.5);
      const scrolledPast = Math.max(0, vh * 0.52 - rect.top);
      const enterProgress = Math.min(1, Math.max(0, scrolledPast / enterTravel));
      const easedEnter = 1 - Math.pow(1 - enterProgress, 2.2);

      // Gentle zoom-out settle only when scrolling well past the showcase bottom
      const exitProgress =
        rect.bottom < vh * 0.35
          ? Math.min(1, Math.max(0, (vh * 0.35 - rect.bottom) / Math.max(220, vh * 0.45)))
          : 0;

      // Translate-only (no scale): keeps hero text rasterized at native
      // resolution so it stays crisp on high-DPI/4K screens.
      const translateY = (1 - easedEnter) * 12 + exitProgress * 8;
      const opacity = 1 - exitProgress * 0.22;

      frame.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0)`;
      frame.style.opacity = opacity.toFixed(3);
    };

    const unsubscribe = subscribeSharedScroll(update);

    return () => {
      io?.disconnect();
      unsubscribe();
    };
  }, []);

  return (
    <div ref={trackRef} className="overflow-hidden">
      <div
        ref={frameRef}
        className={`will-change-transform origin-center ${className}`}
        style={{ transform: 'translate3d(0, 0, 0)', opacity: 1 }}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * Skew-up editorial headline reveal on intersection.
 */
interface SkewUpRevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

export function SkewUpReveal({
  children,
  className = '',
  delayMs = 0,
}: SkewUpRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState<boolean>(() => prefersReducedMotion());

  useEffect(() => {
    const el = ref.current;
    if (!el || revealed) return;

    if (typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [revealed]);

  return (
    <div ref={ref} className={`overflow-hidden pb-2 -mb-2 ${className}`}>
      <div
        className="hmart-skew-item pb-0.5"
        data-revealed={revealed ? 'true' : 'false'}
        style={{ transitionDelay: `${delayMs}ms` }}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * Standardized scroll-based section/element reveal supporting zoom-in,
 * zoom-out-settle, and gentle upward rise using compositor properties only.
 */
interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: 'zoom-in' | 'zoom-out-settle' | 'rise';
  className?: string;
  delayMs?: number;
}

export function ScrollReveal({
  children,
  variant = 'rise',
  className = '',
  delayMs = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState<boolean>(() => prefersReducedMotion());

  useEffect(() => {
    const el = ref.current;
    if (!el || revealed) return;

    if (typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -4% 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [revealed]);

  return (
    <div
      ref={ref}
      className={`hmart-reveal hmart-reveal-${variant} ${className}`}
      data-revealed={revealed ? 'true' : 'false'}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      {children}
    </div>
  );
}

/**
 * Desktop-only subtle parallax layer for product mockups & showcase frames.
 * Zero React re-renders; updates compositor `transform` directly when intersecting.
 */
interface ScrollParallaxProps {
  children: React.ReactNode;
  offsetPx?: number;
  scaleRange?: [number, number];
  className?: string;
}

export function ScrollParallax({
  children,
  offsetPx = 18,
  scaleRange,
  className = '',
}: ScrollParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reset = () => {
      el.style.transform = 'translate3d(0, 0, 0) scale3d(1, 1, 1)';
    };

    if (prefersReducedMotion()) {
      reset();
      return;
    }

    let isVisible = false;
    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              isVisible = entries[0]?.isIntersecting ?? false;
            },
            { rootMargin: '120px 0px' }
          )
        : null;
    io?.observe(el);

    const update = () => {
      if (window.innerWidth < 1024) {
        reset();
        return;
      }
      if (!isVisible) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const centerRatio = (rect.top + rect.height / 2 - vh / 2) / (vh * 0.75);
      const clamped = Math.max(-1, Math.min(1, centerRatio));
      const y = clamped * offsetPx;
      const scale = scaleRange
        ? scaleRange[0] + (1 - Math.abs(clamped)) * (scaleRange[1] - scaleRange[0])
        : 1;
      el.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale3d(${scale.toFixed(4)}, ${scale.toFixed(4)}, 1)`;
    };

    const unsubscribe = subscribeSharedScroll(update);

    return () => {
      io?.disconnect();
      unsubscribe();
    };
  }, [offsetPx, scaleRange]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}

/**
 * Scroll-scrubbed word contrast reveal without React state updates on scroll.
 * Updates each word span's opacity directly via DOM refs while intersecting.
 */
interface ScrollScrubTextProps {
  text: string;
  className?: string;
}

export function ScrollScrubText({ text, className = '' }: ScrollScrubTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const words = text.split(/\s+/).filter(Boolean);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const setAllOpacity = (val: number) => {
      wordRefs.current.forEach((span) => {
        if (span) span.style.opacity = String(val);
      });
    };

    if (prefersReducedMotion()) {
      setAllOpacity(1);
      return;
    }

    let isVisible = false;
    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              isVisible = entries[0]?.isIntersecting ?? false;
            },
            { rootMargin: '100px 0px' }
          )
        : null;
    io?.observe(el);

    const update = () => {
      if (!isVisible) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const startY = vh * 0.9;
      const endY = vh * 0.36;
      const progress = Math.min(1, Math.max(0, (startY - rect.top) / Math.max(120, startY - endY)));
      const total = Math.max(1, words.length);

      wordRefs.current.forEach((span, index) => {
        if (!span) return;
        const wordStart = (index / total) * 0.85;
        const local = Math.min(1, Math.max(0, (progress - wordStart) / 0.2));
        span.style.opacity = (0.32 + local * 0.68).toFixed(3);
      });
    };

    const unsubscribe = subscribeSharedScroll(update);

    return () => {
      io?.disconnect();
      unsubscribe();
    };
  }, [words.length]);

  return (
    <p ref={containerRef} className={className}>
      {words.map((word, index) => (
        <React.Fragment key={`${index}-${word}`}>
          <span
            ref={(node) => {
              wordRefs.current[index] = node;
            }}
            className="inline-block"
            style={{ opacity: prefersReducedMotion() ? 1 : 0.32 }}
          >
            {word}
          </span>
          {index < words.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </p>
  );
}

/**
 * Smooth IntersectionObserver-triggered numeric counter.
 */
interface ScrollCounterProps {
  target: number;
  prefix?: string;
  suffix?: string;
  padZero?: number;
  durationMs?: number;
}

export function ScrollCounter({
  target,
  prefix = '',
  suffix = '',
  padZero = 0,
  durationMs = 1100,
}: ScrollCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState<number>(() => (prefersReducedMotion() ? target : 0));

  useEffect(() => {
    if (prefersReducedMotion()) {
      setValue(target);
      return;
    }

    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setValue(target);
      return;
    }

    let rafId = 0;
    let hasPlayed = false;

    const animate = () => {
      const startTime = performance.now();
      const step = (now: number) => {
        const elapsed = now - startTime;
        const raw = Math.min(1, elapsed / durationMs);
        const eased = 1 - Math.pow(1 - raw, 3);
        setValue(Math.round(eased * target));
        if (raw < 1) {
          rafId = window.requestAnimationFrame(step);
        }
      };
      rafId = window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !hasPlayed) {
            hasPlayed = true;
            animate();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [target, durationMs]);

  const formatted = padZero > 0 ? String(value).padStart(padZero, '0') : String(value);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

/**
 * Desktop 6-card scatter-to-grid converging scroll choreography, gated cleanly
 * by IntersectionObserver so off-screen scrolls skip layout reads completely.
 */
const CARD_OFFSETS: readonly { xPct: number; yPct: number }[] = [
  { xPct: -14, yPct: -10 },
  { xPct: 0, yPct: -12 },
  { xPct: 14, yPct: -10 },
  { xPct: -14, yPct: 10 },
  { xPct: 0, yPct: 12 },
  { xPct: 14, yPct: 10 },
];

export function ConvergingCardGrid({
  children,
  className = '',
}: {
  children: React.ReactNode[];
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const resetAll = () => {
      itemRefs.current.forEach((node) => {
        if (!node) return;
        node.style.transform = 'translate3d(0, 0, 0) scale3d(1, 1, 1)';
      });
    };

    if (prefersReducedMotion()) {
      resetAll();
      return;
    }

    let isVisible = false;
    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              isVisible = entries[0]?.isIntersecting ?? false;
            },
            { rootMargin: '160px 0px' }
          )
        : null;
    io?.observe(container);

    const update = () => {
      if (window.innerWidth < 1024) {
        resetAll();
        return;
      }
      if (!isVisible) return;

      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const startY = vh * 0.96;
      const endY = vh * 0.44;
      const raw = Math.min(1, Math.max(0, (startY - rect.top) / Math.max(180, startY - endY)));
      const eased = 1 - Math.pow(1 - raw, 2.5);
      const remain = 1 - eased;

      itemRefs.current.forEach((node, index) => {
        if (!node) return;
        const offset = CARD_OFFSETS[index % CARD_OFFSETS.length];
        const x = offset.xPct * remain;
        const y = offset.yPct * remain;
        // Translate-only convergence (no scale) so card text stays crisp.
        node.style.transform = `translate3d(${x.toFixed(2)}%, ${y.toFixed(2)}%, 0)`;
      });
    };

    const unsubscribe = subscribeSharedScroll(update);

    return () => {
      io?.disconnect();
      unsubscribe();
    };
  }, [children.length]);

  return (
    <div ref={containerRef} className={className}>
      {children.map((child, idx) => (
        <div
          key={idx}
          ref={(el) => {
            itemRefs.current[idx] = el;
          }}
          className="will-change-transform flex"
        >
          {child}
        </div>
      ))}
    </div>
  );
}

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

/**
 * Smooth, scroll-driven zoom-in followed by gradual zoom-out for landing
 * page content sections below the first hero section.
 * Measures an untransformed outer track for zero CLS and zero feedback jitter,
 * scales only the inner frame within safe responsive horizontal bounds, and
 * enforces scale(1) at scroll top or when prefers-reduced-motion is active.
 */
export function SectionScrollZoom({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const frame = frameRef.current;
    if (!track || !frame) return;

    let reduced = prefersReducedMotion();
    let isAtRest = true;

    const resetToNatural = () => {
      if (isAtRest) return;
      frame.style.transform = 'translate3d(0, 0, 0)';
      isAtRest = true;
    };

    const mq =
      typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;

    let isVisible = false;

    const update = () => {
      if (reduced || !isVisible) {
        resetToNatural();
        return;
      }

      const y = window.scrollY;
      if (y <= 2) {
        resetToNatural();
        return;
      }

      const vh = window.innerHeight || 900;
      const vw = window.innerWidth || 1280;
      const rect = track.getBoundingClientRect();

      const startY = vh * 0.96;
      const endY = vh * 0.04;
      const totalTravel = Math.max(1, startY - endY + rect.height);
      const u = clamp01((startY - rect.top) / totalTravel);

      // Gradual zoom-in on entry, prominent sustained peak near center, gradual zoom-out on exit
      const bell = Math.pow(Math.sin(Math.PI * u), 0.78);

      // Begin animation only once the visitor scrolls beyond initial hero rest position
      const heroEl = document.querySelector('main > section');
      const heroHeight = heroEl ? heroEl.getBoundingClientRect().height : 560;
      const gateRaw = clamp01(y / Math.max(180, heroHeight * 0.42));
      const heroGate = gateRaw * gateRaw * (3 - 2 * gateRaw);

      // Controlled boost dynamically capped to keep all edges inside safe viewport bounds
      const desiredBoost = vw >= 1280 ? 0.072 : vw >= 768 ? 0.052 : 0.036;
      const containerPadding = vw >= 1024 ? 64 : 48;
      const innerContentWidth = Math.max(240, Math.min(vw, 1280) - containerPadding);
      const safeSideClearance = Math.max(8, (vw - innerContentWidth) / 2 - 8);
      const safeMaxBoost = safeSideClearance / (innerContentWidth / 2);
      const maxBoost = Math.min(desiredBoost, safeMaxBoost);

      const scale = 1 + maxBoost * bell * heroGate;
      if (scale <= 1.0002) {
        resetToNatural();
        return;
      }

      // Translate-only (no scale): a fractional scale3d() on a text-bearing
      // layer forces the browser to rasterize text at 1x and then resample it,
      // which renders glyphs blurry/jagged. A pure translate keeps motion while
      // leaving text rasterized crisply at native resolution.
      const translateY = (1 - bell) * 12 * heroGate;
      frame.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0)`;
      isAtRest = false;
    };

    const onMotionChange = () => {
      reduced = mq?.matches ?? prefersReducedMotion();
      if (reduced) {
        resetToNatural();
      } else {
        update();
      }
    };
    mq?.addEventListener?.('change', onMotionChange);

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              isVisible = entries[0]?.isIntersecting ?? false;
              if (isVisible) {
                update();
              } else {
                resetToNatural();
              }
            },
            { rootMargin: '160px 0px' }
          )
        : null;

    if (io) {
      io.observe(track);
    } else {
      isVisible = true;
    }

    const unsubscribe = subscribeSharedScroll(update);

    return () => {
      mq?.removeEventListener?.('change', onMotionChange);
      io?.disconnect();
      unsubscribe();
      frame.style.transform = 'translate3d(0, 0, 0)';
    };
  }, []);

  return (
    <div ref={trackRef} className={`w-full overflow-x-clip ${className}`}>
      <div
        ref={frameRef}
        className="hmart-scroll-zoom-frame will-change-transform origin-center"
        style={{ transform: 'translate3d(0, 0, 0)' }}
      >
        {children}
      </div>
    </div>
  );
}

