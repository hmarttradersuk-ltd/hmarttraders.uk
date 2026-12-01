export type ServiceTabId =
  | 'mobile'
  | 'ecommerce'
  | 'plugins'
  | 'shopify'
  | 'supplier'
  | 'amazon';

export const COMPANY = {
  name: 'H Mart Traders Limited',
  shortName: 'H Mart Traders',
  businessLine: 'Software & Digital Services',
  domain: 'hmarttraders.uk',
  websiteUrl: 'https://hmarttraders.uk',
  contactEmail: 'inquiry@hmarttraders.uk',
  contactEmailMailto: 'hmarttraders.uk@gmail.com',
  contactPhone: '+44 7870 990449',
  contactPhoneTel: '+447870990449',
  companyNumber: '14199456',
  companyType: 'Private Limited Company',
  incorporationDate: '2022-06-27',
  registeredOffice: '414 Barking Road, London, England, E13 8HJ',
  registeredCountry: 'GB',
  sicCode: '47910',
  sicDescription: 'Retail sale via mail order houses or via Internet',
} as const;

export interface CoreOfferingPillar {
  index: string;
  title: string;
  targetSection: string;
  summary: string;
  highlights: string[];
}

export interface HeroCoreService {
  index: string;
  label: string;
  scope: string;
  targetSection: string;
}

export const HERO_CORE_SERVICES: HeroCoreService[] = [
  {
    index: '01',
    label: 'Software Development',
    scope: 'Custom business systems & web apps',
    targetSection: 'software-showcase',
  },
  {
    index: '02',
    label: 'Digital Products',
    scope: 'Commercial tools & utility suites',
    targetSection: 'core-offerings',
  },
  {
    index: '03',
    label: 'Mobile Applications',
    scope: 'Native & cross-platform iOS/Android',
    targetSection: 'mobile-showcase',
  },
  {
    index: '04',
    label: 'Shopify & E-commerce Solutions',
    scope: 'Storefronts, themes & checkout flows',
    targetSection: 'preview-shopify',
  },
  {
    index: '05',
    label: 'Supplier Technology Solutions',
    scope: 'B2B ordering, stock & courier APIs',
    targetSection: 'preview-supplier',
  },
  {
    index: '06',
    label: 'Plugins & Integrations',
    scope: 'Extensions, webhooks & ERP sync',
    targetSection: 'preview-plugins',
  },
];

export const CORE_OFFERING_PILLARS: CoreOfferingPillar[] = [
  {
    index: '01',
    title: 'Mobile Application Development',
    targetSection: 'mobile-showcase',
    summary:
      'Modern native and cross-platform iOS and Android interfaces engineered for smooth everyday responsiveness.',
    highlights: ['iOS & Android application builds', 'User-focused mobile UI/UX flows'],
  },
  {
    index: '02',
    title: 'Custom Software Development',
    targetSection: 'software-showcase',
    summary:
      'Tailored business software, web applications, and workflow dashboards structured around your operations.',
    highlights: ['Web-based enterprise applications', 'Modular TypeScript & API architecture'],
  },
  {
    index: '03',
    title: 'Digital Products',
    targetSection: 'preview-ecommerce',
    summary:
      'Focused digital tools, productivity utilities, and application-based solutions designed for commercial clarity.',
    highlights: ['Application-based product builds', 'Utility & commerce software modules'],
  },
  {
    index: '04',
    title: 'Plugins & Digital Services',
    targetSection: 'preview-plugins',
    summary:
      'Practical technical implementation, third-party plugins, API integrations, and post-launch engineering support.',
    highlights: ['Plugins, extensions & ERP webhooks', 'Storefront & marketplace integrations'],
  },
];

export const ABOUT_COMPANY = {
  eyebrow: 'About H Mart Traders Limited · UK Limited Company',
  headline: 'Software engineering, mobile applications, and digital products built for reliability',
  lead:
    'H Mart Traders Limited is a UK-registered limited company focused on mobile application development, custom software engineering, digital products, and practical digital services for growing businesses.',
  paragraphs: [
    'We design and build custom iOS and Android applications, web-based operational software, e-commerce platforms, custom plugins and extensions, Shopify stores, B2B supplier portals, and marketplace automation tools.',
    'Every system is engineered around clean interface architecture, dependable codebase maintainability, and direct technical accountability from initial specification through production handover.',
  ],
  pillars: [
    {
      index: '01',
      title: 'Mobile & Cross-Platform',
      description:
        'Responsive iOS and Android application experiences tailored for customers, operations teams, and field workflows.',
    },
    {
      index: '02',
      title: 'Custom Software Systems',
      description:
        'Structured web platforms, supplier portals, and commercial storefronts built without brittle template lock-in.',
    },
    {
      index: '03',
      title: 'Digital Integration',
      description:
        'Clean webhook bridges, storefront optimisations, and marketplace tooling that connect existing business workflows.',
    },
  ],
} as const;

