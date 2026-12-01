import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Mail } from 'lucide-react';
import { COMPANY, type ServiceTabId } from '../data/company';
import { SOLUTION_GUIDES, type GuidePageId } from '../data/solutionGuides';
import { getGuidePath } from '../data/seoRoutes';
import { ProcessSection } from './ProcessSection';

interface GuidePageProps {
  activeGuideId: GuidePageId;
  onSelectGuide: (id: GuidePageId) => void;
  onBackHome: () => void;
  onNavigateHomepageSection: (sectionId: string) => void;
  onOpenServicePreview: (tab: ServiceTabId) => void;
}

export function GuidePage({
  activeGuideId,
  onSelectGuide,
  onBackHome,
  onNavigateHomepageSection,
  onOpenServicePreview,
}: GuidePageProps) {
  const guide = SOLUTION_GUIDES.find((g) => g.id === activeGuideId) ?? SOLUTION_GUIDES[0];
  const isProcessGuide = guide.id === 'guide-engineering-process';

  const handleOpenPreview = () => {
    if (
      guide.previewAnchor === 'mobile-showcase' ||
      guide.previewAnchor === 'software-showcase'
    ) {
      onNavigateHomepageSection(guide.previewAnchor);
    } else {
      onOpenServicePreview(guide.previewAnchor);
    }
  };

  return (
    <section className="py-14 lg:py-20 bg-white flex-1">
      <div className="max-w-[1440px] 2xl:max-w-[1720px] mx-auto px-6 lg:px-8">
        {/* Top Return Bar */}
        <div className="pb-8 border-b border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#141518] hover:text-[#E84A1A] transition-colors self-start focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E84A1A]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to {COMPANY.shortName}</span>
          </button>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-neutral-500">
            <span className="font-semibold text-[#141518]">{COMPANY.name}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">{COMPANY.domain}</span>
            <span aria-hidden="true">·</span>
            <span>Engineering Documentation</span>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Guide Switcher */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <div className="rounded-xl border border-neutral-200 bg-[#FAFAFB] p-5">
              <p className="font-display text-xs font-bold tracking-wide text-[#141518] pb-3 border-b border-neutral-200">
                Engineering &amp; Solution Guides
              </p>
              <nav className="mt-3 space-y-1" aria-label="Solution Guide Navigation">
                {SOLUTION_GUIDES.map((item) => {
                  const isActive = item.id === guide.id;
                  return (
                    <a
                      key={item.id}
                      href={getGuidePath(item.id)}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectGuide(item.id);
                      }}
                      className={`block px-3.5 py-2.5 text-sm font-medium rounded-lg transition-colors duration-150 ${
                        isActive
                          ? 'bg-[#141518] text-white font-semibold'
                          : 'text-neutral-700 hover:bg-white hover:text-[#141518]'
                      }`}
                    >
                      {item.navLabel}
                    </a>
                  );
                })}
              </nav>
            </div>

            <div className="rounded-xl border border-neutral-200 bg-[#141518] text-white p-5 space-y-3">
              <p className="font-display text-xs font-bold text-white">
                Need a Technical Scope?
              </p>
              <p className="text-xs text-neutral-300 leading-relaxed">
                Speak directly with our UK engineering team regarding architecture, timelines, and
                custom deliverables.
              </p>
              <div className="pt-1 flex flex-col gap-2.5">
                <a
                  href={`mailto:${COMPANY.contactEmailMailto}`}
                  className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#E84A1A] hover:text-white transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{COMPANY.contactEmail}</span>
                </a>
                <button
                  type="button"
                  onClick={() => onNavigateHomepageSection('contact')}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#E84A1A] hover:bg-[#D03E12] text-xs font-semibold text-white transition-colors"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </aside>

          {/* Right Detailed Guide Content */}
          <article className="lg:col-span-8">
            <p className="text-xs font-semibold tracking-wide text-[#E84A1A]">{guide.eyebrow}</p>
            <h1
              className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#141518] mt-2"
              style={{ textWrap: 'balance' }}
            >
              {guide.title}
            </h1>

            <p className="mt-4 text-base text-neutral-700 font-medium leading-relaxed pb-6 border-b border-neutral-200">
              {guide.summary}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-neutral-200">
              <p className="font-mono text-xs text-neutral-500">
                Core Stack: <span className="text-[#141518]">{guide.stack.join(' · ')}</span>
              </p>
              <button
                type="button"
                onClick={handleOpenPreview}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#141518] hover:bg-[#E84A1A] text-xs font-semibold text-white transition-colors whitespace-nowrap"
              >
                <span>{guide.previewButtonLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-8 space-y-8">
              {guide.sections.map((section) => (
                <section key={section.heading} className="space-y-3">
                  <h2 className="font-display text-xl font-bold text-[#141518]">
                    {section.heading}
                  </h2>
                  <p className="text-[15px] text-neutral-700 leading-relaxed">{section.body}</p>
                  {section.points && (
                    <ul className="space-y-2.5 pt-2">
                      {section.points.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-2.5 text-sm text-neutral-700"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-[#E84A1A] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            {isProcessGuide && (
              <div className="mt-10 rounded-2xl overflow-hidden border border-neutral-800">
                <ProcessSection onNavigateSection={onNavigateHomepageSection} />
              </div>
            )}

            {/* Contextual Related Engineering Guides */}
            <div className="mt-12 pt-8 border-t border-neutral-200">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Related Engineering Guides
              </p>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SOLUTION_GUIDES.filter((item) => item.id !== guide.id)
                  .slice(0, 2)
                  .map((related) => (
                    <a
                      key={related.id}
                      href={getGuidePath(related.id)}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectGuide(related.id);
                      }}
                      className="p-4 rounded-xl border border-neutral-200 bg-[#FAFAFB] hover:bg-white hover:border-[#141518] transition-colors flex items-center justify-between gap-3"
                    >
                      <span className="font-display text-sm font-bold text-[#141518]">
                        {related.navLabel}
                      </span>
                      <ArrowRight className="w-4 h-4 text-[#E84A1A] shrink-0" aria-hidden="true" />
                    </a>
                  ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default GuidePage;
