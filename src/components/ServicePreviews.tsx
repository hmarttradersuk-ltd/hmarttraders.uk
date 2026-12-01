import React, { useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Boxes,
  Calculator,
  Check,
  ClipboardCheck,
  Code2,
  FileText,
  Layers,
  MapPin,
  Monitor,
  Package,
  Plug,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Sliders,
  Smartphone,
  Truck,
  UserCheck,
  Webhook,
} from 'lucide-react';
import { SectionScrollZoom, SkewUpReveal } from './ScrollMotion';

interface ServicePreviewsProps {
  onNavigateSection: (sectionId: string) => void;
}

/* --- 01. Mobile Applications Data --- */
type PhoneScreen = 'b2b-ordering' | 'delivery-tracking' | 'user-dashboard';
const PHONE_SCREENS: {
  id: PhoneScreen;
  label: string;
  platform: string;
  headline: string;
  description: string;
  deliverables: string[];
  headerTitle: string;
  headerSub: string;
}[] = [
  {
    id: 'b2b-ordering',
    label: 'B2B Ordering App',
    platform: 'iOS & Android Native',
    headline: 'Frictionless wholesale & retail ordering in the palm of your buyer',
    description:
      'End-to-end iOS and Android ordering apps engineered with barcode catalog scanning, contract tier pricing, saved carts, and 1-tap Apple Pay / Google Pay checkout.',
    deliverables: [
      'Custom UI/UX prototyping & native mobile build',
      'Live GraphQL / REST inventory & pricing API sync',
      'Biometric authentication & saved corporate cards',
      'Full Apple App Store & Google Play deployment',
    ],
    headerTitle: 'Trade Order Catalog',
    headerSub: 'Tier-1 Wholesale Pricing',
  },
  {
    id: 'delivery-tracking',
    label: 'Delivery Tracking',
    platform: 'iOS, Android & Depot Handhelds',
    headline: 'Live courier telemetry, barcode POD, and route confirmation',
    description:
      'Purpose-built logistics and fulfilment mobile apps featuring offline SQLite queues, camera barcode verification, photo proof-of-delivery, and live ETA tracking.',
    deliverables: [
      '1D/2D camera & Zebra hardware barcode scanning',
      'Offline-first queue with automatic depot sync',
      'Digital signature & photo proof-of-delivery',
      'Push alerts for dispatch & arrival windows',
    ],
    headerTitle: 'Dispatch #UK-4092',
    headerSub: 'Out for Delivery · 6 Stops Left',
  },
  {
    id: 'user-dashboard',
    label: 'User Dashboard',
    platform: 'Cross-Platform Mobile Suite',
    headline: 'Executive & merchant mobile control centres with real-time alerts',
    description:
      'Give founders, store managers, and account buyers mobile access to daily order volume, low-stock warnings, invoice history, and instant approval workflows.',
    deliverables: [
      'Real-time push alerts for stock & order thresholds',
      'Interactive sales, margin & fulfilment summaries',
      'One-tap invoice PDF view & account statement export',
      'Role-based access control & encrypted sessions',
    ],
    headerTitle: 'Supplier Overview',
    headerSub: 'Today · Synced 12s ago',
  },
];

/* --- 02. Plugins and Extensions Data --- */
const OPTIMIZATION_TOGGLES = [
  { id: 'cache', label: 'Edge Fragment Caching', impactMs: 380, detail: 'Redis + CDN HTML edge caching' },
  { id: 'webp', label: 'Automated WebP / AVIF Media', impactMs: 290, detail: 'Lossless media transcoding on upload' },
  { id: 'defer', label: 'Async Third-Party Script Isolation', impactMs: 240, detail: 'Zero render-blocking checkout JS' },
  { id: 'query', label: 'WooCommerce / SQL Indexer', impactMs: 310, detail: 'Sub-10ms catalog attribute filtering' },
];

/* --- 03. Suppliers B2B Workflow Data --- */
type WorkflowStep = 1 | 2 | 3;
const WORKFLOW_STAGES: {
  step: WorkflowStep;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  summary: string;
  payloadTitle: string;
  metrics: { label: string; value: string }[];
  logLines: string[];
}[] = [
  {
    step: 1,
    label: '01. Manage Stock',
    icon: Boxes,
    title: 'Centralised UK & local warehouse inventory control',
    summary:
      'Suppliers maintain a single live stock ledger across depots, automatically locking reserved units and syncing low-stock thresholds across every connected storefront.',
    payloadTitle: 'Warehouse Ledger · Live Stock',
    metrics: [
      { label: 'SKU-4012 On-Hand', value: '1,420 units' },
      { label: 'Reserved in Carts', value: '85 units' },
      { label: 'Available to Sell', value: '1,335 units' },
    ],
    logLines: [
      'Supplier CSV / API feed ingested (18,400 SKUs)',
      'Depot allocation locked across UK & local hubs',
      'Real-time stock levels pushed to Shopify & Amazon',
    ],
  },
  {
    step: 2,
    label: '02. Receive Bulk Order',
    icon: ClipboardCheck,
    title: 'Automated B2B purchase order intake & tier validation',
    summary:
      'Trade buyers place bulk multi-SKU orders online or via CSV upload. The portal instantly applies contract tier pricing, checks credit limits, and generates a VAT breakdown.',
    payloadTitle: 'Purchase Order #PO-8842',
    metrics: [
      { label: 'Order Volume', value: '240 units' },
      { label: 'Tier Discount', value: '8% Wholesale' },
      { label: 'Net Order Value', value: '£3,480.00' },
    ],
    logLines: [
      'Trade account tier pricing verified automatically',
      '240 units allocated from Depot A without oversell',
      'UK VAT invoice drafted & queued for dispatch',
    ],
  },
  {
    step: 3,
    label: '03. Automate Dispatch & Tracking',
    icon: Truck,
    title: 'Zero-touch courier labels, manifest & live buyer tracking',
    summary:
      'Once picked, the portal generates Royal Mail / DPD / local courier labels, emails the VAT invoice, and pushes live tracking links back to the buyer portal.',
    payloadTitle: 'Dispatch Manifest · Tracked',
    metrics: [
      { label: 'Courier Service', value: 'Next-Day DPD' },
      { label: 'Tracking Ref', value: 'GB-9048-2219' },
      { label: 'Buyer Portal Sync', value: 'Dispatched' },
    ],
    logLines: [
      'Shipping label & packing slip printed via API',
      'Tracking number pushed to buyer & marketplace',
      'Settlement ledger updated for accounting export',
    ],
  },
];

