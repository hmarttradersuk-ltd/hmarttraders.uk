import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Check,
  Film,
  ListChecks,
  MapPin,
  Pause,
  Play,
  Scissors,
  Sliders,
  Volume2,
} from 'lucide-react';
import {
  ScrollParallax,
  ScrollReveal,
  SectionScrollZoom,
  SkewUpReveal,
  prefersReducedMotion,
  useInViewport,
} from './ScrollMotion';

interface MobileAppShowcaseProps {
  onNavigateSection: (sectionId: string) => void;
}

type PhoneConceptId = 'video-editor' | 'productivity' | 'finance' | 'utility';

const PHONE_META: {
  id: PhoneConceptId;
  tabLabel: string;
  appTitle: string;
  category: string;
  previewSummary: string;
}[] = [
  {
    id: 'video-editor',
    tabLabel: 'Video Editor',
    appTitle: 'ClipForge Studio',
    category: 'Product Preview',
    previewSummary: 'Mobile timeline editing, LUT colour grading & frame scrub UI.',
  },
  {
    id: 'productivity',
    tabLabel: 'Productivity',
    appTitle: 'TaskGrid Flow',
    category: 'Product Preview',
    previewSummary: 'Sprint task prioritisation & team queue sync workflow.',
  },
  {
    id: 'finance',
    tabLabel: 'Finance',
    appTitle: 'ClearLedger UK',
    category: 'Product Preview',
    previewSummary: 'Live UK cashflow ledger, VAT tracking & transaction feed.',
  },
  {
    id: 'utility',
    tabLabel: 'Dispatch Ops',
    appTitle: 'RoutePulse Ops',
    category: 'Product Preview',
    previewSummary: 'Courier route vector map & live hub dispatch manifest.',
  },
];

