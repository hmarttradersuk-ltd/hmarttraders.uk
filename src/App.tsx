import React, { Suspense, lazy, useEffect, useState } from 'react';
import { HERO_CORE_SERVICES, type ServiceTabId } from './data/company';
import { type LegalPageId } from './data/legalPolicies';
import { type GuidePageId } from './data/solutionGuides';
import {
  getGuidePath,
  getPolicyPath,
  getSeoMetadataForRoute,
  normalizePathname,
  resolveRouteFromLocation,
  type ResolvedRoute,
} from './data/seoRoutes';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TrustExperienceSection } from './components/TrustExperienceSection';
import { AboutSection } from './components/AboutSection';
import { FaqSection } from './components/FaqSection';
import { ConsultationSection } from './components/ConsultationSection';
import { Footer } from './components/Footer';
import { SectionScrollZoom, useLenisScroll } from './components/ScrollMotion';

const MobileAppShowcase = lazy(() => import('./components/MobileAppShowcase'));
const SoftwareDevShowcase = lazy(() => import('./components/SoftwareDevShowcase'));
const TimelineSection = lazy(() => import('./components/TimelineSection'));
const ServicePreviews = lazy(() => import('./components/ServicePreviews'));
const LegalPolicyPage = lazy(() =>
  import('./components/LegalPolicyPage').then((mod) => ({ default: mod.LegalPolicyPage }))
);
const GuidePage = lazy(() =>
  import('./components/GuidePage').then((mod) => ({ default: mod.GuidePage }))
);
const NotFoundPage = lazy(() =>
  import('./components/NotFoundPage').then((mod) => ({ default: mod.NotFoundPage }))
);

function upsertMetaTag(attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonicalLink(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function upsertJsonLd(schemas: Record<string, unknown>[]) {
  let script = document.getElementById('hmart-structured-data') as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = 'hmart-structured-data';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': schemas,
  });
}

function getInitialRoute(): ResolvedRoute {
  if (typeof window === 'undefined') return { kind: 'home' };
  return resolveRouteFromLocation(window.location.pathname, window.location.hash);
}