/* --- 04. E-Commerce Tools Data --- */
type SupplierToolTab = 'pricing-calc' | 'inventory' | 'bulk-orders' | 'invoicing';
const INVENTORY_ROWS = [
  { sku: 'UK-BRK-104', channel: 'Shopify + Web', stock: 1420, reserved: 85, status: 'Synced' },
  { sku: 'UK-PKG-218', channel: 'B2B + Amazon', stock: 640, reserved: 120, status: 'Synced' },
  { sku: 'LC-ELC-509', channel: 'All Channels', stock: 94, reserved: 40, status: 'Reorder Soon' },
];
const BULK_BATCHES = [
  { batch: 'PO-2026-881', buyer: 'Northern Trade Co.', lines: 48, total: '£6,420.00', state: 'Validated' },
  { batch: 'PO-2026-882', buyer: 'Midlands Retail Hub', lines: 112, total: '£14,890.00', state: 'Allocated' },
  { batch: 'PO-2026-883', buyer: 'Metro Supply Group', lines: 29, total: '£3,140.00', state: 'Dispatched' },
];

/* --- 05. Shopify Themes Data --- */
type ThemeId = 'industrial' | 'nordic' | 'trade';
const SHOPIFY_THEMES: {
  id: ThemeId;
  name: string;
  niche: string;
  heroTitle: string;
  heroSub: string;
  products: { name: string; price: string }[];
  lcp: string;
}[] = [
  {
    id: 'industrial',
    name: 'Apex Hardware UK',
    niche: 'Industrial & Trade Supply',
    heroTitle: 'Precision Trade Equipment',
    heroSub: 'Next-day UK warehouse dispatch · Tiered bulk pricing',
    products: [
      { name: 'Steel Pallet Racking Kit', price: '£249.00' },
      { name: 'Thermal Label Printer Pro', price: '£135.00' },
      { name: 'Heavy-Duty Packing Bench', price: '£310.00' },
    ],
    lcp: '0.78s',
  },
  {
    id: 'nordic',
    name: 'Nordic Home Co.',
    niche: 'D2C Lifestyle & Interiors',
    heroTitle: 'Minimalist Living Collection',
    heroSub: 'Custom OS 2.0 lookbook sections · Apple Pay Express',
    products: [
      { name: 'Brushed Steel Desk Lamp', price: '£88.00' },
      { name: 'Acoustic Felt Wall Panel', price: '£64.00' },
      { name: 'Modular Oak Shelving', price: '£215.00' },
    ],
    lcp: '0.84s',
  },
  {
    id: 'trade',
    name: 'Vanguard Wholesale',
    niche: 'B2B Multi-Case Ordering',
    heroTitle: 'Case-Lot Supplier Catalog',
    heroSub: 'Logged-in account pricing · Quick CSV order upload',
    products: [
      { name: 'Corrugated Mailer (250x)', price: '£72.00' },
      { name: 'Tamper-Evident Tape (36x)', price: '£44.00' },
      { name: 'Warehouse Tote Crate (10x)', price: '£118.00' },
    ],
    lcp: '0.75s',
  },
];

/* --- 06. Amazon Software Data --- */
type AmazonTab = 'repricing' | 'research' | 'fba' | 'listings';
const AMAZON_MODULES: {
  id: AmazonTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  headline: string;
  description: string;
  bullets: string[];
  tableTitle: string;
  rows: { col1: string; col2: string; col3: string; col4: string }[];
  headers: [string, string, string, string];
}[] = [
  {
    id: 'repricing',
    label: 'Automated Repricing',
    icon: RefreshCw,
    headline: 'Margin-guarded dynamic Buy Box repricing',
    description:
      'Calculate exact Amazon referral fees, FBA pick/pack charges, and landed supplier costs before adjusting any offer—protecting profit margins while winning the Buy Box.',
    bullets: [
      '15-minute SP-API offer polling & instant repricing triggers',
      'Hard minimum-margin floor locked per supplier SKU',
      'Automatic price recovery when competing sellers stock out',
    ],
    tableTitle: 'SP-API Repricer Console',
    headers: ['ASIN / SKU', 'Landed Cost', 'Live Offer', 'Net Margin'],
    rows: [
      { col1: 'B08X-4012', col2: '£14.20', col3: '£29.95', col4: '26.4%' },
      { col1: 'B09K-4089', col2: '£8.40', col3: '£19.49', col4: '23.8%' },
      { col1: 'B07M-5120', col2: '£18.60', col3: '£38.00', col4: '28.1%' },
    ],
  },
  {
    id: 'research',
    label: 'Product Research',
    icon: BarChart3,
    headline: 'Wholesale catalog & ASIN profitability intelligence',
    description:
      'Upload supplier price lists to automatically match EAN/UPC codes against Amazon UK and EU catalogs—surfacing sales velocity, BSR stability, and fee-adjusted net profit.',
    bullets: [
      'Bulk EAN/UPC-to-ASIN matching for 20,000+ supplier lines',
      'Estimated monthly unit velocity & Buy Box competition score',
      'Hazmat, gated-brand, and IP-claim risk flagging',
    ],
    tableTitle: 'Wholesale Catalog Analyser',
    headers: ['Supplier EAN', 'Est. Sales/Mo', 'Buy Box Avg', 'ROI Score'],
    rows: [
      { col1: '50604-1129', col2: '420 units', col3: '£32.50', col4: '34.2%' },
      { col1: '50604-3841', col2: '285 units', col3: '£24.99', col4: '29.0%' },
      { col1: '50604-7710', col2: '610 units', col3: '£18.75', col4: '25.5%' },
    ],
  },
  {
    id: 'fba',
    label: 'FBA Forecasting',
    icon: Package,
    headline: 'Lead-time aware FBA restock & storage optimisation',
    description:
      'Prevent costly FBA stockouts and aged-inventory surcharges by aligning supplier manufacturing lead times with 30/60/90-day Amazon sales velocity.',
    bullets: [
      'Automated FBA inbound shipment plan & box label prep',
      'Stockout-adjusted velocity forecasting by SKU',
      'Long-term FBA storage fee alerts before 180-day thresholds',
    ],
    tableTitle: 'FBA Restock Planner',
    headers: ['FBA SKU', 'Stock Left', 'Cover Days', 'Suggested Qty'],
    rows: [
      { col1: 'FBA-UK-104', col2: '185 units', col3: '11 days', col4: '+450 units' },
      { col1: 'FBA-UK-218', col2: '620 units', col3: '34 days', col4: 'Healthy' },
      { col1: 'FBA-UK-390', col2: '90 units', col3: '7 days', col4: '+600 units' },
    ],
  },
  {
    id: 'listings',
    label: 'Multi-Channel Listings',
    icon: Layers,
    headline: 'Unified FBA, FBM, and Shopify catalog synchronisation',
    description:
      'Keep titles, variations, bullet points, and FBM warehouse quantities synchronised across Amazon UK/EU and your Shopify or custom web stores from one database.',
    bullets: [
      'SP-API JSON_LISTINGS_FEED validation & suppression alerts',
      'Real-time FBM quantity deduction across Amazon & Shopify',
      'Centralised SKU mapping for bundles and multi-packs',
    ],
    tableTitle: 'Multi-Channel Listing Bridge',
    headers: ['Master SKU', 'Channels', 'FBM Qty', 'Feed Health'],
    rows: [
      { col1: 'MAS-801', col2: 'Amazon + Shopify', col3: '840', col4: 'Valid' },
      { col1: 'MAS-802', col2: 'Amazon UK / DE', col3: '315', col4: 'Valid' },
      { col1: 'MAS-803', col2: 'All Channels', col3: '520', col4: 'Synced' },
    ],
  },
];