function PhoneShell({
  children,
  statusTime = '09:41',
  darkFrame = true,
}: {
  children: React.ReactNode;
  statusTime?: string;
  darkFrame?: boolean;
}) {
  return (
    <div
      className={`hmart-phone-shell relative mx-auto w-full max-w-[292px] rounded-[2.5rem] p-[10px] ring-1 ring-black/15 shadow-[0_28px_56px_-18px_rgba(20,21,24,0.34),0_8px_18px_-6px_rgba(20,21,24,0.16)] border transition-transform duration-300 ${
        darkFrame
          ? 'bg-[#1B1D22] border-neutral-600/85'
          : 'bg-[#22242A] border-neutral-600/85'
      }`}
    >
      {/* Subtle hardware side buttons */}
      <span
        className="hidden sm:block absolute -left-[3px] top-24 w-[3px] h-8 rounded-l bg-neutral-700"
        aria-hidden="true"
      />
      <span
        className="hidden sm:block absolute -left-[3px] top-36 w-[3px] h-11 rounded-l bg-neutral-700"
        aria-hidden="true"
      />
      <span
        className="hidden sm:block absolute -right-[3px] top-28 w-[3px] h-12 rounded-r bg-neutral-700"
        aria-hidden="true"
      />

      {/* Inner glass screen */}
      <div className="relative h-[535px] sm:h-[555px] rounded-[2rem] overflow-hidden bg-[#0F1013] flex flex-col border border-neutral-800">
        {/* Dynamic Island + Status Bar */}
        <div className="px-3.5 xl:px-5 pt-2.5 pb-1.5 flex items-center justify-between gap-1 text-[9px] xl:text-[10px] font-mono font-semibold text-white/90 shrink-0 z-10">
          <span className="shrink-0">{statusTime}</span>
          <div
            className="w-14 xl:w-20 h-4 rounded-full bg-black border border-neutral-800 flex items-center justify-end pr-1.5 xl:pr-2 shrink-0"
            aria-hidden="true"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-700" />
          </div>
          <span className="text-[8px] xl:text-[9px] tracking-tight text-neutral-300 shrink-0">
            5G · 94%
          </span>
        </div>

        {/* App viewport */}
        <div className="flex-1 min-h-0 flex flex-col overflow-hidden">{children}</div>

        {/* Bottom Gesture Bar */}
        <div className="py-2 flex justify-center shrink-0 bg-inherit">
          <span className="w-24 h-1 rounded-full bg-white/25" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------
 * APP 1: Video Editing Application (ClipForge Mobile)
 * ------------------------------------------------------------------------- */
const VIDEO_TOOLS = [
  { id: 'trim', label: 'Trim', icon: Scissors },
  { id: 'grade', label: 'Grade', icon: Sliders },
  { id: 'audio', label: 'Audio', icon: Volume2 },
  { id: 'speed', label: '2x', icon: Film },
] as const;

const WAVEFORM_BARS = [38, 65, 82, 52, 92, 70, 44, 88, 62, 76, 94, 48, 72, 84, 56, 68];

function VideoEditorPhone({ isAnimating }: { isAnimating: boolean }) {
  const [activeTool, setActiveTool] = useState<'trim' | 'grade' | 'audio' | 'speed'>('trim');
  const [frameTick, setFrameTick] = useState(14);
  const [localPlaying, setLocalPlaying] = useState(true);

  const running = isAnimating && localPlaying;

  useEffect(() => {
    if (!running || prefersReducedMotion()) return;
    const id = window.setInterval(() => {
      setFrameTick((prev) => (prev >= 59 ? 10 : prev + 1));
    }, 350);
    return () => window.clearInterval(id);
  }, [running]);

  const gradeFilter =
    activeTool === 'grade'
      ? 'contrast-125 saturate-125'
      : activeTool === 'speed'
      ? 'brightness-110'
      : '';

  return (
    <PhoneShell>
      <div className="flex-1 flex flex-col justify-between bg-[#0F1013] text-white px-3.5 pb-1">
        {/* App Header */}
        <div className="flex items-center justify-between pt-1 pb-2 border-b border-neutral-800/80">
          <div>
            <p className="font-display text-[11px] font-bold text-white leading-none">
              ClipForge Studio
            </p>
            <p className="font-mono text-[9px] text-neutral-400 mt-1">4K · 60fps · 16:9</p>
          </div>
          <span className="px-2 py-0.5 text-[9px] font-semibold bg-[#E84A1A] text-white rounded">
            Export
          </span>
        </div>

        {/* Video Monitor Preview */}
        <div className="mt-2.5 rounded-xl bg-[#191B21] border border-neutral-800 overflow-hidden">
          <div
            className={`relative h-36 bg-gradient-to-br from-[#1E222B] via-[#15171D] to-[#261815] p-3 flex flex-col justify-between transition-all duration-300 ${gradeFilter}`}
          >
            <div className="flex items-center justify-between text-[9px] font-mono text-neutral-300">
              <span>SCENE_02.MOV</span>
              <span className="text-[#E84A1A] tabular-nums">00:08:{String(frameTick).padStart(2, '0')}</span>
            </div>

            {/* Geometric Animated Motion Subject inside Preview */}
            <div className="relative h-16 flex items-center justify-center">
              <div
                className="w-24 h-12 rounded-lg border border-[#E84A1A]/70 bg-[#141518]/80 flex items-center justify-center shadow-lg transition-transform duration-500"
                style={{
                  transform: running
                    ? `scale(${1 + ((frameTick % 12) * 0.008).toFixed(3)})`
                    : 'scale(1)',
                }}
              >
                <div className="text-center">
                  <p className="font-display text-[10px] font-bold text-white tracking-tight">
                    UK Retail Cut
                  </p>
                  <p className="font-mono text-[8px] text-[#E84A1A]">
                    {activeTool === 'speed' ? '2.0x Ramp' : 'LUT: Studio'}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="font-mono text-[8px] text-neutral-400">Magnetic Snap On</span>
              <button
                type="button"
                onClick={() => setLocalPlaying((p) => !p)}
                aria-label={localPlaying ? 'Pause video preview' : 'Play video preview'}
                className="w-6 h-6 rounded-full bg-white/15 hover:bg-[#E84A1A] flex items-center justify-center transition-colors"
              >
                {localPlaying ? (
                  <Pause className="w-3 h-3 text-white" aria-hidden="true" />
                ) : (
                  <Play className="w-3 h-3 text-white" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Animated Multi-Track Timeline */}
        <div
          className="mt-2.5 rounded-xl bg-[#16181D] border border-neutral-800 p-2.5 relative overflow-hidden"
          data-paused={running ? 'false' : 'true'}
        >
          <div className="flex items-center justify-between text-[8px] font-mono text-neutral-400 mb-2">
            <span>00:00</span>
            <span>00:05</span>
            <span>00:10</span>
            <span>00:15</span>
          </div>

          {/* Moving Vertical Playhead */}
          <div
            className="hmart-playhead-sweep absolute top-5 bottom-2 left-6 w-[2px] bg-[#E84A1A] z-10 pointer-events-none"
            aria-hidden="true"
          >
            <span className="block -ml-[4px] -mt-1 w-2.5 h-2.5 rounded-sm bg-[#E84A1A]" />
          </div>

          <div className="space-y-2">
            {/* Video Track V1 */}
            <div className="flex items-center gap-1.5">
              <span className="font-mono text-[8px] text-neutral-400 w-4 shrink-0">V1</span>
              <div className="flex-1 flex gap-1 h-7">
                <div className="w-1/2 rounded bg-neutral-700/80 border border-neutral-600/60 px-1.5 flex items-center text-[8px] font-mono text-neutral-200 truncate">
                  Intro_Shot
                </div>
                <div className="w-1/2 rounded bg-[#E84A1A]/25 border border-[#E84A1A]/60 px-1.5 flex items-center text-[8px] font-mono text-white truncate">
                  Product_Pan
                </div>
              </div>
            </div>

            {/* Text Overlay Track T1 */}
            <div className="flex items-center gap-1.5">
              <span className="font-mono text-[8px] text-neutral-400 w-4 shrink-0">T1</span>
              <div className="flex-1 flex h-5 pl-6">
                <div className="w-3/4 rounded bg-neutral-800 border border-neutral-700 px-1.5 flex items-center text-[8px] font-mono text-neutral-300 truncate">
                  Title: Built for Scale
                </div>
              </div>
            </div>

            {/* Audio Track A1 with animated bars */}
            <div className="flex items-center gap-1.5">
              <span className="font-mono text-[8px] text-neutral-400 w-4 shrink-0">A1</span>
              <div className="flex-1 h-6 rounded bg-neutral-900 border border-neutral-800 px-1.5 flex items-end gap-[2px] py-1">
                {WAVEFORM_BARS.map((h, i) => (
                  <span
                    key={i}
                    className="hmart-wave-bar flex-1 bg-[#E84A1A]/80 rounded-t-[1px]"
                    style={{
                      height: `${Math.round(h * 0.16)}px`,
                      animationDelay: `${i * 75}ms`,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Bottom Tool Bar */}
        <div className="mt-2.5 grid grid-cols-4 gap-1.5 pt-2 border-t border-neutral-800">
          {VIDEO_TOOLS.map((tool) => {
            const Icon = tool.icon;
            const active = activeTool === tool.id;
            return (
              <button
                key={tool.id}
                type="button"
                onClick={() => setActiveTool(tool.id)}
                className={`py-2 rounded-lg flex flex-col items-center justify-center gap-1 text-[9px] font-medium transition-colors ${
                  active
                    ? 'bg-[#E84A1A] text-white'
                    : 'bg-[#181A20] text-neutral-400 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{tool.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </PhoneShell>
  );
}

/* -------------------------------------------------------------------------
 * APP 2: Productivity & Task Management (TaskGrid Flow)
 * ------------------------------------------------------------------------- */
const INITIAL_TASKS = [
  { id: 't1', title: 'Checkout API Schema Audit', team: 'Backend', eta: '10:30', done: true },
  { id: 't2', title: 'iOS TestFlight Release 2.4', team: 'Mobile', eta: '12:00', done: false },
  { id: 't3', title: 'Supplier CSV Bulk Importer', team: 'Portal', eta: '14:15', done: true },
  { id: 't4', title: 'Dark Mode Contrast QA', team: 'Design', eta: '15:45', done: false },
  { id: 't5', title: 'Webhook Retry Queue Check', team: 'Core', eta: '17:00', done: false },
];

function ProductivityPhone({ isAnimating }: { isAnimating: boolean }) {
  const [filter, setFilter] = useState<'all' | 'active' | 'done'>('all');
  const [completedIds, setCompletedIds] = useState<string[]>(['t1', 't3']);

  useEffect(() => {
    if (!isAnimating || prefersReducedMotion()) return;
    const id = window.setInterval(() => {
      setCompletedIds((prev) =>
        prev.includes('t2') ? ['t1', 't3'] : ['t1', 't2', 't3']
      );
    }, 3400);
    return () => window.clearInterval(id);
  }, [isAnimating]);

  const toggleTask = (taskId: string) => {
    setCompletedIds((prev) =>
      prev.includes(taskId) ? prev.filter((id) => id !== taskId) : [...prev, taskId]
    );
  };

  const progressPct = Math.round((completedIds.length / INITIAL_TASKS.length) * 100);
  const filtered = INITIAL_TASKS.filter((task) => {
    const isDone = completedIds.includes(task.id);
    if (filter === 'active') return !isDone;
    if (filter === 'done') return isDone;
    return true;
  });

  const scrollItems = filter === 'all' ? [...filtered, ...filtered] : filtered;

  return (
    <PhoneShell>
      <div className="flex-1 flex flex-col bg-[#F7F8FA] text-[#141518] px-3.5 pb-1">
        {/* Header */}
        <div className="flex items-center justify-between pt-1 pb-2.5 border-b border-neutral-200">
          <div className="flex items-center gap-1.5">
            <ListChecks className="w-3.5 h-3.5 text-[#E84A1A]" aria-hidden="true" />
            <span className="font-display text-[11px] font-bold">TaskGrid Flow</span>
          </div>
          <span className="font-mono text-[9px] text-neutral-500">Sprint 14</span>
        </div>

        {/* Progress Card */}
        <div className="mt-2.5 rounded-xl bg-[#141518] text-white p-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[9px] text-neutral-400">Weekly Release Readiness</p>
              <p className="font-mono text-lg font-bold tabular-nums mt-0.5">{progressPct}%</p>
            </div>
            <div className="text-right font-mono text-[9px] text-[#E84A1A]">
              {completedIds.length}/{INITIAL_TASKS.length} Complete
            </div>
          </div>
          <div className="mt-2 h-1.5 rounded-full bg-neutral-800 overflow-hidden">
            <div
              className="h-full bg-[#E84A1A] transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Interactive Filter Tabs */}
        <div className="mt-2.5 grid grid-cols-3 gap-1 p-0.5 rounded-lg bg-neutral-200/80">
          {(
            [
              { id: 'all', label: 'All' },
              { id: 'active', label: 'Open' },
              { id: 'done', label: 'Done' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`py-1 text-[9px] font-semibold rounded-md transition-colors ${
                filter === tab.id
                  ? 'bg-white text-[#141518] shadow-xs'
                  : 'text-neutral-600 hover:text-[#141518]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Internal Vertical Auto-Scrolling Task Feed (Isolated inside Screen) */}
        <div className="mt-2.5 flex-1 min-h-0 overflow-hidden relative">
          <div
            className={
              filter === 'all' && isAnimating
                ? 'hmart-phone-scroll space-y-2'
                : 'space-y-2'
            }
          >
            {scrollItems.map((task, idx) => {
              const isDone = completedIds.includes(task.id);
              return (
                <button
                  key={`${task.id}-${idx}`}
                  type="button"
                  onClick={() => toggleTask(task.id)}
                  className="w-full text-left p-2.5 rounded-xl bg-white border border-neutral-200 hover:border-[#E84A1A] transition-colors flex items-start gap-2.5"
                >
                  <span
                    className={`mt-0.5 w-4 h-4 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isDone
                        ? 'bg-[#E84A1A] text-white'
                        : 'border border-neutral-300 bg-white'
                    }`}
                  >
                    {isDone && <Check className="w-2.5 h-2.5" aria-hidden="true" />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p
                      className={`text-[10px] font-semibold truncate ${
                        isDone ? 'line-through text-neutral-400' : 'text-[#141518]'
                      }`}
                    >
                      {task.title}
                    </p>
                    <p className="font-mono text-[8px] text-neutral-500 mt-0.5">
                      {task.team} · {task.eta}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#F7F8FA] to-transparent"
            aria-hidden="true"
          />
        </div>
      </div>
    </PhoneShell>
  );
}

/* -------------------------------------------------------------------------
 * APP 3: Business & Finance Dashboard (ClearLedger UK)
 * ------------------------------------------------------------------------- */
const FINANCE_SERIES: Record<'7D' | '30D' | 'Q4', { total: string; delta: string; bars: number[] }> = {
  '7D': { total: '£18,420', delta: '+8.4% net', bars: [42, 65, 58, 76, 84, 72, 91] },
  '30D': { total: '£74,890', delta: '+12.1% net', bars: [52, 61, 70, 66, 88, 92, 96] },
  Q4: { total: '£214,600', delta: '+16.5% net', bars: [48, 56, 68, 74, 81, 89, 98] },
};

const LEDGER_FEED = [
  { name: 'Stripe UK Settlement', ref: 'INV-8841', amount: '+£4,280' },
  { name: 'Wholesale Order #309', ref: 'B2B-102', amount: '+£2,940' },
  { name: 'Cloud Hosting Cluster', ref: 'AWS-EU', amount: '-£318' },
  { name: 'UK VAT Escrow Transfer', ref: 'HMRC-Q4', amount: '-£1,450' },
];

function FinancePhone({ isAnimating }: { isAnimating: boolean }) {
  const [period, setPeriod] = useState<'7D' | '30D' | 'Q4'>('30D');
  const series = FINANCE_SERIES[period];

  useEffect(() => {
    if (!isAnimating || prefersReducedMotion()) return;
    const order: ('7D' | '30D' | 'Q4')[] = ['7D', '30D', 'Q4'];
    const id = window.setInterval(() => {
      setPeriod((prev) => order[(order.indexOf(prev) + 1) % order.length]);
    }, 4200);
    return () => window.clearInterval(id);
  }, [isAnimating]);

  const feedRows = [...LEDGER_FEED, ...LEDGER_FEED];

  return (
    <PhoneShell>
      <div className="flex-1 flex flex-col bg-[#121317] text-white px-3.5 pb-1">
        <div className="flex items-center justify-between pt-1 pb-2.5 border-b border-neutral-800">
          <div className="flex items-center gap-1.5">
            <BarChart3 className="w-3.5 h-3.5 text-[#E84A1A]" aria-hidden="true" />
            <span className="font-display text-[11px] font-bold">ClearLedger UK</span>
          </div>
          <span className="font-mono text-[9px] text-neutral-400">GBP · Business</span>
        </div>

        {/* Balance + Period Switcher */}
        <div className="mt-2.5 rounded-xl bg-[#1A1C22] border border-neutral-800 p-3">
          <div className="flex items-center justify-between">
            <p className="text-[9px] text-neutral-400">Operating Cashflow</p>
            <div className="flex gap-1">
              {(['7D', '30D', 'Q4'] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPeriod(p)}
                  className={`px-1.5 py-0.5 text-[8px] font-mono rounded transition-colors ${
                    period === p
                      ? 'bg-[#E84A1A] text-white'
                      : 'bg-neutral-800 text-neutral-400 hover:text-white'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-2 flex items-baseline justify-between">
            <p className="font-mono text-xl font-bold tabular-nums text-white">{series.total}</p>
            <span className="font-mono text-[9px] text-[#E84A1A]">{series.delta}</span>
          </div>

          {/* Animated Progression Bars */}
          <div className="mt-3 pt-2.5 border-t border-neutral-800 flex items-end justify-between gap-1.5 h-16">
            {series.bars.map((val, idx) => (
              <div
                key={idx}
                className="flex-1 rounded-t-sm bg-gradient-to-t from-[#E84A1A] to-[#FF7B50] transition-all duration-500"
                style={{ height: `${val}%` }}
              />
            ))}
          </div>
        </div>

        {/* Internal Scrolling Transactions */}
        <p className="mt-3 mb-1.5 font-mono text-[9px] text-neutral-400">
          Live Settlement Stream
        </p>
        <div className="flex-1 min-h-0 overflow-hidden relative">
          <div className={isAnimating ? 'hmart-phone-scroll-slow space-y-2' : 'space-y-2'}>
            {feedRows.map((row, idx) => (
              <div
                key={`${row.ref}-${idx}`}
                className="p-2.5 rounded-xl bg-[#1A1C22] border border-neutral-800 flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <p className="text-[10px] font-medium text-white truncate">{row.name}</p>
                  <p className="font-mono text-[8px] text-neutral-400">{row.ref}</p>
                </div>
                <span
                  className={`font-mono text-[10px] font-bold tabular-nums shrink-0 ${
                    row.amount.startsWith('+') ? 'text-[#E84A1A]' : 'text-neutral-300'
                  }`}
                >
                  {row.amount}
                </span>
              </div>
            ))}
          </div>
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#121317] to-transparent"
            aria-hidden="true"
          />
        </div>
      </div>
    </PhoneShell>
  );
}

/* -------------------------------------------------------------------------
 * APP 4: Digital Utility & Dispatch App (RoutePulse Ops)
 * ------------------------------------------------------------------------- */
const DISPATCH_STOPS = [
  { hub: 'London Barking Hub', status: 'Loaded · Van 04', eta: '09:55' },
  { hub: 'Reading Distribution', status: 'In Transit · 12 km', eta: '10:40' },
  { hub: 'Birmingham Trade Depot', status: 'Scheduled Slot', eta: '13:15' },
  { hub: 'Manchester North Dock', status: 'Manifest Ready', eta: '16:00' },
];

function UtilityPhone({ isAnimating }: { isAnimating: boolean }) {
  const [viewMode, setViewMode] = useState<'route' | 'stops'>('route');
  const [activeStop, setActiveStop] = useState(0);

  useEffect(() => {
    if (!isAnimating || prefersReducedMotion()) return;
    const id = window.setInterval(() => {
      setActiveStop((prev) => (prev + 1) % DISPATCH_STOPS.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, [isAnimating]);

  const stopRows = [...DISPATCH_STOPS, ...DISPATCH_STOPS];

  return (
    <PhoneShell>
      <div className="flex-1 flex flex-col bg-white text-[#141518] px-3.5 pb-1">
        <div className="flex items-center justify-between pt-1 pb-2.5 border-b border-neutral-200">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#E84A1A]" aria-hidden="true" />
            <span className="font-display text-[11px] font-bold">RoutePulse Ops</span>
          </div>
          <div className="flex gap-1">
            <button
              type="button"
              onClick={() => setViewMode('route')}
              className={`px-2 py-0.5 text-[8px] font-semibold rounded ${
                viewMode === 'route'
                  ? 'bg-[#141518] text-white'
                  : 'bg-neutral-100 text-neutral-600'
              }`}
            >
              Map
            </button>
            <button
              type="button"
              onClick={() => setViewMode('stops')}
              className={`px-2 py-0.5 text-[8px] font-semibold rounded ${
                viewMode === 'stops'
                  ? 'bg-[#141518] text-white'
                  : 'bg-neutral-100 text-neutral-600'
              }`}
            >
              Stops
            </button>
          </div>
        </div>

        {/* Route Vector Preview */}
        <div className="mt-2.5 rounded-xl bg-[#F4F5F7] border border-neutral-200 p-3">
          <div className="flex items-center justify-between text-[9px] font-mono text-neutral-500 mb-2">
            <span>UK Courier Sync</span>
            <span className="text-[#E84A1A] font-semibold">
              Stop {activeStop + 1}/{DISPATCH_STOPS.length}
            </span>
          </div>

          <svg viewBox="0 0 220 84" className="w-full h-20" aria-hidden="true">
            <path
              d="M16 66 C 58 66, 62 22, 110 38 S 164 62, 204 20"
              fill="none"
              stroke="#D4D4D8"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M16 66 C 58 66, 62 22, 110 38 S 164 62, 204 20"
              fill="none"
              stroke="#E84A1A"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="240"
              strokeDashoffset={240 - (activeStop + 1) * 56}
              className="transition-all duration-700"
            />
            <circle cx="16" cy="66" r="5" fill="#141518" />
            <circle cx="110" cy="38" r="5" fill={activeStop >= 1 ? '#E84A1A' : '#141518'} />
            <circle cx="204" cy="20" r="6" fill={activeStop >= 3 ? '#E84A1A' : '#71717A'} />
          </svg>

          <p className="text-[10px] font-bold text-[#141518] truncate mt-1">
            Active: {DISPATCH_STOPS[activeStop].hub}
          </p>
          <p className="font-mono text-[8px] text-neutral-500">
            {DISPATCH_STOPS[activeStop].status} · ETA {DISPATCH_STOPS[activeStop].eta}
          </p>
        </div>

        {/* Scrolling Manifest */}
        <p className="mt-3 mb-1.5 font-mono text-[9px] text-neutral-500">
          {viewMode === 'route' ? 'Live Route Waypoints' : 'Full Dispatch Queue'}
        </p>
        <div className="flex-1 min-h-0 overflow-hidden relative">
          <div className={isAnimating ? 'hmart-phone-scroll space-y-2' : 'space-y-2'}>
            {stopRows.map((stop, idx) => {
              const isHighlighted = idx % DISPATCH_STOPS.length === activeStop;
              return (
                <div
                  key={`${stop.hub}-${idx}`}
                  className={`p-2.5 rounded-xl border transition-colors ${
                    isHighlighted
                      ? 'bg-[#141518] text-white border-[#141518]'
                      : 'bg-[#FAFAFB] text-[#141518] border-neutral-200'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-semibold truncate">{stop.hub}</span>
                    <span
                      className={`font-mono text-[8px] shrink-0 ${
                        isHighlighted ? 'text-[#E84A1A]' : 'text-neutral-500'
                      }`}
                    >
                      {stop.eta}
                    </span>
                  </div>
                  <p
                    className={`font-mono text-[8px] mt-0.5 ${
                      isHighlighted ? 'text-neutral-300' : 'text-neutral-500'
                    }`}
                  >
                    {stop.status}
                  </p>
                </div>
              );
            })}
          </div>
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-white to-transparent"
            aria-hidden="true"
          />
        </div>
      </div>
    </PhoneShell>
  );
}

export function MobileAppShowcase({ onNavigateSection }: MobileAppShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const inViewport = useInViewport(sectionRef, { threshold: 0.05, rootMargin: '120px 0px' });
  const [userPaused, setUserPaused] = useState(false);
  const [mobileSelected, setMobileSelected] = useState<PhoneConceptId>('video-editor');

  const isAnimating = inViewport && !userPaused;

  const activeMobileMeta =
    PHONE_META.find((item) => item.id === mobileSelected) ?? PHONE_META[0];

  return (
    <section
      ref={sectionRef}
      id="mobile-showcase"
      data-paused={isAnimating ? 'false' : 'true'}
      className="pt-20 lg:pt-28 pb-20 lg:pb-28 border-t border-neutral-200 bg-white overflow-x-clip"
    >
      <SectionScrollZoom>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 border-b border-neutral-200">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#E84A1A]">
              Product Previews · Interactive Mobile App Demonstrations
            </p>
            <SkewUpReveal>
              <h2
                className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#141518] mt-3 leading-[1.1]"
                style={{ textWrap: 'balance' }}
              >
                Native &amp; cross-platform mobile apps engineered for live responsiveness.
              </h2>
            </SkewUpReveal>
            <p className="text-[15px] text-neutral-600 leading-relaxed mt-4 max-w-2xl">
              Live interactive mobile product demonstrations illustrating our iOS and Android UI
              engineering across media creation, productivity, UK finance, and courier operations.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-wrap lg:justify-end items-center gap-3">
            <button
              type="button"
              onClick={() => setUserPaused((p) => !p)}
              aria-pressed={userPaused}
              className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-[#141518] bg-[#FAFAFB] border border-neutral-300 hover:border-[#141518] rounded-full transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E84A1A]"
            >
              {userPaused ? (
                <>
                  <Play className="w-3.5 h-3.5 text-[#E84A1A]" aria-hidden="true" />
                  <span>Resume Previews</span>
                </>
              ) : (
                <>
                  <Pause className="w-3.5 h-3.5 text-[#E84A1A]" aria-hidden="true" />
                  <span>Pause Previews</span>
                </>
              )}
            </button>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('contact');
              }}
              className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold text-white bg-[#E84A1A] hover:bg-[#D03E12] rounded-full transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141518]"
            >
              <span>Discuss a Mobile App</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Mobile Device Selector (< md only so screens remain large and readable) */}
        <div className="md:hidden pt-8 pb-4">
          <div
            className="grid grid-cols-2 gap-2 p-1.5 rounded-xl bg-[#F4F5F7] border border-neutral-200 mb-5"
            role="tablist"
            aria-label="Select Mobile Application Preview"
          >
            {PHONE_META.map((item) => {
              const active = mobileSelected === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMobileSelected(item.id)}
                  className={`px-3 py-2.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap truncate ${
                    active
                      ? 'bg-[#141518] text-white'
                      : 'text-neutral-600 hover:text-[#141518]'
                  }`}
                >
                  {item.tabLabel}
                </button>
              );
            })}
          </div>

          <div className="mb-4 px-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-display font-bold text-[#141518]">
                {activeMobileMeta.appTitle}
              </span>
              <span className="font-mono text-[10px] font-semibold text-[#E84A1A]">
                {activeMobileMeta.category}
              </span>
            </div>
            <p className="text-xs text-neutral-600 mt-1">{activeMobileMeta.previewSummary}</p>
          </div>

          <div className="pb-4">
            {mobileSelected === 'video-editor' && <VideoEditorPhone isAnimating={isAnimating} />}
            {mobileSelected === 'productivity' && <ProductivityPhone isAnimating={isAnimating} />}
            {mobileSelected === 'finance' && <FinancePhone isAnimating={isAnimating} />}
            {mobileSelected === 'utility' && <UtilityPhone isAnimating={isAnimating} />}
          </div>
        </div>

        {/* Tablet (md: 2x2) & Desktop (lg: 4 Smartphones Side-by-Side with deliberate DOWN / UP / DOWN / UP stagger and full frame visibility) */}
        <ScrollReveal variant="zoom-in" className="hidden md:block">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-5 items-center pt-10 pb-10">
            {/* Phone 1 — Slightly DOWN */}
            <ScrollParallax offsetPx={-6} className="lg:translate-y-5">
              <div className="mb-3 px-2">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-display font-bold text-[#141518]">
                    {PHONE_META[0].appTitle}
                  </span>
                  <span className="font-mono text-[10px] font-semibold text-[#E84A1A]">
                    {PHONE_META[0].category}
                  </span>
                </div>
                <p className="text-[11px] text-neutral-600 leading-snug mt-1">
                  {PHONE_META[0].previewSummary}
                </p>
              </div>
              <VideoEditorPhone isAnimating={isAnimating} />
            </ScrollParallax>

            {/* Phone 2 — Slightly UP */}
            <ScrollParallax offsetPx={6} className="lg:-translate-y-5">
              <div className="mb-3 px-2">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-display font-bold text-[#141518]">
                    {PHONE_META[1].appTitle}
                  </span>
                  <span className="font-mono text-[10px] font-semibold text-[#E84A1A]">
                    {PHONE_META[1].category}
                  </span>
                </div>
                <p className="text-[11px] text-neutral-600 leading-snug mt-1">
                  {PHONE_META[1].previewSummary}
                </p>
              </div>
              <ProductivityPhone isAnimating={isAnimating} />
            </ScrollParallax>

            {/* Phone 3 — Slightly DOWN */}
            <ScrollParallax offsetPx={-6} className="lg:translate-y-5">
              <div className="mb-3 px-2">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-display font-bold text-[#141518]">
                    {PHONE_META[2].appTitle}
                  </span>
                  <span className="font-mono text-[10px] font-semibold text-[#E84A1A]">
                    {PHONE_META[2].category}
                  </span>
                </div>
                <p className="text-[11px] text-neutral-600 leading-snug mt-1">
                  {PHONE_META[2].previewSummary}
                </p>
              </div>
              <FinancePhone isAnimating={isAnimating} />
            </ScrollParallax>

            {/* Phone 4 — Slightly UP */}
            <ScrollParallax offsetPx={6} className="lg:-translate-y-5">
              <div className="mb-3 px-2">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-display font-bold text-[#141518]">
                    {PHONE_META[3].appTitle}
                  </span>
                  <span className="font-mono text-[10px] font-semibold text-[#E84A1A]">
                    {PHONE_META[3].category}
                  </span>
                </div>
                <p className="text-[11px] text-neutral-600 leading-snug mt-1">
                  {PHONE_META[3].previewSummary}
                </p>
              </div>
              <UtilityPhone isAnimating={isAnimating} />
            </ScrollParallax>
          </div>
        </ScrollReveal>
      </div>
      </SectionScrollZoom>
    </section>
  );
}

export default MobileAppShowcase;
