import { COMPANY } from './company';

export type LegalPageId =
  | 'privacy-policy'
  | 'terms-and-conditions'
  | 'disclaimer'
  | 'cookie-policy'
  | 'refund-policy';

export interface LegalSectionBlock {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  links?: { label: string; href: string }[];
}

export interface LegalDocument {
  id: LegalPageId;
  navLabel: string;
  title: string;
  effectiveDate: string;
  lastUpdated: string;
  summary: string;
  sections: LegalSectionBlock[];
}

export const LEGAL_DOCUMENTS: LegalDocument[] = [
  {
    id: 'privacy-policy',
    navLabel: 'Privacy Policy',
    title: 'Privacy Policy',
    effectiveDate: '27 November 2026',
    lastUpdated: '27 November 2026',
    summary: `This Privacy Policy explains how ${COMPANY.name} ("we", "our", "us") collects, uses, stores, and protects personal information when you visit ${COMPANY.websiteUrl} or engage our software engineering and digital services.`,
    sections: [
      {
        heading: '01. Data Controller & Scope',
        paragraphs: [
          `${COMPANY.name} operates the website ${COMPANY.websiteUrl} and provides bespoke software engineering, mobile application development, e-commerce architecture, Shopify ecosystems, B2B supplier portals, and Amazon automation tools.`,
          `We process personal data in strict accordance with the UK General Data Protection Regulation (UK GDPR), the Data Protection Act 2018, and the Privacy and Electronic Communications Regulations (PECR). For any privacy-related queries or data subject requests, contact our compliance desk at ${COMPANY.contactEmail}.`,
        ],
      },
      {
        heading: '02. Information We Collect',
        paragraphs: [
          'We collect only information that is reasonably necessary to operate this website, respond to commercial inquiries, and deliver contracted software services:',
        ],
        bullets: [
          `Voluntary Inquiry Data: Full name, company or trading name, business email address, selected service category, and project scope details submitted via our Consultation & Project Inquiry form or sent directly to ${COMPANY.contactEmail}.`,
          'Technical & Log Data: Standard web server logs generated automatically when you access our website, including IP address, browser type and version, operating system, referring URL, pages viewed, and access timestamps.',
          'Cookie & Technical Identifiers: Strictly necessary browser storage and technical tokens used for secure site delivery, interactive technical demos, and aggregate reliability diagnostics as outlined below.',
        ],
      },
      {
        heading: '03. No Third-Party Display Advertising',
        paragraphs: [
          `${COMPANY.websiteUrl} is an official corporate software and digital services website and does not serve third-party display advertisements or external ad-network banners.`,
          `We do not deploy advertising tracking networks, sell visitor browsing profiles, or permit third-party ad brokers to collect behavioural targeting data across ${COMPANY.domain}.`,
        ],
      },
      {
        heading: '04. Lawful Bases & How We Use Personal Information',
        paragraphs: [
          'Under Article 6 of the UK GDPR, we rely on the following lawful bases to process personal data:',
        ],
        bullets: [
          'Contractual Necessity & Pre-Contractual Steps: Reviewing technical briefs, preparing project proposals, delivering milestones, and managing client support.',
          'Legitimate Interests: Maintaining network security, preventing spam or automated abuse on inquiry forms, diagnosing infrastructure reliability, and improving service delivery.',
          'Consent: Saving optional interface preferences or diagnostic settings where you have provided affirmative consent.',
          'Legal Obligation: Fulfilling statutory accounting, tax, or regulatory compliance duties under applicable UK law.',
        ],
      },
      {
        heading: '05. Data Sharing, Retention & Security',
        paragraphs: [
          `${COMPANY.name} never sells, rents, or trades client contact details or inquiry briefs to third-party data brokers. Information may be processed by vetted infrastructure sub-processors (such as cloud hosting, encrypted email delivery, and security firewalls) bound by strict confidentiality and data processing agreements.`,
          `Project inquiry records are retained only as long as required to complete scoping discussions or for up to 24 months for commercial audit trails, unless an ongoing client agreement requires longer statutory retention. All traffic to and from ${COMPANY.domain} is encrypted in transit using TLS/HTTPS.`,
        ],
      },
      {
        heading: '06. Your Privacy Rights & Children’s Privacy',
        paragraphs: [
          'Under UK GDPR (and equivalent rights under CCPA/CPRA where applicable), you have the right to request access to your personal data, request correction of inaccurate records, request erasure ("right to be forgotten"), restrict or object to processing, request data portability, and withdraw consent at any time.',
          `Our website and B2B software engineering services are strictly intended for commercial and professional audiences and are not directed at individuals under the age of 16. We do not knowingly collect personal data from children. To exercise any right or lodge an inquiry, email ${COMPANY.contactEmail}. You also retain the right to lodge a complaint with the UK Information Commissioner’s Office (ICO).`,
        ],
      },
    ],
  },
  {
    id: 'terms-and-conditions',
    navLabel: 'Terms and Conditions',
    title: 'Terms and Conditions',
    effectiveDate: '27 November 2026',
    lastUpdated: '27 November 2026',
    summary: `These Terms and Conditions govern your access to and use of ${COMPANY.websiteUrl} and outline the general commercial framework for software engineering and digital services provided by ${COMPANY.name}.`,
    sections: [
      {
        heading: '01. Acceptance of Terms',
        paragraphs: [
          `By accessing or using ${COMPANY.websiteUrl}, you agree to be bound by these Terms and Conditions and our accompanying Privacy Policy, Cookie Policy, Disclaimer, and Refund / Service Policy. If you do not agree with any provision of these terms, please discontinue use of this website.`,
        ],
      },
      {
        heading: '02. Scope of Software & Digital Services',
        paragraphs: [
          `${COMPANY.name} provides custom software engineering, native and cross-platform iOS/Android mobile application development, full-stack web and e-commerce builds, custom plugins and API extensions, Shopify storefront themes and apps, B2B supplier portals, and Amazon SP-API automation tools.`,
          'Submission of an inquiry via this website initiates a scoping consultation only and does not establish a binding service contract. All commissioned engineering work is governed by a formal written Statement of Work (SOW) or Master Services Agreement (MSA) executed by both parties.',
        ],
      },
      {
        heading: '03. Intellectual Property Rights',
        paragraphs: [
          `All visual interfaces, source code, copy, architectural diagrams, brand marks, and interactive demonstrations published on ${COMPANY.websiteUrl} remain the intellectual property of ${COMPANY.name} unless explicitly stated otherwise.`,
          'For commissioned client projects, ownership of bespoke deliverables transfers to the client strictly in accordance with the executed SOW upon receipt of cleared milestone payments. Pre-existing internal utility libraries, generic frameworks, and open-source packages remain governed by their respective licences.',
        ],
      },
      {
        heading: '04. Acceptable Website Use',
        paragraphs: [
          `When browsing or interacting with ${COMPANY.domain}, you agree not to:`,
        ],
        bullets: [
          'Attempt unauthorised access to servers, form endpoints, or underlying source repositories.',
          'Deploy automated scrapers, bots, or denial-of-service traffic that degrades site availability for other users.',
          'Submit false, misleading, defamatory, or unlawful project inquiries through our contact form.',
          'Reproduce, frame, or redistribute website designs or interactive mockups for competing commercial solicitation without written consent.',
        ],
      },
      {
        heading: '05. Third-Party Platforms & Integrations',
        paragraphs: [
          'Our engineering work frequently integrates with third-party ecosystems including Shopify, Amazon Selling Partner API (SP-API), Apple App Store, Google Play Store, WooCommerce, and UK courier APIs. Use of those external platforms remains subject to the respective provider’s terms, developer policies, and fee schedules.',
          `${COMPANY.name} is not liable for service interruptions, API rate-limit modifications, or policy updates enacted unilaterally by third-party marketplace or cloud platform operators.`,
        ],
      },
      {
        heading: '06. Limitation of Liability & Governing Law',
        paragraphs: [
          `To the maximum extent permitted by applicable law, ${COMPANY.websiteUrl} and its interactive previews are provided on an "as is" and "as available" basis. ${COMPANY.name} shall not be liable for any indirect, incidental, consequential, or loss-of-profit damages arising from website access or reliance on general informational previews.`,
          `Nothing in these terms limits liability for death or personal injury caused by negligence, fraud, or any liability that cannot lawfully be excluded under the laws of England and Wales. These Terms and Conditions are governed by and construed in accordance with the laws of England and Wales, and any disputes shall be subject to the exclusive jurisdiction of the courts of England and Wales. Contact: ${COMPANY.contactEmail}.`,
        ],
      },
    ],
  },
  {
    id: 'disclaimer',
    navLabel: 'Disclaimer',
    title: 'Disclaimer',
    effectiveDate: '27 November 2026',
    lastUpdated: '27 November 2026',
    summary: `This Disclaimer clarifies the informational nature of interactive demonstrations, technical metrics, third-party trademarks, and commercial outcomes presented on ${COMPANY.websiteUrl}.`,
    sections: [
      {
        heading: '01. General Informational & Technical Preview Notice',
        paragraphs: [
          `All software previews, mobile UI mockups, inventory calculators, Lighthouse latency simulators, and B2B workflow panels displayed on ${COMPANY.websiteUrl} are interactive functional demonstrations designed to illustrate the engineering capabilities of ${COMPANY.name}.`,
          'They are provided for general commercial evaluation only and do not constitute formal legal, tax, VAT, accounting, or investment advice. Client-specific VAT rules, commercial margins, and regulatory workflows must always be verified by qualified professionals prior to production deployment.',
        ],
      },
      {
        heading: '02. Performance, Conversion & Marketplace Outcomes',
        paragraphs: [
          'Any illustrative figures shown within interactive demos (such as page load targets, repricing intervals, or Buy Box metrics) reflect representative engineering benchmarks rather than guaranteed financial returns.',
          'Actual e-commerce conversion rates, Amazon Buy Box ownership, and wholesale throughput depend on product catalogue competitiveness, stock availability, shipping SLAs, advertising spend, and marketplace rules beyond our direct control.',
        ],
      },
      {
        heading: '03. Independent Developer & Trademark Notice',
        paragraphs: [
          `${COMPANY.name} operates as an independent software engineering and digital services provider. References to Shopify, Amazon, Amazon SP-API, WooCommerce, WordPress, Apple iOS, Android, Royal Mail, or DPD are made strictly to describe technical compatibility and integration expertise.`,
          'All third-party product names, logos, and trademarks remain the property of their respective owners, and their mention does not imply official partnership, sponsorship, or endorsement.',
        ],
      },
      {
        heading: '04. External Links',
        paragraphs: [
          `This website may contain outbound links to external technical documentation or partner websites. ${COMPANY.name} does not control, audit, or guarantee the accuracy, availability, or privacy practices of external websites.`,
          `Visiting any external website linked from ${COMPANY.websiteUrl} is done at the visitor’s own discretion. If you encounter an inaccurate link or outdated reference, please report it to ${COMPANY.contactEmail} for prompt review.`,
        ],
      },
    ],
  },
  {
    id: 'cookie-policy',
    navLabel: 'Cookie Policy',
    title: 'Cookie Policy',
    effectiveDate: '27 November 2026',
    lastUpdated: '27 November 2026',
    summary: `This Cookie Policy explains how ${COMPANY.name} uses essential and functional browser technologies on ${COMPANY.websiteUrl} and how you can manage your privacy preferences.`,
    sections: [
      {
        heading: '01. What Are Cookies?',
        paragraphs: [
          'Cookies are small text files placed on your computer, tablet, or mobile browser when you visit a website. They enable essential technical functions (such as maintaining interface selections and preventing form abuse) and help measure aggregate site reliability.',
        ],
      },
      {
        heading: `02. Categories of Cookies Used on ${COMPANY.domain}`,
        paragraphs: [
          'Depending on your browser settings, only the following strictly limited categories of browser storage and technical cookies may operate on this website:',
        ],
        bullets: [
          'Strictly Necessary Cookies: Essential for secure HTTPS delivery, form submission integrity, and core navigation routing. These cannot be switched off without impairing essential site behaviour.',
          'Functional & Interface Storage: Used to maintain interactive UI preferences within technical product previews during your browsing session.',
          'Performance & Diagnostic Cookies: Help us identify broken navigation paths, page load latency, and aggregate device compatibility without profiling individual visitors.',
        ],
      },
      {
        heading: '03. Third-Party Advertising & Behavioural Tracking Notice',
        paragraphs: [
          `In line with UK PECR and UK GDPR transparency rules, ${COMPANY.websiteUrl} does not load third-party ad networks, behavioural advertising cookies, or cross-site ad-targeting beacons.`,
          'External asset requests are restricted to standard typography stylesheets required to render web fonts reliably across browsers.',
        ],
      },
      {
        heading: '04. Managing or Disabling Cookies',
        paragraphs: [
          `You can control, block, or delete cookies at any time through your web browser privacy settings (Chrome, Safari, Firefox, or Microsoft Edge). Disabling non-essential cookies will not block your access to informational content or our consultation form on ${COMPANY.domain}.`,
          `For further assistance regarding cookies or data protection, please contact ${COMPANY.contactEmail}.`,
        ],
      },
    ],
  },
  {
    id: 'refund-policy',
    navLabel: 'Refund / Service Policy',
    title: 'Refund & Service Delivery Policy',
    effectiveDate: '27 November 2026',
    lastUpdated: '27 November 2026',
    summary: `This Refund & Service Policy sets out clear, fair billing, milestone approval, cancellation, and post-launch warranty terms for custom software and digital services delivered by ${COMPANY.name}.`,
    sections: [
      {
        heading: '01. Service Engagement & Initial Consultation',
        paragraphs: [
          `${COMPANY.name} delivers bespoke software engineering, mobile applications, e-commerce platforms, custom plugins, Shopify themes, B2B supplier portals, and Amazon automation tools tailored to each client’s specification.`,
          `Initial consultation inquiries submitted through ${COMPANY.domain} are completely free of charge. Paid engineering work begins only after written client approval of a scoped Statement of Work (SOW) detailing deliverables, milestones, timeline, and fee schedule.`,
        ],
      },
      {
        heading: '02. Milestone Billing & Pre-Work Cancellations',
        paragraphs: [
          'All bespoke builds are structured into transparent, verifiable project milestones (typically Discovery & Architecture, Core Engineering Build, Staging QA / UAT, and Production Deployment):',
        ],
        bullets: [
          'Before Engineering Kickoff: If a client cancels in writing before discovery or development work has commenced on a paid deposit, 100% of unallocated funds (less any verifiable third-party licence or gateway processing costs already incurred on the client’s behalf) will be refunded within 10 business days.',
          'During an Active Milestone: If a client requests cancellation mid-milestone, billing is calculated strictly against verified engineering work completed up to the notice date, and any unused remainder of that milestone deposit is refunded.',
        ],
      },
      {
        heading: '03. Completed Milestones & Custom Software Deliverables',
        paragraphs: [
          'Because bespoke source code, custom UI/UX builds, Shopify Liquid themes, and private API integrations are non-returnable intellectual deliverables built to custom specification, payments for milestones that have been delivered, demonstrated in staging, and formally signed off by the client are non-refundable.',
          'If a delivered milestone fails to meet the functional criteria documented in the SOW, the client has a 14-calendar-day User Acceptance Testing (UAT) review window to log deficiencies, which our team will remediate at zero additional cost prior to milestone closure.',
        ],
      },
      {
        heading: '04. 30-Day Post-Launch Warranty & Retainers',
        paragraphs: [
          'Every production software launch, mobile app release, Shopify theme build, or custom plugin delivered by H Mart Traders Limited includes a 30-day post-deployment defect warranty covering bug fixes against agreed specifications at no extra charge.',
          `Ongoing monthly maintenance, hosting monitoring, or Amazon SP-API support retainers may be cancelled at any time by providing 30 days’ written notice to ${COMPANY.contactEmail} ahead of the next billing cycle.`,
        ],
      },
      {
        heading: '05. Billing Queries & Dispute Resolution',
        paragraphs: [
          `If you have any concern regarding a service invoice, deliverable quality, or refund calculation, please email ${COMPANY.contactEmail} with your project reference number. Our engineering and billing desk reviews all formal requests within 5 business days to ensure fair and prompt resolution.`,
        ],
      },
    ],
  },
];