export default function App() {
  const [route, setRoute] = useState<ResolvedRoute>(getInitialRoute);

  const activePolicy: LegalPageId | null = route.kind === 'policy' ? route.policyId : null;
  const activeGuide: GuidePageId | null = route.kind === 'guide' ? route.guideId : null;
  const isNotFound = route.kind === 'not-found';
  const activeOverlay = activePolicy ?? activeGuide ?? (isNotFound ? '404' : null);

  const { scrollToTop, scrollToElement: lenisScrollToElement } = useLenisScroll(activeOverlay);

  // Normalize legacy hash URLs or trailing slashes once without creating redirect chains
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const { pathname, hash } = window.location;
    const normalized = normalizePathname(pathname);

    if (route.kind === 'guide') {
      const targetPath = getGuidePath(route.guideId);
      if (pathname !== targetPath || hash) {
        window.history.replaceState(null, '', targetPath);
      }
    } else if (route.kind === 'policy') {
      const targetPath = getPolicyPath(route.policyId);
      if (pathname !== targetPath || hash) {
        window.history.replaceState(null, '', targetPath);
      }
    } else if (route.kind === 'home' && pathname !== normalized) {
      window.history.replaceState(null, '', normalized + hash);
    }
  }, [route]);

  // Synchronize browser back/forward navigation & legacy hash updates
  useEffect(() => {
    const syncRoute = () => {
      const next = resolveRouteFromLocation(window.location.pathname, window.location.hash);
      setRoute(next);
      if (next.kind !== 'home') {
        scrollToTop();
      }
    };

    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, [scrollToTop]);

  // Synchronize per-route SEO title, meta description, canonical, robots, OG/Twitter tags & JSON-LD
  useEffect(() => {
    const seo = getSeoMetadataForRoute(route);
    document.title = seo.title;
    upsertMetaTag('name', 'description', seo.description);
    upsertMetaTag('name', 'robots', seo.robots);
    upsertCanonicalLink(seo.canonicalUrl);
    upsertMetaTag('property', 'og:type', seo.ogType);
    upsertMetaTag('property', 'og:url', seo.canonicalUrl);
    upsertMetaTag('property', 'og:title', seo.title);
    upsertMetaTag('property', 'og:description', seo.description);
    upsertMetaTag('name', 'twitter:url', seo.canonicalUrl);
    upsertMetaTag('name', 'twitter:title', seo.title);
    upsertMetaTag('name', 'twitter:description', seo.description);
    upsertJsonLd(seo.jsonLd);
  }, [route]);

  const scrollToElement = (id: string) => {
    const attemptScroll = (retriesLeft: number) => {
      const target = document.getElementById(id);
      if (target) {
        lenisScrollToElement(target);
        return;
      }
      if (retriesLeft > 0) {
        window.setTimeout(() => attemptScroll(retriesLeft - 1), 80);
      }
    };
    requestAnimationFrame(() => attemptScroll(30));
  };

  const handleSelectService = (tab: ServiceTabId) => {
    const targetId = `preview-${tab}`;
    if (route.kind !== 'home') {
      setRoute({ kind: 'home' });
      window.history.pushState(null, '', `/#${targetId}`);
    } else {
      window.history.replaceState(null, '', `/#${targetId}`);
    }
    scrollToElement(targetId);
  };

  const handleNavigateSection = (sectionId: string) => {
    if (sectionId === 'process') {
      handleSelectGuide('guide-engineering-process');
      return;
    }
    if (sectionId === 'top') {
      if (route.kind !== 'home') {
        setRoute({ kind: 'home' });
        window.history.pushState(null, '', '/');
      } else if (window.location.pathname !== '/' || window.location.hash) {
        window.history.replaceState(null, '', '/');
      }
      scrollToTop();
      return;
    }
    if (route.kind !== 'home') {
      setRoute({ kind: 'home' });
      window.history.pushState(null, '', `/#${sectionId}`);
    } else {
      window.history.replaceState(null, '', `/#${sectionId}`);
    }
    scrollToElement(sectionId);
  };

  const handleSelectPolicy = (id: LegalPageId) => {
    const targetPath = getPolicyPath(id);
    setRoute({ kind: 'policy', policyId: id });
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
    scrollToTop();
  };

  const handleSelectGuide = (id: GuidePageId) => {
    const targetPath = getGuidePath(id);
    setRoute({ kind: 'guide', guideId: id });
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
    scrollToTop();
  };

  const handleBackHome = () => {
    setRoute({ kind: 'home' });
    if (window.location.pathname !== '/' || window.location.hash) {
      window.history.pushState(null, '', '/');
    }
    scrollToTop();
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-[#141518] overflow-x-hidden">
      <a href="#main-content" className="hmart-skip-link">
        Skip to content
      </a>
      <Header
        onNavigateSection={handleNavigateSection}
        forceSolid={Boolean(activeOverlay)}
      />

      <main
        id="main-content"
        className={activeOverlay ? 'flex-1 flex flex-col pt-16' : 'flex-1 flex flex-col'}
      >
        {activePolicy ? (
          <Suspense
            fallback={
              <section
                aria-busy="true"
                aria-label="Loading legal policy document"
                className="py-20 bg-white flex-1"
              >
                <div className="max-w-[1440px] 2xl:max-w-[1720px] mx-auto px-6 lg:px-8 space-y-6 animate-pulse">
                  <div className="h-5 w-40 rounded bg-neutral-200" />
                  <div className="h-10 w-80 rounded bg-neutral-200" />
                  <div className="h-64 w-full rounded-xl bg-neutral-100" />
                </div>
              </section>
            }
          >
            <LegalPolicyPage
              activePolicyId={activePolicy}
              onSelectPolicy={handleSelectPolicy}
              onBackHome={handleBackHome}
            />
          </Suspense>
        ) : activeGuide ? (
          <Suspense
            fallback={
              <section
                aria-busy="true"
                aria-label="Loading engineering guide"
                className="py-20 bg-white flex-1"
              >
                <div className="max-w-[1440px] 2xl:max-w-[1720px] mx-auto px-6 lg:px-8 space-y-6 animate-pulse">
                  <div className="h-5 w-40 rounded bg-neutral-200" />
                  <div className="h-10 w-80 rounded bg-neutral-200" />
                  <div className="h-64 w-full rounded-xl bg-neutral-100" />
                </div>
              </section>
            }
          >
            <GuidePage
              activeGuideId={activeGuide}
              onSelectGuide={handleSelectGuide}
              onBackHome={handleBackHome}
              onNavigateHomepageSection={handleNavigateSection}
              onOpenServicePreview={handleSelectService}
            />
          </Suspense>
        ) : isNotFound ? (
          <Suspense
            fallback={
              <section aria-busy="true" className="py-20 bg-white flex-1">
                <div className="max-w-4xl mx-auto px-6 lg:px-8 space-y-4 animate-pulse">
                  <div className="h-5 w-32 rounded bg-neutral-200" />
                  <div className="h-10 w-64 rounded bg-neutral-200" />
                </div>
              </section>
            }
          >
            <NotFoundPage
              requestedPath={route.kind === 'not-found' ? route.path : '/'}
              onBackHome={handleBackHome}
              onSelectGuide={handleSelectGuide}
              onNavigateHomepageSection={handleNavigateSection}
            />
          </Suspense>
        ) : (
          <>
            {/* BAND 1 (OBSIDIAN): Synchronized Animated Hero + Capability Showcase */}
            <HeroSection onNavigateSection={handleNavigateSection} />

            {/* Trust & Experience Continuation Strip */}
            <TrustExperienceSection />

            {/* BAND 2 (BLACK): Core Engineering & Digital Offerings */}
            <section
              id="core-offerings"
              className="py-16 lg:py-20 bg-[#141518] text-white border-t border-neutral-800 overflow-x-clip"
            >
              <SectionScrollZoom>
                <div className="max-w-[1440px] 2xl:max-w-[1720px] mx-auto px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-neutral-800">
                  <div>
                    <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#E84A1A]">
                      Core Engineering &amp; Digital Offerings
                    </p>
                    <h2
                      className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white mt-2"
                      style={{ textWrap: 'balance' }}
                    >
                      Six core engineering disciplines delivered across web, mobile &amp; commerce
                    </h2>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-400 max-w-md">
                    Interactive product demonstrations follow directly below so visitors can inspect
                    real software workflows inline.
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {HERO_CORE_SERVICES.map((service) => (
                    <div
                      key={service.index}
                      className="p-5 rounded-xl border border-neutral-800 bg-[#1B1D22]"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs font-semibold text-[#E84A1A]">
                          {service.index}
                        </span>
                        <h3 className="font-display text-base font-bold text-white">
                          {service.label}
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-neutral-400 mt-2 leading-relaxed">
                        {service.scope}
                      </p>
                    </div>
                  ))}
                </div>
                </div>
              </SectionScrollZoom>
            </section>

            {/* BAND 3 (WHITE): Multi-Smartphone Mobile Application Showcase */}
            <Suspense
              fallback={
                <section
                  id="mobile-showcase"
                  aria-busy="true"
                  aria-label="Loading mobile application showcase"
                  className="py-20 lg:py-28 border-t border-neutral-200 bg-white"
                >
                  <div className="max-w-[1440px] 2xl:max-w-[1720px] mx-auto px-6 lg:px-8 space-y-8 animate-pulse">
                    <div className="h-4 w-56 rounded bg-neutral-200" />
                    <div className="h-12 w-2/3 max-w-2xl rounded bg-neutral-200" />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                      {[0, 1, 2, 3].map((slot) => (
                        <div key={slot} className="h-[540px] rounded-[2.5rem] bg-neutral-100" />
                      ))}
                    </div>
                  </div>
                </section>
              }
            >
              <MobileAppShowcase onNavigateSection={handleNavigateSection} />
            </Suspense>

            {/* BAND 4 (BLACK): Software Development Showcase (Code -> Build -> Finished App) */}
            <Suspense
              fallback={
                <section
                  id="software-showcase"
                  aria-busy="true"
                  aria-label="Loading software development showcase"
                  className="py-20 lg:py-28 border-t border-neutral-800 bg-[#141518]"
                >
                  <div className="max-w-[1440px] 2xl:max-w-[1720px] mx-auto px-6 lg:px-8 space-y-8 animate-pulse">
                    <div className="h-4 w-52 rounded bg-neutral-800" />
                    <div className="h-12 w-2/3 max-w-2xl rounded bg-neutral-800" />
                    <div className="h-[584px] rounded-2xl bg-[#1B1D22] border border-neutral-800" />
                  </div>
                </section>
              }
            >
              <SoftwareDevShowcase onNavigateSection={handleNavigateSection} />
            </Suspense>

            {/* BANDS 5–10 (WHITE <-> BLACK): Separate Interactive Product Demonstrations */}
            <Suspense
              fallback={
                <section
                  id="preview-mobile"
                  aria-busy="true"
                  aria-label="Loading interactive software previews"
                  className="py-20 lg:py-24 border-t border-neutral-200 bg-white"
                >
                  <div className="max-w-[1440px] 2xl:max-w-[1720px] mx-auto px-6 lg:px-8 space-y-6 animate-pulse">
                    <div className="h-4 w-44 rounded bg-neutral-200" />
                    <div className="h-10 w-2/3 max-w-xl rounded bg-neutral-200" />
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-2">
                      <div className="lg:col-span-7 h-80 rounded-xl bg-[#FAFAFB] border border-neutral-200" />
                      <div className="lg:col-span-5 h-80 rounded-xl bg-[#141518]" />
                    </div>
                  </div>
                </section>
              }
            >
              <ServicePreviews onNavigateSection={handleNavigateSection} />
            </Suspense>

            {/* BAND 11 (WHITE): About H Mart Traders Limited */}
            <AboutSection />

            {/* BAND 12 (BLACK): Experience & Engineering Progression Timeline */}
            <Suspense
              fallback={
                <section
                  id="journey"
                  aria-busy="true"
                  aria-label="Loading engineering journey timeline"
                  className="py-20 lg:py-24 border-t border-neutral-800 bg-[#141518]"
                >
                  <div className="max-w-[1440px] 2xl:max-w-[1720px] mx-auto px-6 lg:px-8 space-y-6 animate-pulse">
                    <div className="h-4 w-48 rounded bg-neutral-800" />
                    <div className="h-10 w-2/3 max-w-xl rounded bg-neutral-800" />
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-5 pt-4">
                      {[0, 1, 2, 3].map((slot) => (
                        <div
                          key={slot}
                          className="h-60 rounded-2xl bg-[#1B1D22] border border-neutral-800"
                        />
                      ))}
                    </div>
                  </div>
                </section>
              }
            >
              <TimelineSection onNavigateSection={handleNavigateSection} />
            </Suspense>

            {/* BAND 13 (WHITE): Frequently Asked Questions */}
            <FaqSection onNavigateSection={handleNavigateSection} />

            {/* BAND 14 (BLACK): Contact & Consultation Form */}
            <ConsultationSection />
          </>
        )}
      </main>

      <Footer
        onSelectService={handleSelectService}
        onSelectPolicy={handleSelectPolicy}
        onSelectGuide={handleSelectGuide}
        onNavigateSection={handleNavigateSection}
      />
    </div>
  );
}
