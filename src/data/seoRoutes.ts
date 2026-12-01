import { COMPANY, SERVICE_DIRECTORY } from './company';
import { LEGAL_DOCUMENTS, type LegalPageId } from './legalPolicies';
import { SOLUTION_GUIDES, type GuidePageId } from './solutionGuides';

export const CANONICAL_ORIGIN = COMPANY.websiteUrl;
export const OG_IMAGE_URL = `${CANONICAL_ORIGIN}/og-image.png`;
export const OG_IMAGE_WIDTH = '1200';
export const OG_IMAGE_HEIGHT = '630';

export const GUIDE_PATH_MAP: Record<GuidePageId, string> = {
  'guide-digital-products': '/guides/digital-products',
  'guide-plugins-integrations': '/guides/plugins-integrations',
  'guide-shopify-ecommerce': '/guides/shopify-ecommerce',
  'guide-software-development': '/guides/software-development',
  'guide-supplier-technology': '/guides/supplier-technology',
  'guide-mobile-applications': '/guides/mobile-applications',
  'guide-engineering-process': '/guides/engineering-process',
};

export const POLICY_PATH_MAP: Record<LegalPageId, string> = {
  'privacy-policy': '/privacy-policy',
  'terms-and-conditions': '/terms-and-conditions',
  disclaimer: '/disclaimer',
  'cookie-policy': '/cookie-policy',
  'refund-policy': '/refund-policy',
};

const PATH_TO_GUIDE_MAP: Record<string, GuidePageId> = Object.fromEntries(
  Object.entries(GUIDE_PATH_MAP).map(([id, p]) => [p, id as GuidePageId])
);

const PATH_TO_POLICY_MAP: Record<string, LegalPageId> = Object.fromEntries(
  Object.entries(POLICY_PATH_MAP).map(([id, p]) => [p, id as LegalPageId])
);

export function getGuidePath(id: GuidePageId): string {
  return GUIDE_PATH_MAP[id];
}

export function getPolicyPath(id: LegalPageId): string {
  return POLICY_PATH_MAP[id];
}

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
}

export type ResolvedRoute =
  | { kind: 'home' }
  | { kind: 'guide'; guideId: GuidePageId }
  | { kind: 'policy'; policyId: LegalPageId }
  | { kind: 'not-found'; path: string };