export function ServicePreviews({ onNavigateSection }: ServicePreviewsProps) {
  // 01. Mobile Apps state
  const [phoneScreen, setPhoneScreen] = useState<PhoneScreen>('b2b-ordering');
  const [cartQty, setCartQty] = useState<number>(24);

  // 02. Plugins state
  const [pluginToggles, setPluginToggles] = useState<Record<string, boolean>>({
    cache: true,
    webp: true,
    defer: true,
    query: false,
  });

  // 03. Supplier B2B state
  const [workflowStep, setWorkflowStep] = useState<WorkflowStep>(1);

  // 04. E-Commerce Tools state
  const [ecomTab, setEcomTab] = useState<SupplierToolTab>('pricing-calc');
  const [unitCost, setUnitCost] = useState<number>(14);
  const [marginPct, setMarginPct] = useState<number>(28);
  const [orderQty, setOrderQty] = useState<number>(100);

  // 05. Shopify state
  const [shopifyViewport, setShopifyViewport] = useState<'desktop' | 'mobile'>('desktop');
  const [shopifyThemeId, setShopifyThemeId] = useState<ThemeId>('industrial');

  // 06. Amazon state
  const [amazonTab, setAmazonTab] = useState<AmazonTab>('repricing');

  const currentPhone = PHONE_SCREENS.find((s) => s.id === phoneScreen) ?? PHONE_SCREENS[0];
  const savedMs = OPTIMIZATION_TOGGLES.reduce(
    (sum, item) => (pluginToggles[item.id] ? sum + item.impactMs : sum),
    0
  );
  const loadTimeSeconds = Math.max(0.65, 1.95 - savedMs / 1000).toFixed(2);
  const lighthouseScore = Math.min(99, 71 + Math.round((savedMs / 1220) * 28));

  const currentWorkflow = WORKFLOW_STAGES.find((s) => s.step === workflowStep) ?? WORKFLOW_STAGES[0];

  const tierDiscount = orderQty >= 250 ? 0.08 : orderQty >= 100 ? 0.04 : 0;
  const netSellUnit = (unitCost / (1 - marginPct / 100)) * (1 - tierDiscount);
  const vatUnit = netSellUnit * 0.2;
  const totalNet = netSellUnit * orderQty;
  const totalGross = (netSellUnit + vatUnit) * orderQty;

  const currentTheme = SHOPIFY_THEMES.find((t) => t.id === shopifyThemeId) ?? SHOPIFY_THEMES[0];
  const currentAmazon = AMAZON_MODULES.find((m) => m.id === amazonTab) ?? AMAZON_MODULES[0];

  const goContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigateSection('contact');
  };

  return (
    <>
      {/* =====================================================================
          SEPARATE PREVIEW 01: Mobile Applications (#preview-mobile) — WHITE
         ===================================================================== */}
      <section
        id="preview-mobile"
        className="py-20 lg:py-24 border-t border-neutral-200 bg-white text-[#141518] overflow-x-clip"
      >
        <SectionScrollZoom>
        <div className="max-w-[1440px] 2xl:max-w-[1720px] mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#E84A1A]">
              Product Demonstration 01 · Mobile Ordering &amp; Dispatch Preview
            </p>
            <SkewUpReveal>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#141518] mt-2"
                style={{ textWrap: 'balance' }}
              >
                Custom iOS &amp; Android engineering for ordering and fleet dispatch
              </h2>
            </SkewUpReveal>
            <p className="text-sm sm:text-[15px] text-neutral-600 leading-relaxed mt-3">
              Interactive preview demonstrating a wholesale mobile client with live SKU cart
              quantities, depot dispatch stages, and account health visibility.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 rounded-xl border border-neutral-200 bg-[#FAFAFB] p-7 lg:p-9 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-neutral-200">
                  <span className="text-xs font-semibold text-[#E84A1A]">
                    Interactive Screen Switcher
                  </span>
                  <div className="inline-flex flex-wrap gap-1">
                    {PHONE_SCREENS.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setPhoneScreen(s.id)}
                        className={`px-2.5 py-1 text-[11px] font-semibold rounded transition-colors ${
                          phoneScreen === s.id
                            ? 'bg-[#141518] text-white'
                            : 'bg-white text-neutral-600 border border-neutral-200 hover:text-[#141518]'
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>

                <h3
                  className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#141518] mt-5"
                  style={{ textWrap: 'balance' }}
                >
                  {currentPhone.headline}
                </h3>

                <p className="text-[15px] text-neutral-600 leading-relaxed mt-3">
                  {currentPhone.description}
                </p>

                <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-6 border-t border-neutral-200 text-sm text-neutral-700">
                  {currentPhone.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#E84A1A] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 text-xs text-neutral-500">
                  <Smartphone className="w-3.5 h-3.5 text-[#141518]" aria-hidden="true" />
                  <span>{currentPhone.platform} · App Store &amp; Google Play</span>
                </span>
                <a
                  href="#contact"
                  onClick={goContact}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#E84A1A] hover:bg-[#D03E12] rounded-full transition-colors whitespace-nowrap"
                >
                  <span>Scope a Mobile App</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex items-center justify-center rounded-xl bg-[#141518] border border-neutral-800 p-6 sm:p-8">
              <div className="w-full max-w-[310px] rounded-[28px] bg-[#1B1D22] border-4 border-neutral-700 p-4 text-white">
                <div className="w-16 h-1.5 rounded-full bg-neutral-700 mx-auto mb-4" />
                <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
                  <div>
                    <p className="font-display text-sm font-bold text-white">
                      {currentPhone.headerTitle}
                    </p>
                    <p className="font-mono text-[11px] text-[#E84A1A] mt-0.5">
                      {currentPhone.headerSub}
                    </p>
                  </div>
                  {phoneScreen === 'b2b-ordering' && (
                    <ShoppingCart className="w-4 h-4 text-[#E84A1A]" aria-hidden="true" />
                  )}
                  {phoneScreen === 'delivery-tracking' && (
                    <MapPin className="w-4 h-4 text-[#E84A1A]" aria-hidden="true" />
                  )}
                  {phoneScreen === 'user-dashboard' && (
                    <UserCheck className="w-4 h-4 text-[#E84A1A]" aria-hidden="true" />
                  )}
                </div>

                {phoneScreen === 'b2b-ordering' && (
                  <div className="mt-4 space-y-3">
                    <div className="p-3 rounded-lg bg-[#141518] border border-neutral-800">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-white">SKU-4012 · Bulk Pack</span>
                        <span className="font-mono text-[#E84A1A] tabular-nums">£18.50/ea</span>
                      </div>
                      <p className="text-[11px] text-neutral-400 mt-1">In Stock · Next-Day Dispatch</p>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center gap-2 bg-neutral-900 border border-neutral-700 rounded px-2 py-1">
                          <button
                            type="button"
                            onClick={() => setCartQty((q) => Math.max(6, q - 6))}
                            className="text-xs font-mono text-neutral-300 hover:text-white px-1"
                            aria-label="Decrease order quantity"
                          >
                            -
                          </button>
                          <span className="font-mono text-xs tabular-nums text-white">{cartQty}</span>
                          <button
                            type="button"
                            onClick={() => setCartQty((q) => q + 6)}
                            className="text-xs font-mono text-neutral-300 hover:text-white px-1"
                            aria-label="Increase order quantity"
                          >
                            +
                          </button>
                        </div>
                        <span className="font-mono text-xs font-bold tabular-nums text-white">
                          £{(cartQty * 18.5).toFixed(2)}
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPhoneScreen('delivery-tracking')}
                      className="w-full py-2.5 rounded-lg bg-[#E84A1A] hover:bg-[#D03E12] text-xs font-semibold text-white transition-colors"
                    >
                      Place Order &amp; Track Dispatch
                    </button>
                  </div>
                )}

                {phoneScreen === 'delivery-tracking' && (
                  <div className="mt-4 space-y-3">
                    <div className="p-3 rounded-lg bg-[#141518] border border-neutral-800 space-y-2.5 text-xs">
                      <div className="flex justify-between">
                        <span className="text-neutral-300">01. Depot Picked</span>
                        <span className="font-mono text-[#E84A1A]">08:15</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-neutral-300">02. Loaded on Van</span>
                        <span className="font-mono text-[#E84A1A]">09:05</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-semibold text-white">03. En Route (12 min)</span>
                        <span className="font-mono text-white">Live GPS</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPhoneScreen('user-dashboard')}
                      className="w-full py-2.5 rounded-lg bg-[#E84A1A] hover:bg-[#D03E12] text-xs font-semibold text-white transition-colors"
                    >
                      Open Account Dashboard
                    </button>
                  </div>
                )}

                {phoneScreen === 'user-dashboard' && (
                  <div className="mt-4 space-y-3">
                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="p-3 rounded-lg bg-[#141518] border border-neutral-800">
                        <p className="text-[10px] text-neutral-400">Open Orders</p>
                        <p className="font-mono text-lg font-bold tabular-nums text-white mt-0.5">
                          18
                        </p>
                      </div>
                      <div className="p-3 rounded-lg bg-[#141518] border border-neutral-800">
                        <p className="text-[10px] text-neutral-400">Stock Health</p>
                        <p className="font-mono text-lg font-bold tabular-nums text-[#E84A1A] mt-0.5">
                          98.4%
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPhoneScreen('b2b-ordering')}
                      className="w-full py-2.5 rounded-lg bg-[#E84A1A] hover:bg-[#D03E12] text-xs font-semibold text-white transition-colors"
                    >
                      New Wholesale Order
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        </SectionScrollZoom>
      </section>

      {/* =====================================================================
          SEPARATE PREVIEW 02: Plugins and Extensions (#preview-plugins) — BLACK
         ===================================================================== */}
      <section
        id="preview-plugins"
        className="py-20 lg:py-24 border-t border-neutral-800 bg-[#141518] text-white overflow-x-clip"
      >
        <SectionScrollZoom>
        <div className="max-w-[1440px] 2xl:max-w-[1720px] mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#E84A1A]">
              Product Demonstration 02 · Plugins &amp; Extension Performance Preview
            </p>
            <SkewUpReveal>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mt-2"
                style={{ textWrap: 'balance' }}
              >
                Custom WooCommerce, WordPress &amp; private API plugin modules
              </h2>
            </SkewUpReveal>
            <p className="text-sm sm:text-[15px] text-neutral-400 leading-relaxed mt-3">
              Interactive preview demonstrating modular storefront plugin controls, signed warehouse
              webhook dispatch, and measurable runtime speed improvements.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6 rounded-xl border border-neutral-800 bg-[#1B1D22] text-white p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-neutral-800">
                  <span className="inline-flex items-center gap-2 font-display text-sm font-bold text-white">
                    <Sliders className="w-4 h-4 text-[#E84A1A]" aria-hidden="true" />
                    <span>Plugin Control Panel &amp; Speed Toggles</span>
                  </span>
                  <span className="font-mono text-xs tabular-nums text-[#E84A1A]">
                    {loadTimeSeconds}s Load · {lighthouseScore}/100
                  </span>
                </div>

                <div className="mt-5 space-y-3">
                  {OPTIMIZATION_TOGGLES.map((item) => {
                    const isOn = !!pluginToggles[item.id];
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() =>
                          setPluginToggles((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                        }
                        aria-pressed={isOn}
                        className={`w-full text-left p-4 rounded-lg border transition-colors flex items-center justify-between gap-4 ${
                          isOn
                            ? 'bg-[#22252D] border-[#E84A1A]'
                            : 'bg-[#141518] border-neutral-800 hover:border-neutral-700'
                        }`}
                      >
                        <div>
                          <p className="text-sm font-semibold text-white">{item.label}</p>
                          <p className="text-xs text-neutral-400 mt-0.5">{item.detail}</p>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          <span className="font-mono text-xs tabular-nums text-[#E84A1A]">
                            -{item.impactMs}ms
                          </span>
                          <span
                            className={`w-10 h-5 rounded-full p-0.5 transition-colors flex items-center ${
                              isOn ? 'bg-[#E84A1A] justify-end' : 'bg-neutral-700 justify-start'
                            }`}
                          >
                            <span className="w-4 h-4 rounded-full bg-white block" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-neutral-800 flex items-center justify-between text-xs text-neutral-400">
                <span>Toggle modules to preview Core Web Vitals gain</span>
                <span className="font-mono text-white">Zero Bloat</span>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-xl border border-neutral-800 bg-[#1B1D22] p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-neutral-800">
                  <span className="inline-flex items-center gap-2 font-display text-sm font-bold text-white">
                    <Webhook className="w-4 h-4 text-[#E84A1A]" aria-hidden="true" />
                    <span>WooCommerce, WordPress &amp; API Extensions</span>
                  </span>
                  <span className="font-mono text-xs text-neutral-400">REST · Webhooks</span>
                </div>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-4 rounded-lg bg-[#141518] border border-neutral-800">
                    <Plug className="w-4 h-4 text-[#E84A1A] mb-2" aria-hidden="true" />
                    <p className="font-semibold text-white">Custom Checkout Rules</p>
                    <p className="text-neutral-400 mt-1 leading-relaxed">
                      Postcode courier pricing, B2B tax exemptions, and wholesale bundle logic.
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-[#141518] border border-neutral-800">
                    <Code2 className="w-4 h-4 text-[#E84A1A] mb-2" aria-hidden="true" />
                    <p className="font-semibold text-white">ERP &amp; Courier Sync</p>
                    <p className="text-neutral-400 mt-1 leading-relaxed">
                      Automated order push to Royal Mail, DPD, Xero, and supplier warehouses.
                    </p>
                  </div>
                </div>

                <pre className="mt-5 text-xs font-mono leading-relaxed text-neutral-200 overflow-x-auto p-4 rounded-lg bg-[#101115] border border-neutral-800">
{`addAction('woocommerce_order_status_processing', async (orderId) => {
  const payload = await buildSupplierManifest(orderId);
  await postSignedWebhook('/api/warehouse/dispatch', payload);
});`}
                </pre>
              </div>

              <div className="mt-6 pt-5 border-t border-neutral-800">
                <a
                  href="#contact"
                  onClick={goContact}
                  className="inline-flex w-full items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#E84A1A] hover:bg-[#D03E12] rounded-full transition-colors whitespace-nowrap"
                >
                  <span>Commission a Custom Plugin</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
        </SectionScrollZoom>
      </section>

      {/* =====================================================================
          SEPARATE PREVIEW 03: Suppliers B2B Systems (#preview-supplier) — WHITE
         ===================================================================== */}
      <section
        id="preview-supplier"
        className="py-20 lg:py-24 border-t border-neutral-200 bg-white text-[#141518] overflow-x-clip"
      >
        <SectionScrollZoom>
        <div className="max-w-[1440px] 2xl:max-w-[1720px] mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#E84A1A]">
              Product Demonstration 03 · B2B Supplier Workflow Preview
            </p>
            <SkewUpReveal>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#141518] mt-2"
                style={{ textWrap: 'balance' }}
              >
                End-to-end supplier stock, wholesale order &amp; courier dispatch portal
              </h2>
            </SkewUpReveal>
            <p className="text-sm sm:text-[15px] text-neutral-600 leading-relaxed mt-3">
              Interactive workflow demonstration tracing supplier stock verification, trade purchase
              ordering, and automated UK courier manifest generation.
            </p>
          </div>

          <div className="mt-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {WORKFLOW_STAGES.map((stage) => {
                const Icon = stage.icon;
                const isSelected = stage.step === workflowStep;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => setWorkflowStep(stage.step)}
                    aria-pressed={isSelected}
                    className={`text-left p-6 rounded-xl border transition-colors duration-150 ${
                      isSelected
                        ? 'bg-[#141518] text-white border-[#141518]'
                        : 'bg-[#FAFAFB] text-[#141518] border-neutral-200 hover:border-[#E84A1A]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <Icon className="w-5 h-5 text-[#E84A1A]" aria-hidden="true" />
                      <span
                        className={`font-mono text-xs ${
                          isSelected ? 'text-[#E84A1A]' : 'text-neutral-400'
                        }`}
                      >
                        Step 0{stage.step}
                      </span>
                    </div>
                    <p className="font-display text-base font-bold mt-4">{stage.label}</p>
                    <p
                      className={`text-xs mt-1.5 leading-relaxed ${
                        isSelected ? 'text-neutral-300' : 'text-neutral-600'
                      }`}
                    >
                      {stage.title}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="rounded-xl bg-[#FAFAFB] border border-neutral-200 p-7 lg:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <p className="font-mono text-xs text-[#E84A1A] font-semibold">
                  {currentWorkflow.payloadTitle}
                </p>
                <h3 className="font-display text-2xl font-bold text-[#141518]">
                  {currentWorkflow.title}
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">{currentWorkflow.summary}</p>
                <ul className="pt-4 border-t border-neutral-200 space-y-2 text-xs text-neutral-700 font-mono">
                  {currentWorkflow.logLines.map((line) => (
                    <li key={line}>→ {line}</li>
                  ))}
                </ul>
                <div className="pt-3 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setWorkflowStep((s) => (s < 3 ? ((s + 1) as WorkflowStep) : 1))
                    }
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#E84A1A] hover:bg-[#D03E12] rounded-full transition-colors"
                  >
                    <span>{workflowStep < 3 ? 'Simulate Next Stage' : 'Restart Demo'}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <a
                    href="#contact"
                    onClick={goContact}
                    className="inline-flex items-center px-5 py-2.5 text-xs font-semibold text-[#141518] bg-white border border-neutral-300 hover:border-[#141518] rounded-full transition-colors"
                  >
                    Request B2B System
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {currentWorkflow.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="p-5 rounded-xl bg-[#141518] text-white border border-neutral-800"
                  >
                    <p className="text-[11px] text-neutral-400">{m.label}</p>
                    <p className="font-mono text-base font-bold tabular-nums text-[#E84A1A] mt-2">
                      {m.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        </SectionScrollZoom>
      </section>

      {/* =====================================================================
          SEPARATE PREVIEW 04: E-Commerce Solutions (#preview-ecommerce) — BLACK
         ===================================================================== */}
      <section
        id="preview-ecommerce"
        className="py-20 lg:py-24 border-t border-neutral-800 bg-[#141518] text-white overflow-x-clip"
      >
        <SectionScrollZoom>
        <div className="max-w-[1440px] 2xl:max-w-[1720px] mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#E84A1A]">
              Product Demonstration 04 · E-Commerce Workbench Preview
            </p>
            <SkewUpReveal>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mt-2"
                style={{ textWrap: 'balance' }}
              >
                Commercial pricing engines, multi-warehouse stock &amp; VAT billing tools
              </h2>
            </SkewUpReveal>
            <p className="text-sm sm:text-[15px] text-neutral-400 leading-relaxed mt-3">
              Interactive commerce console demonstrating dynamic margin and UK VAT pricing
              calculations, stock synchronisation, bulk order batches, and statement billing.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 bg-[#1B1D22] rounded-xl border border-neutral-800 p-7 lg:p-8 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-neutral-800">
                  <span className="text-xs font-semibold text-[#E84A1A]">
                    Supplier Commerce Workbench
                  </span>
                  <div className="inline-flex flex-wrap gap-1">
                    {(
                      [
                        { id: 'pricing-calc', label: 'Pricing Calculator', icon: Calculator },
                        { id: 'inventory', label: 'Inventory Sync', icon: RefreshCw },
                        { id: 'bulk-orders', label: 'Bulk Orders', icon: Layers },
                        { id: 'invoicing', label: 'Invoicing', icon: FileText },
                      ] as const
                    ).map((t) => {
                      const Icon = t.icon;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setEcomTab(t.id)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold rounded transition-colors ${
                            ecomTab === t.id
                              ? 'bg-[#E84A1A] text-white'
                              : 'bg-[#141518] text-neutral-300 border border-neutral-700 hover:text-white'
                          }`}
                        >
                          <Icon className="w-3 h-3" aria-hidden="true" />
                          <span>{t.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {ecomTab === 'pricing-calc' && (
                  <div className="mt-6">
                    <h3 className="font-display text-xl font-bold text-white">
                      Interactive Dynamic Pricing &amp; Margin Calculator
                    </h3>
                    <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label
                          htmlFor="u-cost"
                          className="block text-xs font-semibold text-neutral-300 mb-1.5"
                        >
                          Unit Cost (£)
                        </label>
                        <input
                          id="u-cost"
                          type="number"
                          min={1}
                          max={500}
                          value={unitCost}
                          onChange={(e) => setUnitCost(Math.max(1, Number(e.target.value) || 1))}
                          className="w-full px-3 py-2 font-mono text-sm bg-[#141518] rounded-md border border-neutral-700 text-white focus:outline-none focus:border-[#E84A1A]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="u-margin"
                          className="block text-xs font-semibold text-neutral-300 mb-1.5"
                        >
                          Target Margin ({marginPct}%)
                        </label>
                        <input
                          id="u-margin"
                          type="range"
                          min={10}
                          max={60}
                          value={marginPct}
                          onChange={(e) => setMarginPct(Number(e.target.value))}
                          className="w-full mt-2 accent-[#E84A1A]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="u-qty"
                          className="block text-xs font-semibold text-neutral-300 mb-1.5"
                        >
                          Order Volume
                        </label>
                        <input
                          id="u-qty"
                          type="number"
                          min={10}
                          step={10}
                          value={orderQty}
                          onChange={(e) => setOrderQty(Math.max(1, Number(e.target.value) || 1))}
                          className="w-full px-3 py-2 font-mono text-sm bg-[#141518] rounded-md border border-neutral-700 text-white focus:outline-none focus:border-[#E84A1A]"
                        />
                      </div>
                    </div>

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 rounded-xl bg-[#101115] border border-neutral-800 text-white">
                      <div>
                        <p className="text-[11px] text-neutral-400">Net Unit Price</p>
                        <p className="font-mono text-xl font-bold tabular-nums mt-1">
                          £{netSellUnit.toFixed(2)}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] text-neutral-400">Subtotal (Ex. VAT)</p>
                        <p className="font-mono text-xl font-bold tabular-nums mt-1">
                          £{totalNet.toFixed(2)}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] text-neutral-400">Total Inc. 20% VAT</p>
                        <p className="font-mono text-xl font-bold tabular-nums text-[#E84A1A] mt-1">
                          £{totalGross.toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {ecomTab === 'inventory' && (
                  <div className="mt-6 overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs bg-[#141518] rounded-lg border border-neutral-800">
                      <thead>
                        <tr className="border-b border-neutral-800 text-neutral-400">
                          <th className="py-3 px-4">Supplier SKU</th>
                          <th className="py-3 px-3">Channels</th>
                          <th className="py-3 px-3 text-right">Available</th>
                          <th className="py-3 px-4 text-right">Sync State</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-neutral-800">
                        {INVENTORY_ROWS.map((row) => (
                          <tr key={row.sku}>
                            <td className="py-3.5 px-4 font-mono font-semibold text-white">
                              {row.sku}
                            </td>
                            <td className="py-3.5 px-3 text-neutral-300">{row.channel}</td>
                            <td className="py-3.5 px-3 text-right font-mono tabular-nums text-white">
                              {row.stock}
                            </td>
                            <td className="py-3.5 px-4 text-right font-mono text-[#E84A1A] font-medium">
                              {row.status}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {ecomTab === 'bulk-orders' && (
                  <div className="mt-6 space-y-3">
                    {BULK_BATCHES.map((item) => (
                      <div
                        key={item.batch}
                        className="p-4 rounded-lg border border-neutral-800 bg-[#141518] flex items-center justify-between gap-4"
                      >
                        <div>
                          <p className="font-mono text-xs font-bold text-white">
                            {item.batch} · {item.buyer}
                          </p>
                          <p className="text-xs text-neutral-400 mt-0.5">
                            {item.lines} SKU lines verified
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-mono text-sm font-bold tabular-nums text-white">
                            {item.total}
                          </p>
                          <p className="font-mono text-[11px] text-[#E84A1A]">{item.state}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {ecomTab === 'invoicing' && (
                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-5 rounded-lg border border-neutral-800 bg-[#141518]">
                      <p className="text-xs text-neutral-400">Monthly Trade Billing</p>
                      <p className="font-mono text-2xl font-bold tabular-nums text-white mt-1">
                        £184,920
                      </p>
                      <p className="text-xs text-[#E84A1A] mt-1">100% UK VAT reconciled</p>
                    </div>
                    <div className="p-5 rounded-lg border border-neutral-800 bg-[#141518]">
                      <p className="text-xs text-neutral-400">Automated Statements</p>
                      <p className="font-mono text-2xl font-bold tabular-nums text-white mt-1">
                        Net 30 / 60
                      </p>
                      <p className="text-xs text-neutral-400 mt-1">Xero &amp; QuickBooks sync</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6 pt-5 border-t border-neutral-800 flex items-center justify-between text-xs text-neutral-400">
                <span>Custom Web Storefronts + Supplier Tools</span>
                <span className="font-mono text-white">API First</span>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-xl bg-[#1B1D22] text-white border border-neutral-800 p-7 lg:p-8 flex flex-col justify-between">
              <div>
                <p className="font-mono text-xs text-[#E84A1A]">Custom Commerce Engineering</p>
                <h3 className="font-display text-2xl font-bold tracking-tight text-white mt-3">
                  Full-scale online stores built around wholesale workflows
                </h3>
                <p className="text-sm text-neutral-300 leading-relaxed mt-3">
                  We engineer bespoke e-commerce platforms handling tiered supplier pricing, split
                  warehouse shipments, automated VAT calculation, and bulk purchase orders.
                </p>
                <div className="mt-6 space-y-2.5 pt-6 border-t border-neutral-800 text-sm text-neutral-200">
                  <p>01. Full-stack React &amp; Node.js storefronts</p>
                  <p>02. Multi-currency UK GBP &amp; local tax checkout</p>
                  <p>03. Automated supplier stock, pricing &amp; invoicing</p>
                </div>
              </div>
              <div className="mt-8 pt-6 border-t border-neutral-800">
                <a
                  href="#contact"
                  onClick={goContact}
                  className="inline-flex w-full items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#E84A1A] hover:bg-[#D03E12] rounded-full transition-colors whitespace-nowrap"
                >
                  <span>Build Your E-Commerce Platform</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
        </SectionScrollZoom>
      </section>

      {/* =====================================================================
          SEPARATE PREVIEW 05: Shopify Stores (#preview-shopify) — WHITE
         ===================================================================== */}
      <section
        id="preview-shopify"
        className="py-20 lg:py-24 border-t border-neutral-200 bg-white text-[#141518] overflow-x-clip"
      >
        <SectionScrollZoom>
        <div className="max-w-[1440px] 2xl:max-w-[1720px] mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#E84A1A]">
              Product Demonstration 05 · Shopify Storefront Theme Preview
            </p>
            <SkewUpReveal>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#141518] mt-2"
                style={{ textWrap: 'balance' }}
              >
                Custom OS 2.0 Liquid themes &amp; sub-second storefront previews
              </h2>
            </SkewUpReveal>
            <p className="text-sm sm:text-[15px] text-neutral-600 leading-relaxed mt-3">
              Interactive theme switcher demonstrating custom OS 2.0 Liquid storefront presets
              across 1440px desktop and 390px mobile viewports.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 rounded-xl border border-neutral-200 bg-[#FAFAFB] p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
                  <span className="text-xs font-semibold text-[#E84A1A]">
                    Theme &amp; Viewport Preview
                  </span>
                  <div className="inline-flex gap-1">
                    <button
                      type="button"
                      onClick={() => setShopifyViewport('desktop')}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold rounded ${
                        shopifyViewport === 'desktop'
                          ? 'bg-[#141518] text-white'
                          : 'bg-white text-neutral-600 border border-neutral-200'
                      }`}
                    >
                      <Monitor className="w-3 h-3" aria-hidden="true" />
                      <span>Desktop</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setShopifyViewport('mobile')}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold rounded ${
                        shopifyViewport === 'mobile'
                          ? 'bg-[#141518] text-white'
                          : 'bg-white text-neutral-600 border border-neutral-200'
                      }`}
                    >
                      <Smartphone className="w-3 h-3" aria-hidden="true" />
                      <span>Mobile</span>
                    </button>
                  </div>
                </div>

                <div className="mt-5 space-y-2.5">
                  {SHOPIFY_THEMES.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setShopifyThemeId(preset.id)}
                      className={`w-full text-left p-4 rounded-lg border transition-colors flex items-center justify-between gap-3 ${
                        shopifyThemeId === preset.id
                          ? 'bg-white border-[#E84A1A]'
                          : 'bg-white border-neutral-200 hover:border-neutral-300'
                      }`}
                    >
                      <div>
                        <p className="font-display text-sm font-bold text-[#141518]">
                          {preset.name}
                        </p>
                        <p className="text-xs text-neutral-500 mt-0.5">{preset.niche}</p>
                      </div>
                      <span className="font-mono text-xs tabular-nums text-[#E84A1A] font-semibold">
                        {preset.lcp} LCP
                      </span>
                    </button>
                  ))}
                </div>

                <ul className="mt-6 space-y-2 pt-5 border-t border-neutral-200 text-xs text-neutral-700">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#E84A1A] shrink-0" aria-hidden="true" />
                    <span>Custom Liquid 2.0 &amp; Hydrogen themes</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#E84A1A] shrink-0" aria-hidden="true" />
                    <span>Payment gateways, UK VAT &amp; speed optimisation</span>
                  </li>
                </ul>
              </div>

              <div className="mt-6">
                <a
                  href="#contact"
                  onClick={goContact}
                  className="inline-flex w-full items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#E84A1A] hover:bg-[#D03E12] rounded-full transition-colors"
                >
                  <span>Build Your Shopify Store</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-xl border border-neutral-800 bg-[#141518] p-6 sm:p-8 flex items-center justify-center">
              <div
                className={`bg-white text-[#141518] rounded-xl border border-neutral-700 overflow-hidden transition-all duration-200 ${
                  shopifyViewport === 'mobile' ? 'w-full max-w-[320px]' : 'w-full'
                }`}
              >
                <div className="px-4 py-2.5 bg-neutral-100 border-b border-neutral-200 flex items-center justify-between text-[11px] text-neutral-500">
                  <span className="font-mono font-semibold text-[#141518]">
                    {currentTheme.name}
                  </span>
                  <span className="font-mono text-[#E84A1A]">
                    {shopifyViewport === 'desktop' ? '1440px Desktop' : '390px Mobile'}
                  </span>
                </div>
                <div className="px-5 py-3 border-b border-neutral-100 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-display text-xs font-bold">
                    <ShoppingBag className="w-3.5 h-3.5 text-[#E84A1A]" aria-hidden="true" />
                    <span>{currentTheme.name}</span>
                  </span>
                  <span className="font-mono text-[11px] font-semibold">Cart (2)</span>
                </div>
                <div className="p-5 bg-[#141518] text-white">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#E84A1A]">
                    {currentTheme.niche}
                  </p>
                  <p className="font-display text-lg font-bold mt-1">{currentTheme.heroTitle}</p>
                  <p className="text-xs text-neutral-300 mt-1">{currentTheme.heroSub}</p>
                </div>
                <div
                  className={`p-5 grid gap-3 ${
                    shopifyViewport === 'desktop' ? 'grid-cols-3' : 'grid-cols-1'
                  }`}
                >
                  {currentTheme.products.map((prod) => (
                    <div
                      key={prod.name}
                      className="p-3 rounded-lg border border-neutral-200 bg-[#FAFAFB]"
                    >
                      <div className="h-10 rounded bg-neutral-200/70 mb-2 flex items-center justify-center font-mono text-[10px] text-neutral-500">
                        SKU Preview
                      </div>
                      <p className="text-xs font-semibold text-[#141518]">{prod.name}</p>
                      <p className="font-mono text-xs font-bold tabular-nums text-[#E84A1A] mt-1">
                        {prod.price}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        </SectionScrollZoom>
      </section>

      {/* =====================================================================
          SEPARATE PREVIEW 06: Amazon Software (#preview-amazon) — BLACK
         ===================================================================== */}
      <section
        id="preview-amazon"
        className="py-20 lg:py-24 border-t border-neutral-800 bg-[#141518] text-white overflow-x-clip"
      >
        <SectionScrollZoom>
        <div className="max-w-[1440px] 2xl:max-w-[1720px] mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#E84A1A]">
              Product Demonstration 06 · Marketplace Automation Preview
            </p>
            <SkewUpReveal>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mt-2"
                style={{ textWrap: 'balance' }}
              >
                SP-API repricing, wholesale ASIN analysis &amp; FBA stock forecasting
              </h2>
            </SkewUpReveal>
            <p className="text-sm sm:text-[15px] text-neutral-400 leading-relaxed mt-3">
              Interactive Selling Partner API demonstration inspecting automated repricing rules,
              wholesale catalogue margin analysis, and FBA inbound restock schedules.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 rounded-xl border border-neutral-800 bg-[#1B1D22] text-white p-7 lg:p-8 flex flex-col justify-between">
              <div>
                <p className="font-mono text-xs text-[#E84A1A]">Amazon Selling Partner API</p>
                <h3
                  className="font-display text-2xl font-bold tracking-tight text-white mt-3"
                  style={{ textWrap: 'balance' }}
                >
                  {currentAmazon.headline}
                </h3>
                <p className="text-sm text-neutral-300 leading-relaxed mt-3">
                  {currentAmazon.description}
                </p>

                <ul className="mt-6 space-y-3 pt-6 border-t border-neutral-800 text-sm text-neutral-200">
                  {currentAmazon.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <ShieldCheck
                        className="w-4 h-4 text-[#E84A1A] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-neutral-800">
                <a
                  href="#contact"
                  onClick={goContact}
                  className="inline-flex w-full items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#E84A1A] hover:bg-[#D03E12] rounded-full transition-colors whitespace-nowrap"
                >
                  <span>Build Custom Amazon Software</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-xl border border-neutral-800 bg-[#1B1D22] text-white p-7 lg:p-8 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-neutral-800">
                  <p className="font-display text-sm font-bold text-white">
                    {currentAmazon.tableTitle}
                  </p>
                  <div className="inline-flex flex-wrap gap-1">
                    {AMAZON_MODULES.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setAmazonTab(m.id)}
                        className={`px-2.5 py-1 text-[11px] font-semibold rounded transition-colors ${
                          amazonTab === m.id
                            ? 'bg-[#E84A1A] text-white'
                            : 'bg-neutral-900 text-neutral-300 hover:text-white'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-5 overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-neutral-800 text-[11px] font-medium text-neutral-400">
                        <th className="py-2.5 pr-4">{currentAmazon.headers[0]}</th>
                        <th className="py-2.5 px-3">{currentAmazon.headers[1]}</th>
                        <th className="py-2.5 px-3 text-right">{currentAmazon.headers[2]}</th>
                        <th className="py-2.5 pl-3 text-right">{currentAmazon.headers[3]}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-800/80 text-xs">
                      {currentAmazon.rows.map((row) => (
                        <tr key={row.col1} className="hover:bg-neutral-900/60 transition-colors">
                          <td className="py-4 pr-4 font-mono font-semibold text-white">
                            {row.col1}
                          </td>
                          <td className="py-4 px-3 text-neutral-300 font-mono tabular-nums">
                            {row.col2}
                          </td>
                          <td className="py-4 px-3 text-right font-mono tabular-nums text-white">
                            {row.col3}
                          </td>
                          <td className="py-4 pl-3 text-right font-mono tabular-nums font-semibold text-[#E84A1A]">
                            {row.col4}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-neutral-800 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <p className="font-mono text-lg font-bold tabular-nums text-white">50,000+</p>
                  <p className="text-[11px] text-neutral-400">SKUs processed per hour</p>
                </div>
                <div>
                  <p className="font-mono text-lg font-bold tabular-nums text-white">15 min</p>
                  <p className="text-[11px] text-neutral-400">Buy Box &amp; stock polling</p>
                </div>
                <div>
                  <p className="font-mono text-lg font-bold tabular-nums text-[#E84A1A]">100%</p>
                  <p className="text-[11px] text-neutral-400">Fee &amp; margin visibility</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        </SectionScrollZoom>
      </section>
    </>
  );
}

export default ServicePreviews;
