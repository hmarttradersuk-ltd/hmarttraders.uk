import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { COMPANY } from '../data/company';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  onNavigateSection?: (sectionId: string) => void;
  forceSolid?: boolean;
}

const NAV_LINKS = [
  { label: 'Mobile Apps', href: '/#mobile-showcase', sectionId: 'mobile-showcase' },
  { label: 'Software', href: '/#software-showcase', sectionId: 'software-showcase' },
  { label: 'Services', href: '/#core-offerings', sectionId: 'core-offerings' },
  { label: 'About', href: '/#about', sectionId: 'about' },
  { label: 'Journey', href: '/#journey', sectionId: 'journey' },
];

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

export function Header({ onNavigateSection, forceSolid = false }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const headerRef = useRef<HTMLElement>(null);
  const heroMaskRef = useRef<HTMLDivElement>(null);
  const blackOverlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let rafId = 0;

    const updateHeaderBackdrop = () => {
      const y = window.scrollY;
      const headerEl = headerRef.current;
      const heroMaskEl = heroMaskRef.current;
      const blackOverlayEl = blackOverlayRef.current;

      if (headerEl && heroMaskEl && blackOverlayEl) {
        if (forceSolid) {
          heroMaskEl.style.opacity = '1';
          blackOverlayEl.style.opacity = '0';
          headerEl.style.borderBottomColor = 'rgba(255, 255, 255, 0.1)';
        } else {
          const headerHeight = headerEl.offsetHeight || 64;
          const heroEl = document.querySelector('main > section');

          let blackProgress = 0;
          if (heroEl) {
            const rect = heroEl.getBoundingClientRect();
            const travel = Math.max(1, rect.height - headerHeight);
            blackProgress = clamp01(-rect.top / travel);
          } else {
            blackProgress = clamp01(y / 560);
          }

          const surfaceAlpha = mobileOpen ? 1 : clamp01(y / 24);
          heroMaskEl.style.opacity = surfaceAlpha.toFixed(4);
          blackOverlayEl.style.opacity = blackProgress.toFixed(4);
          headerEl.style.borderBottomColor = `rgba(255, 255, 255, ${(surfaceAlpha * 0.1).toFixed(3)})`;
        }
      }

      if (forceSolid || y < 180) {
        setActiveSection(null);
        return;
      }

      const threshold = 140;
      const candidates = NAV_LINKS.map((link) => {
        const el = document.getElementById(link.sectionId);
        if (!el) return null;
        const rect = el.getBoundingClientRect();
        return { sectionId: link.sectionId, top: rect.top, bottom: rect.bottom };
      })
        .filter((item): item is { sectionId: string; top: number; bottom: number } => item !== null)
        .sort((a, b) => a.top - b.top);

      const passed = candidates.filter((item) => item.top <= threshold && item.bottom > 80);
      if (passed.length > 0) {
        setActiveSection(passed[passed.length - 1].sectionId);
      } else {
        setActiveSection(null);
      }
    };

    const scheduleUpdate = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateHeaderBackdrop();
      });
    };

    updateHeaderBackdrop();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [forceSolid, mobileOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    _href: string,
    sectionId: string
  ) => {
    e.preventDefault();
    if (sectionId === 'top' || sectionId === 'contact') {
      setActiveSection(null);
    } else {
      setActiveSection(sectionId);
    }
    if (onNavigateSection) {
      onNavigateSection(sectionId);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setMobileOpen(false);
  };

  return (
    <header
      ref={headerRef}
      className="fixed top-0 inset-x-0 z-40 bg-transparent border-b border-transparent"
    >
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          ref={heroMaskRef}
          className="absolute inset-0 bg-[#0C0D11]"
          style={{ opacity: forceSolid || mobileOpen ? 1 : 0 }}
        >
          <div className="absolute inset-0 hmart-arch-grid" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_74%_100%,rgba(232,74,26,0.11),transparent_56%)]" />
        </div>
        <div
          ref={blackOverlayRef}
          className="absolute inset-0 bg-[#000000]"
          style={{ opacity: 0 }}
        />
      </div>
      <div className="relative max-w-[1440px] 2xl:max-w-[1720px] mx-auto px-5 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 lg:gap-8">
        {/* Zone 1: Full Brand Lockup */}
        <a
          href="/"
          onClick={(e) => handleNavClick(e, '/', 'top')}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E84A1A] rounded-sm shrink-0"
          aria-label={`${COMPANY.name} Home`}
        >
          <BrandMark variant="full" size="header" theme="dark" showTagline={false} />
        </a>

        {/* Zone 2: Clean single-line navigation links with preserved underline & focus outline */}
        <nav
          className="hidden md:flex items-center md:gap-4 lg:gap-6 text-sm font-medium text-neutral-200"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.sectionId;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href, link.sectionId)}
                aria-current={isActive ? 'location' : undefined}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E84A1A] ${
                  isActive
                    ? 'border-[#E84A1A] text-white'
                    : 'border-transparent text-neutral-200 hover:text-white hover:border-[#E84A1A]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action & Mobile Drawer Trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="/#contact"
            onClick={(e) => handleNavClick(e, '/#contact', 'contact')}
            className="hidden sm:inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 text-[#141518] bg-white hover:bg-[#E84A1A] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E84A1A]"
          >
            <span>Let&apos;s Work</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-md text-white hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-[#E84A1A]"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          className="relative md:hidden border-t border-white/15 bg-[#0C0D11] text-neutral-200 px-5 sm:px-6 py-3 space-y-0.5"
          aria-label="Mobile Navigation"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.sectionId;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href, link.sectionId)}
                className={`block py-2 text-sm font-medium border-b border-white/10 last:border-b-0 transition-colors hover:text-[#E84A1A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E84A1A] ${
                  isActive ? 'text-[#E84A1A]' : 'text-neutral-200'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <div className="pt-2.5 pb-1">
            <a
              href="/#contact"
              onClick={(e) => handleNavClick(e, '/#contact', 'contact')}
              className="flex w-full items-center justify-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-full transition-colors text-[#141518] bg-white hover:bg-[#E84A1A] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E84A1A]"
            >
              <span>Let&apos;s Work</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