export function resolveRouteFromLocation(pathname: string, hash: string): ResolvedRoute {
  const normalizedPath = normalizePathname(pathname);
  const rawHash = hash.replace(/^#\/?/, '');

  if (normalizedPath === '/') {
    if (rawHash === 'process') {
      return { kind: 'guide', guideId: 'guide-engineering-process' };
    }
    if (rawHash in GUIDE_PATH_MAP) {
      return { kind: 'guide', guideId: rawHash as GuidePageId };
    }
    if (rawHash in POLICY_PATH_MAP) {
      return { kind: 'policy', policyId: rawHash as LegalPageId };
    }
    return { kind: 'home' };
  }

  if (normalizedPath in PATH_TO_GUIDE_MAP) {
    return { kind: 'guide', guideId: PATH_TO_GUIDE_MAP[normalizedPath] };
  }
  if (normalizedPath in PATH_TO_POLICY_MAP) {
    return { kind: 'policy', policyId: PATH_TO_POLICY_MAP[normalizedPath] };
  }

  return { kind: 'not-found', path: pathname };
}

export interface RouteSeoMetadata {
  title: string;
  description: string;
  canonicalUrl: string;
  robots: string;
  ogType: 'website' | 'article';
  jsonLd: Record<string, unknown>[];
}

const GUIDE_SEO_COPY: Record<GuidePageId, { title: string; description: string }> = {
  'guide-digital-products': {
    title: 'Commercial Digital Products Guide | H Mart Traders Limited',
    description:
      'Discover how H Mart Traders Limited scopes and builds custom digital products, commercial margin calculators, stock ledgers, and operational web tools.',
  },
  'guide-plugins-integrations': {
    title: 'Plugins & API Integrations Guide | H Mart Traders Limited',
    description:
      'Lightweight WooCommerce and WordPress plugins, signed REST/GraphQL ERP webhooks, and UK courier API bridges engineered for Core Web Vitals speed.',
  },
  'guide-shopify-ecommerce': {
    title: 'Shopify & E-Commerce Engineering | H Mart Traders Limited',
    description:
      'Bespoke Shopify OS 2.0 Liquid themes, B2B wholesale pricing engines, and high-speed custom e-commerce storefronts built by H Mart Traders Limited.',
  },
  'guide-software-development': {
    title: 'Custom Software Development Guide | H Mart Traders Limited',
    description:
      'Full-lifecycle custom web applications, typed TypeScript architectures, and operational workflow platforms tailored for growing UK and global businesses.',
  },
  'guide-supplier-technology': {
    title: 'B2B Supplier & SP-API Solutions | H Mart Traders Limited',
    description:
      'Centralised B2B supplier portals, DPD and Royal Mail dispatch sync, warehouse ledgers, and Amazon SP-API seller automation built in TypeScript and Node.js.',
  },
  'guide-mobile-applications': {
    title: 'iOS & Android Mobile App Guide | H Mart Traders Limited',
    description:
      'Native Swift, Kotlin, and React Native iOS and Android mobile apps built for B2B ordering, offline-first courier delivery, and executive dashboards.',
  },
  'guide-engineering-process': {
    title: 'Four-Stage Engineering Process | H Mart Traders Limited',
    description:
      'How H Mart Traders Limited delivers software from discovery and UI/UX prototyping to full-stack sprints, QA audits, and 30-day post-launch warranty.',
  },
};

const POLICY_SEO_COPY: Record<LegalPageId, { title: string; description: string }> = {
  'privacy-policy': {
    title: 'Privacy Policy | H Mart Traders Limited',
    description:
      'Read the H Mart Traders Limited Privacy Policy covering UK GDPR, Data Protection Act 2018, PECR compliance, inquiry data retention, and user privacy rights.',
  },
  'terms-and-conditions': {
    title: 'Terms and Conditions | H Mart Traders Limited',
    description:
      'Terms and Conditions governing access to hmarttraders.uk and custom software engineering, mobile app, and digital service engagements with H Mart Traders.',
  },
  disclaimer: {
    title: 'Disclaimer | H Mart Traders Limited',
    description:
      'Clarification of interactive software previews, technical benchmarks, third-party platform compatibility notices, and outbound links on hmarttraders.uk.',
  },
  'cookie-policy': {
    title: 'Cookie Policy | H Mart Traders Limited',
    description:
      'Learn how H Mart Traders Limited uses strictly necessary and functional browser storage on hmarttraders.uk in line with UK GDPR and PECR transparency rules.',
  },
  'refund-policy': {
    title: 'Refund & Service Policy | H Mart Traders Limited',
    description:
      'Clear milestone billing, pre-work cancellation terms, 14-day UAT review, and 30-day post-launch defect warranty for H Mart Traders Limited software projects.',
  },
};

const ORGANIZATION_NODE = {
  '@type': 'Organization',
  '@id': `${CANONICAL_ORIGIN}/#organization`,
  name: COMPANY.name,
  legalName: COMPANY.name,
  url: `${CANONICAL_ORIGIN}/`,
  email: COMPANY.contactEmail,
  foundingDate: COMPANY.incorporationDate,
  areaServed: 'GB',
  identifier: {
    '@type': 'PropertyValue',
    propertyID: 'UK Companies House Registration Number',
    value: COMPANY.companyNumber,
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: COMPANY.registeredOffice,
    addressLocality: 'London',
    addressRegion: 'Greater London',
    postalCode: 'E13 8HJ',
    addressCountry: COMPANY.registeredCountry,
  },
  logo: {
    '@type': 'ImageObject',
    url: `${CANONICAL_ORIGIN}/android-chrome-512x512.png`,
    width: 512,
    height: 512,
  },
  contactPoint: {
    '@type': 'ContactPoint',
    email: COMPANY.contactEmail,
    telephone: COMPANY.contactPhone,
    contactType: 'sales',
    availableLanguage: ['English'],
  },
};

const WEBSITE_NODE = {
  '@type': 'WebSite',
  '@id': `${CANONICAL_ORIGIN}/#website`,
  url: `${CANONICAL_ORIGIN}/`,
  name: COMPANY.name,
  publisher: { '@id': `${CANONICAL_ORIGIN}/#organization` },
  inLanguage: 'en-GB',
};

const FAQ_ENTITIES = [
  {
    q: 'Can we start with just a business idea if we do not have a technical team?',
    a: `Yes. ${COMPANY.name} manages the full software lifecycle—from initial planning and functional specification through UI/UX prototyping, full-stack engineering, QA testing, and production deployment.`,
  },
  {
    q: 'Do you build custom software for UK suppliers as well as Shopify and Amazon sellers?',
    a: 'Yes. We specialise in commercial infrastructure for UK-based and local suppliers alongside multi-channel brands, including B2B wholesale ordering portals, Royal Mail / DPD dispatch sync, Shopify OS 2.0 themes, custom plugins, and Amazon SP-API automation.',
  },
  {
    q: 'How is code ownership and security handled for custom projects?',
    a: 'All bespoke source code, repositories, mobile app store listings, and database schemas engineered for your business transfer 100% to your company upon milestone completion, following UK GDPR and OWASP security best practices.',
  },
  {
    q: 'Can you integrate our new mobile app or portal with existing ERPs and accounting tools?',
    a: 'Yes. Our engineering team regularly integrates custom software with Xero, QuickBooks, WooCommerce, Shopify Admin GraphQL, Amazon SP-API, and third-party UK warehouse or courier APIs.',
  },
  {
    q: 'What post-launch support and maintenance do you provide?',
    a: 'Every production launch includes a 30-day post-deployment defect warranty covering fixes against agreed specifications, plus optional ongoing support retainers for feature updates, OS compatibility, and API maintenance.',
  },
];

export function getSeoMetadataForRoute(route: ResolvedRoute): RouteSeoMetadata {
  if (route.kind === 'guide') {
    const guide = SOLUTION_GUIDES.find((g) => g.id === route.guideId) ?? SOLUTION_GUIDES[0];
    const path = GUIDE_PATH_MAP[guide.id];
    const canonicalUrl = `${CANONICAL_ORIGIN}${path}`;
    const copy = GUIDE_SEO_COPY[guide.id];

    return {
      title: copy.title,
      description: copy.description,
      canonicalUrl,
      robots: 'index, follow',
      ogType: 'article',
      jsonLd: [
        ORGANIZATION_NODE,
        WEBSITE_NODE,
        {
          '@type': 'WebPage',
          '@id': `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: copy.title,
          description: copy.description,
          isPartOf: { '@id': `${CANONICAL_ORIGIN}/#website` },
          inLanguage: 'en-GB',
        },
        {
          '@type': 'TechArticle',
          headline: guide.title,
          description: guide.summary,
          url: canonicalUrl,
          author: { '@id': `${CANONICAL_ORIGIN}/#organization` },
          publisher: { '@id': `${CANONICAL_ORIGIN}/#organization` },
          image: OG_IMAGE_URL,
          dateModified: '2026-11-30',
          inLanguage: 'en-GB',
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: COMPANY.shortName,
              item: `${CANONICAL_ORIGIN}/`,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: guide.navLabel,
              item: canonicalUrl,
            },
          ],
        },
      ],
    };
  }

  if (route.kind === 'policy') {
    const doc = LEGAL_DOCUMENTS.find((d) => d.id === route.policyId) ?? LEGAL_DOCUMENTS[0];
    const path = POLICY_PATH_MAP[doc.id];
    const canonicalUrl = `${CANONICAL_ORIGIN}${path}`;
    const copy = POLICY_SEO_COPY[doc.id];

    return {
      title: copy.title,
      description: copy.description,
      canonicalUrl,
      robots: 'index, follow',
      ogType: 'website',
      jsonLd: [
        ORGANIZATION_NODE,
        WEBSITE_NODE,
        {
          '@type': 'WebPage',
          '@id': `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: copy.title,
          description: copy.description,
          dateModified: '2026-11-27',
          isPartOf: { '@id': `${CANONICAL_ORIGIN}/#website` },
          publisher: { '@id': `${CANONICAL_ORIGIN}/#organization` },
          inLanguage: 'en-GB',
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: COMPANY.shortName,
              item: `${CANONICAL_ORIGIN}/`,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: doc.navLabel,
              item: canonicalUrl,
            },
          ],
        },
      ],
    };
  }

  if (route.kind === 'not-found') {
    return {
      title: 'Page Not Found (404) | H Mart Traders Limited',
      description:
        'The requested page could not be found on H Mart Traders Limited. Return to the homepage or explore our software engineering guides.',
      canonicalUrl: `${CANONICAL_ORIGIN}/`,
      robots: 'noindex, nofollow',
      ogType: 'website',
      jsonLd: [ORGANIZATION_NODE, WEBSITE_NODE],
    };
  }

  const homeTitle = 'H Mart Traders Limited | Software & Digital Engineering';
  const homeDesc =
    'H Mart Traders Limited delivers custom software engineering, mobile applications, Shopify stores, B2B supplier portals, and digital products in the UK.';

  return {
    title: homeTitle,
    description: homeDesc,
    canonicalUrl: `${CANONICAL_ORIGIN}/`,
    robots: 'index, follow',
    ogType: 'website',
    jsonLd: [
      ORGANIZATION_NODE,
      WEBSITE_NODE,
      {
        '@type': 'WebPage',
        '@id': `${CANONICAL_ORIGIN}/#webpage`,
        url: `${CANONICAL_ORIGIN}/`,
        name: homeTitle,
        description: homeDesc,
        isPartOf: { '@id': `${CANONICAL_ORIGIN}/#website` },
        about: { '@id': `${CANONICAL_ORIGIN}/#organization` },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: OG_IMAGE_URL,
          width: 1200,
          height: 630,
        },
        inLanguage: 'en-GB',
      },
      {
        '@type': 'Service',
        serviceType: 'Software & Digital Engineering',
        provider: { '@id': `${CANONICAL_ORIGIN}/#organization` },
        areaServed: 'GB',
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Engineering & Digital Services',
          itemListElement: SERVICE_DIRECTORY.map((svc) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: svc.title,
              description: svc.summary,
            },
          })),
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQ_ENTITIES.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: COMPANY.shortName,
            item: `${CANONICAL_ORIGIN}/`,
          },
        ],
      },
    ],
  };
}