export interface ServiceDirectoryItem {
  id: ServiceTabId;
  index: string;
  title: string;
  shortLabel: string;
  subtitle: string;
  stack: string[];
  summary: string;
  deliverables: string[];
}

export const SERVICE_DIRECTORY: ServiceDirectoryItem[] = [
  {
    id: 'mobile',
    index: '01',
    title: 'Mobile Applications',
    shortLabel: 'Mobile Applications',
    subtitle: 'Custom iOS & Android engineering',
    stack: ['Swift', 'Kotlin', 'React Native', 'SQLite Offline'],
    summary:
      'Native and cross-platform iOS and Android applications built for B2B ordering, courier proof-of-delivery, and executive mobile telemetry.',
    deliverables: [
      'B2B wholesale ordering & barcode scanning apps',
      'Offline-first courier tracking & photo POD',
      'App Store & Google Play release pipelines',
    ],
  },
  {
    id: 'plugins',
    index: '02',
    title: 'Plugins and Extensions',
    shortLabel: 'Plugins & Extensions',
    subtitle: 'WooCommerce, WordPress & private APIs',
    stack: ['TypeScript', 'PHP 8', 'REST Webhooks', 'Redis Cache'],
    summary:
      'Purpose-built software plugins, webhooks, and storefront performance extensions that integrate ERP, payment gateways, and supplier feeds.',
    deliverables: [
      'Custom WooCommerce & WordPress plugins',
      'REST / GraphQL webhook bridges & ERP sync',
      'Core Web Vitals & script-isolation optimisation',
    ],
  },
  {
    id: 'supplier',
    index: '03',
    title: 'Suppliers B2B Systems',
    shortLabel: 'Suppliers B2B Systems',
    subtitle: 'UK & local supply chain automation',
    stack: ['Node.js', 'PostgreSQL', 'Royal Mail API', 'DPD API'],
    summary:
      'Dedicated digital portals connecting warehouse inventory, contract pricing tiers, bulk purchase orders, and Royal Mail / DPD courier dispatch.',
    deliverables: [
      'Centralised warehouse & depot stock ledgers',
      'Automated trade tier & credit validation',
      'Zero-touch courier manifests & tracking sync',
    ],
  },
  {
    id: 'ecommerce',
    index: '04',
    title: 'E-Commerce Solutions',
    shortLabel: 'E-Commerce Solutions',
    subtitle: 'Custom stores & commercial calculators',
    stack: ['React', 'Next.js', 'Stripe UK', 'Xero Sync'],
    summary:
      'Complete online retail and trade storefronts engineered with multi-depot inventory sync, tiered pricing engines, and automated UK VAT invoicing.',
    deliverables: [
      'Custom D2C & B2B trade storefronts',
      'Real-time multi-warehouse stock synchronisation',
      'Bulk CSV order intake & VAT billing tools',
    ],
  },
  {
    id: 'shopify',
    index: '05',
    title: 'Shopify Stores',
    shortLabel: 'Shopify Stores',
    subtitle: 'OS 2.0 Liquid themes & speed tuning',
    stack: ['Liquid 2.0', 'Hydrogen', 'Shopify Functions', 'GraphQL'],
    summary:
      'End-to-end Shopify store architecture, bespoke Online Store 2.0 Liquid themes, checkout extensions, and sub-second mobile conversion engineering.',
    deliverables: [
      'Custom Shopify OS 2.0 Liquid theme builds',
      'Shopify Functions & B2B wholesale pricing',
      'Sub-1.0s LCP speed & mobile UX tuning',
    ],
  },
  {
    id: 'amazon',
    index: '06',
    title: 'Amazon Software',
    shortLabel: 'Amazon Software',
    subtitle: 'SP-API repricing & FBA forecasting',
    stack: ['Amazon SP-API', 'Python', 'TypeScript', 'AWS Workers'],
    summary:
      'Custom Amazon seller and supplier automation software engineered around Selling Partner API (SP-API) for margin-guarded repricing and FBA planning.',
    deliverables: [
      'Dynamic Buy Box repricer with fee guardrails',
      'FBA restock forecasting & settlement audits',
      'Catalogue listing health & suppression alerts',
    ],
  },
];
