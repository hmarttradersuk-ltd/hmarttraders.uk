import { COMPANY, type ServiceTabId } from './company';

export type GuidePageId =
  | 'guide-digital-products'
  | 'guide-plugins-integrations'
  | 'guide-shopify-ecommerce'
  | 'guide-software-development'
  | 'guide-supplier-technology'
  | 'guide-mobile-applications'
  | 'guide-engineering-process';

export interface SolutionGuideSection {
  heading: string;
  body: string;
  points?: string[];
}

export interface SolutionGuideDocument {
  id: GuidePageId;
  navLabel: string;
  eyebrow: string;
  title: string;
  summary: string;
  stack: string[];
  previewAnchor: ServiceTabId | 'mobile-showcase' | 'software-showcase';
  previewButtonLabel: string;
  sections: SolutionGuideSection[];
}

export const SOLUTION_GUIDES: SolutionGuideDocument[] = [
  {
    id: 'guide-digital-products',
    navLabel: 'Digital Products Guide',
    eyebrow: 'Engineering Guide · Digital Products',
    title: 'Commercial Digital Products & Utility Tooling',
    summary: `How ${COMPANY.name} scopes, builds, and maintains focused application utilities, margin calculators, and commercial web tools for modern operations teams.`,
    stack: ['TypeScript', 'React', 'Node.js', 'REST / GraphQL'],
    previewAnchor: 'ecommerce',
    previewButtonLabel: 'Inspect E-Commerce & Margin Tools Preview',
    sections: [
      {
        heading: '01. Built Around Clear Operational Workflows',
        body: 'Commercial teams rely on focused calculators, stock ledgers, and client portals that execute daily tasks without spreadsheet fragility or bloat. We structure every digital product around fast interactive state, clean validation, and predictable audit outputs.',
        points: [
          'Unit margin, VAT, and wholesale tier pricing calculators',
          'Multi-channel warehouse stock and reorder alert views',
          'Automated PDF/CSV statement generation for finance handoff',
        ],
      },
      {
        heading: '02. Maintainable Source Ownership',
        body: 'Commissioned product codebases are structured modularly in TypeScript with documented state flows and full repository handover upon milestone completion.',
      },
    ],
  },
  {
    id: 'guide-plugins-integrations',
    navLabel: 'Plugins & Integrations',
    eyebrow: 'Engineering Guide · Plugins & APIs',
    title: 'Custom Plugins, Storefront Extensions & API Integrations',
    summary:
      'Connecting WooCommerce, WordPress, ERPs, payment gateways, and UK courier APIs through lightweight, isolated plugin architecture.',
    stack: ['TypeScript', 'PHP 8', 'REST Webhooks', 'Redis Cache'],
    previewAnchor: 'plugins',
    previewButtonLabel: 'Inspect Plugins & Performance Preview',
    sections: [
      {
        heading: '01. Purpose-Built Storefront & ERP Bridges',
        body: 'Off-the-shelf extensions often introduce heavy third-party scripts and conflicting checkout hooks. Our custom plugins execute narrowly scoped business logic with signed webhook validation and zero unnecessary front-end payloads.',
        points: [
          'Custom WooCommerce shipping rules, tax logic, and bundle pricing',
          'Authenticated webhook sync to Royal Mail, DPD, Xero, and internal ERPs',
          'Fragment caching and script deferral to protect Core Web Vitals',
        ],
      },
      {
        heading: '02. Predictable Performance Profiling',
        body: 'Every extension is benchmarked against LCP and main-thread execution budgets prior to deployment so storefront checkout conversion remains uncompromised.',
      },
    ],
  },
  {
    id: 'guide-shopify-ecommerce',
    navLabel: 'Shopify & E-Commerce Guide',
    eyebrow: 'Engineering Guide · Commerce Platforms',
    title: 'Shopify OS 2.0 Storefronts & Custom E-Commerce Platforms',
    summary:
      'High-speed Liquid 2.0 storefronts, bespoke D2C & B2B checkout customisations, and multi-warehouse e-commerce architectures.',
    stack: ['Shopify Liquid 2.0', 'Hydrogen', 'Shopify Functions', 'Next.js'],
    previewAnchor: 'shopify',
    previewButtonLabel: 'Inspect Shopify & Storefront Preview',
    sections: [
      {
        heading: '01. Online Store 2.0 Architecture',
        body: 'We craft custom Shopify OS 2.0 sections, schema-driven merchandising blocks, and mobile-first PDP/cart flows tuned for rapid load times and UK GBP / multi-currency tax accuracy.',
        points: [
          'Custom OS 2.0 modular theme development without heavy page-builder bloat',
          'B2B wholesale catalog gating, case-lot minimums, and tier pricing',
          'Express wallet checkouts and clean Xero / accounting reconciliation',
        ],
      },
      {
        heading: '02. Full-Stack Commerce Beyond Templates',
        body: 'Where operations outgrow standard storefronts, we pair storefront front-ends with dedicated warehouse pricing engines, split-shipment logic, and CSV bulk intake portals.',
      },
    ],
  },
  {
    id: 'guide-software-development',
    navLabel: 'Custom Software Development',
    eyebrow: 'Engineering Guide · Custom Software',
    title: 'Custom Web Applications & Enterprise Business Software',
    summary:
      'Tailored software systems, workflow consoles, and data-driven internal platforms engineered around clean TypeScript modules and reliable APIs.',
    stack: ['TypeScript', 'React', 'Node.js', 'PostgreSQL'],
    previewAnchor: 'software-showcase',
    previewButtonLabel: 'Inspect Software Studio Demonstration',
    sections: [
      {
        heading: '01. Architecture Tailored to Real Operations',
        body: 'Generic SaaS tools rarely align cleanly with established supplier pricing rules, approval chains, or reporting formats. We build bespoke web applications structured explicitly around your team’s domain model.',
        points: [
          'Typed domain models, predictable API contracts, and audit trails',
          'Role-based dashboards for operations, finance, and logistics leads',
          'Clean separation between core business logic and UI presentation',
        ],
      },
      {
        heading: '02. Structured Delivery & Long-Term Handover',
        body: 'Software builds ship through transparent milestones—architecture blueprint, staging builds, user acceptance review, and a 30-day post-launch defect warranty.',
      },
    ],
  },
  {
    id: 'guide-supplier-technology',
    navLabel: 'Supplier Technology Solutions',
    eyebrow: 'Engineering Guide · B2B & Marketplace Systems',
    title: 'Supplier B2B Portals, Courier Sync & Amazon SP-API Tooling',
    summary:
      'Connecting UK wholesale stock ledgers, automated trade purchase orders, DPD/Royal Mail dispatch manifests, and Amazon Selling Partner API workflows.',
    stack: ['Node.js', 'PostgreSQL', 'Amazon SP-API', 'DPD / Royal Mail API'],
    previewAnchor: 'supplier',
    previewButtonLabel: 'Inspect B2B Supplier Workflow Preview',
    sections: [
      {
        heading: '01. Centralised Wholesale & Courier Execution',
        body: 'B2B suppliers need strict stock reservation across channels alongside frictionless trade buyer self-service. Our portals synchronise warehouse inventory in real time and automate courier manifest generation.',
        points: [
          'Live stock allocation across Shopify, B2B trade portals, and marketplaces',
          'Instant contract tier validation and automated VAT invoices',
          'Zero-touch Royal Mail and DPD dispatch labels with live buyer tracking',
        ],
      },
      {
        heading: '02. Amazon SP-API Seller & Supplier Automation',
        body: 'For Amazon sellers and distributors, we build margin-guarded Buy Box repricers, ASIN research queues, FBA restock planners, and settlement reconciliation dashboards.',
      },
    ],
  },
  {
    id: 'guide-mobile-applications',
    navLabel: 'Mobile Application Development',
    eyebrow: 'Engineering Guide · Mobile Apps',
    title: 'Native & Cross-Platform iOS and Android Applications',
    summary:
      'Responsive customer apps, B2B barcode ordering tools, studio media editors, and offline-capable courier delivery apps.',
    stack: ['Swift', 'Kotlin', 'React Native', 'SQLite Offline'],
    previewAnchor: 'mobile-showcase',
    previewButtonLabel: 'Inspect Mobile Application Previews',
    sections: [
      {
        heading: '01. Ergonomic Mobile Experiences',
        body: 'Whether serving trade buyers placing repeat wholesale orders or couriers scanning parcels in areas with intermittent signal, we engineer mobile UIs with snappy frame pacing and local-first resilience.',
        points: [
          'B2B mobile ordering with barcode camera scanning and Apple/Google Pay',
          'Offline-first courier tracking, digital signatures, and photo POD',
          'Executive dashboards for instant stock alerts and invoice sign-off',
        ],
      },
      {
        heading: '02. App Store & Play Store Release Readiness',
        body: 'Every build is prepared with complete signing workflows, privacy declarations, and store-ready asset packages for Apple App Store and Google Play distribution.',
      },
    ],
  },
  {
    id: 'guide-engineering-process',
    navLabel: 'Engineering Process',
    eyebrow: 'Methodology · Full Lifecycle',
    title: 'Four-Stage Software Engineering & Delivery Process',
    summary:
      'How H Mart Traders Limited moves from initial requirements discovery and interactive UI/UX prototyping to agile engineering sprints and production QA launch.',
    stack: ['Discovery Spec', 'UI/UX Prototype', 'Full-Stack Sprint', 'QA & 30-Day SLA'],
    previewAnchor: 'software-showcase',
    previewButtonLabel: 'Return to Software Showcase',
    sections: [
      {
        heading: '01. Transparent Milestones & Direct Communication',
        body: 'Every client project proceeds through verifiable milestones with regular staging previews, clear technical accountability, and 100% IP transfer upon completion.',
      },
    ],
  },
];
