import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { COMPANY } from '../data/company';
import { HeroArchitectureDiagram } from './HeroArchitectureDiagram';
import { HERO_SERVICES } from './hero/heroSlidesData';
import { prefersReducedMotion, useInViewport } from './ScrollMotion';

interface HeroSectionProps {
  onNavigateSection: (sectionId: string) => void;
}

const SERVICE_CYCLE_MS = 3400;

export function HeroSection({ onNavigateSection }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const inViewport = useInViewport(sectionRef, { threshold: 0.08, rootMargin: '60px 0px' });

  const [activeIndex, setActiveIndex] = useState(0);
  const [isTabVisible, setIsTabVisible] = useState<boolean>(() =>
    typeof document === 'undefined' ? true : document.visibilityState !== 'hidden'
  );
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => prefersReducedMotion());

  const remainingMsRef = useRef<number>(SERVICE_CYCLE_MS);
  const startedAtRef = useRef<number>(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReducedMotion(mq.matches);
    onChange();
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const onVisibilityChange = () => {
      setIsTabVisible(document.visibilityState !== 'hidden');
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, []);

  const handleSelectServiceIndex = (idx: number) => {
    remainingMsRef.current = SERVICE_CYCLE_MS;
    setActiveIndex(idx);
  };

  useEffect(() => {
    if (reducedMotion || !inViewport || !isTabVisible) return;

    let fired = false;
    const waitMs = Math.max(250, remainingMsRef.current);
    startedAtRef.current = performance.now();

    const timer = window.setTimeout(() => {
      fired = true;
      remainingMsRef.current = SERVICE_CYCLE_MS;
      setActiveIndex((prev) => (prev + 1) % HERO_SERVICES.length);
    }, waitMs);

    return () => {
      window.clearTimeout(timer);
      if (!fired) {
        const elapsed = performance.now() - startedAtRef.current;
        remainingMsRef.current = Math.max(250, remainingMsRef.current - elapsed);
      }
    };
  }, [activeIndex, reducedMotion, inViewport, isTabVisible]);

  const currentService = HERO_SERVICES[activeIndex] ?? HERO_SERVICES[0];
  const isMotionPaused = reducedMotion || !inViewport || !isTabVisible;

  return (
    <section
      ref={sectionRef}
      data-paused={isMotionPaused ? 'true' : 'false'}
      className="relative bg-[#0C0D11] text-white pt-20 pb-7 sm:pt-22 sm:pb-9 lg:pt-22 lg:pb-10 overflow-hidden"
    >
      {/* Architectural Grid + Restrained Radial Spotlight */}
      <div
        className="pointer-events-none absolute inset-0 hmart-arch-grid"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_74%_24%,rgba(232,74,26,0.11),transparent_56%)]"
        aria-hidden="true"
      />

      <div className="relative max-w-[1440px] 2xl:max-w-[1720px] mx-auto px-5 sm:px-6 lg:px-8">
        {/* Upper Asymmetric Composition: Monumental Statement + Animated SVG Architecture */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
          {/* Left Editorial Authority */}
          <div className="lg:col-span-6 min-w-0">
            <p className="font-mono text-xs uppercase tracking-widest text-neutral-400 mb-2.5">
              {COMPANY.name} <span className="text-[#E84A1A]" aria-hidden="true">·</span> UK{' '}
              <span className="text-[#E84A1A]" aria-hidden="true">·</span> Software &amp; Digital Engineering
            </p>

            <h1
              className="font-display font-extrabold tracking-tight text-white pb-0.5"
              style={{
                fontSize: 'clamp(2.15rem, 4.2vw, 3.9rem)',
                lineHeight: 1.08,
                textWrap: 'balance',
              }}
            >
              Engineering Reliable{' '}
              <span className="text-[#E84A1A]">Systems</span>
            </h1>

            <p className="text-base sm:text-[17px] text-neutral-300 leading-relaxed mt-3.5 max-w-xl">
              {COMPANY.name} builds production-grade applications, bespoke commercial platforms, and
              resilient integrations designed for clarity, operational speed, and long-term business
              maintainability across the UK and internationally.
            </p>

            {/* Preserved Primary & Secondary CTAs with Exact Destinations */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection('contact');
                }}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#E84A1A] hover:bg-[#D03E12] rounded-full transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#mobile-showcase"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection('mobile-showcase');
                }}
                className="inline-flex items-center gap-1.5 px-5 py-3 text-sm font-semibold text-white bg-white/[0.04] border border-white/20 hover:border-white/50 hover:bg-white/[0.08] rounded-full transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E84A1A]"
              >
                <span>Explore Showcases</span>
              </a>
            </div>
          </div>

          {/* Right Animated Orthogonal System Topology */}
          <div className="lg:col-span-6 min-w-0">
            <HeroArchitectureDiagram
              activeLayer={currentService.layer}
              activeServiceIndex={currentService.index}
              activeServiceName={currentService.name}
              isPaused={isMotionPaused}
            />
          </div>
        </div>

        {/* Lower Kinetic Service-Names Showcase Rail — NAMES ONLY */}
        <div className="mt-7 lg:mt-9 pt-5 border-t border-white/10">
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-[11px] uppercase tracking-widest text-neutral-400">
              Engineering Capabilities
            </span>
            <span className="font-mono text-xs tabular-nums text-[#E84A1A]">
              {currentService.index} / {String(HERO_SERVICES.length).padStart(2, '0')}
            </span>
          </div>

          {/* Masked Kinetic Service Name Display (Names Only, Zero Descriptions, 0 CLS) */}
          <div
            className="mt-1.5 overflow-hidden min-h-[2.7rem] sm:min-h-[3.5rem] lg:min-h-[4.1rem] flex items-center"
            aria-hidden="true"
          >
            <div
              key={currentService.id}
              className={`flex items-baseline gap-3 sm:gap-4 ${
                reducedMotion ? '' : 'hmart-kinetic-name'
              }`}
            >
              <span className="font-mono text-sm sm:text-xl font-semibold text-[#E84A1A] tabular-nums shrink-0">
                {currentService.index}
              </span>
              <span
                className="font-display font-bold tracking-tight text-white pb-0.5 whitespace-nowrap"
                style={{
                  fontSize: 'clamp(1.32rem, 3.6vw, 3.25rem)',
                  lineHeight: 1.12,
                }}
              >
                {currentService.name}
              </span>
            </div>
          </div>

          {/* Screen-reader friendly summary of supported service names */}
          <p className="sr-only">
            Supported capabilities: {HERO_SERVICES.map((s) => s.name).join(', ')}.
          </p>

          {/* Synchronized Thin Progress Hairline */}
          <div className="mt-2 h-[2px] w-full bg-white/10 overflow-hidden">
            {!reducedMotion ? (
              <div
                key={`beam-${currentService.id}`}
                className="hmart-hero-progress-bar h-full w-full bg-[#E84A1A]"
              />
            ) : (
              <div className="h-full w-full bg-[#E84A1A]" />
            )}
          </div>

          {/* Interactive Names-Only Rail (Symmetric 2-col mobile/tablet -> 5-col desktop) */}
          <div
            className="mt-3 grid grid-cols-2 lg:grid-cols-5 gap-x-3 sm:gap-x-5 gap-y-1"
            role="tablist"
            aria-label="Engineering capabilities"
          >
            {HERO_SERVICES.map((service, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectServiceIndex(idx)}
                  className={`group flex items-center gap-2 py-1.5 text-left transition-colors duration-150 whitespace-nowrap overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E84A1A] rounded-xs ${
                    isSelected ? 'text-white' : 'text-neutral-400 hover:text-neutral-100'
                  }`}
                >
                  <span
                    className={`font-mono text-[11px] tabular-nums shrink-0 transition-colors ${
                      isSelected ? 'text-[#E84A1A]' : 'text-neutral-400 group-hover:text-neutral-200'
                    }`}
                  >
                    {service.index}
                  </span>
                  <span className="font-display text-[11.5px] sm:text-[13px] font-semibold truncate">
                    {service.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
