import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { COMPANY } from '../data/company';
import { SOLUTION_GUIDES, type GuidePageId } from '../data/solutionGuides';
import { getGuidePath } from '../data/seoRoutes';

interface NotFoundPageProps {
  requestedPath: string;
  onBackHome: () => void;
  onSelectGuide: (id: GuidePageId) => void;
  onNavigateHomepageSection: (sectionId: string) => void;
}

export function NotFoundPage({
  requestedPath,
  onBackHome,
  onSelectGuide,
  onNavigateHomepageSection,
}: NotFoundPageProps) {
  return (
    <section className="py-16 lg:py-24 bg-white flex-1">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#E84A1A]">
          404 · Page Not Found
        </p>

        <h1
          className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#141518] mt-3"
          style={{ textWrap: 'balance' }}
        >
          This page could not be found
        </h1>

        <p className="mt-4 text-base text-neutral-600 leading-relaxed max-w-2xl">
          The URL <span className="font-mono text-[#141518]">{requestedPath}</span> does not match an
          active page on {COMPANY.domain}. You can return to the homepage, inspect our engineering
          guides, or contact our team directly.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3.5">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onBackHome();
            }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#141518] hover:bg-[#E84A1A] text-xs font-semibold text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Return to Homepage</span>
          </a>

          <a
            href="/#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHomepageSection('contact');
            }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-neutral-300 hover:border-[#141518] text-xs font-semibold text-[#141518] transition-colors"
          >
            <span>Contact {COMPANY.shortName}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-12 pt-8 border-t border-neutral-200">
          <p className="font-display text-xs font-bold uppercase tracking-wider text-neutral-500">
            Explore Engineering &amp; Solution Guides
          </p>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {SOLUTION_GUIDES.slice(0, 4).map((guide) => {
              const path = getGuidePath(guide.id);
              return (
                <a
                  key={guide.id}
                  href={path}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectGuide(guide.id);
                  }}
                  className="p-4 rounded-xl border border-neutral-200 bg-[#FAFAFB] hover:bg-white hover:border-[#141518] transition-colors flex items-center justify-between gap-3"
                >
                  <span className="font-display text-sm font-bold text-[#141518]">
                    {guide.navLabel}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#E84A1A] shrink-0" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default NotFoundPage;
