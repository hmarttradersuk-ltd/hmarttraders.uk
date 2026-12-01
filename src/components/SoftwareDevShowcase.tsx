import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Columns2,
  Cpu,
  FileCode2,
  Film,
  FolderOpen,
  Layers,
  Pause,
  Play,
  RotateCcw,
  Sliders,
} from 'lucide-react';
import {
  ScrollReveal,
  SectionScrollZoom,
  SkewUpReveal,
  prefersReducedMotion,
  useInViewport,
} from './ScrollMotion';

interface SoftwareDevShowcaseProps {
  onNavigateSection: (sectionId: string) => void;
}

type StudioStage = 'coding' | 'building' | 'preview';

const CODE_FILES = [
  {
    name: 'timelineEngine.ts',
    path: 'src/studio/timelineEngine.ts',
    lines: [
      'export interface ClipSegment {',
      '  id: string;',
      '  label: string;',
      '  startFrame: number;',
      '  durationFrames: number;',
      "  track: 'video' | 'overlay' | 'audio';",
      '}',
      '',
      'export function computePlayheadTime(',
      '  frame: number,',
      '  fps = 60',
      '): string {',
      '  const secs = Math.floor(frame / fps);',
      '  const remFrames = frame % fps;',
      "  return `${String(secs).padStart(2, '0')}:${String(remFrames).padStart(2, '0')}`;",
      '}',
      '',
      'export function snapSegmentToGrid(',
      '  segment: ClipSegment,',
      '  snapFrames = 15',
      '): ClipSegment {',
      '  const aligned = Math.round(segment.startFrame / snapFrames) * snapFrames;',
      '  return { ...segment, startFrame: Math.max(0, aligned) };',
      '}',
    ],
  },
  {
    name: 'PreviewViewport.tsx',
    path: 'src/components/PreviewViewport.tsx',
    lines: [
      "import React from 'react';",
      "import { computePlayheadTime } from '../studio/timelineEngine';",
      '',
      'export function PreviewViewport({ frame, scale }: { frame: number; scale: number }) {',
      '  const timecode = computePlayheadTime(frame, 60);',
      '  return (',
      '    <div className="relative rounded-xl bg-neutral-950 overflow-hidden">',
      '      <div style={{ transform: `scale(${scale})` }}>',
      '        <CanvasFrame frame={frame} />',
      '      </div>',
      '      <span className="font-mono text-xs">{timecode}</span>',
      '    </div>',
      '  );',
      '}',
    ],
  },
  {
    name: 'exportPipeline.ts',
    path: 'src/workers/exportPipeline.ts',
    lines: [
      'export async function assembleRenderPlan(clips: number): Promise<string> {',
      "  if (clips <= 0) throw new Error('No active clips queued');",
      '  return `MP4 4K60 · ${clips} verified segments`;',
      '}',
    ],
  },
] as const;

const BUILD_STEPS = [
  'Checking TypeScript interfaces & timeline math (0 errors)',
  'Compiling React viewport & inspector controls',
  'Linking WebGL compositor & multi-track canvas',
  'Preparing production software preview',
] as const;

const STUDIO_CLIPS = [
  {
    id: 'c1',
    name: '01_Logistics_Aerial.mp4',
    duration: '00:12',
    palette: 'from-[#1F242F] via-[#171A22] to-[#2B1915]',
  },
  {
    id: 'c2',
    name: '02_Warehouse_Sort.mp4',
    duration: '00:08',
    palette: 'from-[#1B222C] via-[#13161B] to-[#1D2430]',
  },
  {
    id: 'c3',
    name: '03_Mobile_Fulfilment.mp4',
    duration: '00:15',
    palette: 'from-[#221D24] via-[#15171C] to-[#2E1A16]',
  },
] as const;

export function SoftwareDevShowcase({ onNavigateSection }: SoftwareDevShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const inViewport = useInViewport(sectionRef, { threshold: 0.2, rootMargin: '0px' });
  const prevInViewportRef = useRef<boolean>(false);

  const tabListRef = useRef<HTMLDivElement>(null);
  const splitButtonRef = useRef<HTMLButtonElement>(null);
  const replayButtonRef = useRef<HTMLButtonElement>(null);
  const [matchedControlHeight, setMatchedControlHeight] = useState<number | null>(null);

  const [stage, setStage] = useState<StudioStage>('coding');
  const [autoAdvance, setAutoAdvance] = useState(true);
  const [splitMode, setSplitMode] = useState(false);

  // Stage 1 coding typing state
  const [activeFileIdx, setActiveFileIdx] = useState(0);
  const [visibleLineCount, setVisibleLineCount] = useState(() =>
    prefersReducedMotion() ? CODE_FILES[0].lines.length : 14
  );

  // Stage 2 building progress state
  const [buildProgress, setBuildProgress] = useState(0);

  // Stage 3 product preview interactive state
  const [selectedClipId, setSelectedClipId] = useState<string>('c1');
  const [previewPlaying, setPreviewPlaying] = useState(true);
  const [scalePct, setScalePct] = useState(106);
  const [exposureLevel, setExposureLevel] = useState(100);
  const [speedLabel, setSpeedLabel] = useState<'1x' | '1.5x' | '2x'>('1x');
  const [aspect, setAspect] = useState<'16:9' | '9:16'>('16:9');
  const [exportConfirmed, setExportConfirmed] = useState(false);

  const activeFile = CODE_FILES[activeFileIdx] ?? CODE_FILES[0];
  const activeClip = STUDIO_CLIPS.find((c) => c.id === selectedClipId) ?? STUDIO_CLIPS[0];

  // Match stage switcher container height strictly to the actual rendered height of "Split Code + App"
  useEffect(() => {
    const syncControlHeight = () => {
      const splitHeight = splitButtonRef.current?.getBoundingClientRect().height ?? 0;
      const fallbackHeight = replayButtonRef.current?.getBoundingClientRect().height ?? 0;
      const measured = splitHeight > 0 ? splitHeight : fallbackHeight;
      if (measured > 0) {
        setMatchedControlHeight((prev) =>
          prev !== null && Math.abs(prev - measured) < 0.25 ? prev : measured
        );
      }
    };

    syncControlHeight();

    const ro =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(syncControlHeight) : null;
    if (ro) {
      if (splitButtonRef.current) ro.observe(splitButtonRef.current);
      if (replayButtonRef.current) ro.observe(replayButtonRef.current);
    }
    window.addEventListener('resize', syncControlHeight, { passive: true });
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', syncControlHeight);
    };
  }, [splitMode]);

  // Always start on Coding when section enters the viewport during auto-advance
  useEffect(() => {
    const wasVisible = prevInViewportRef.current;
    prevInViewportRef.current = inViewport;

    if (!wasVisible && inViewport && autoAdvance && !splitMode) {
      setActiveFileIdx(0);
      setVisibleLineCount(prefersReducedMotion() ? CODE_FILES[0].lines.length : 14);
      setBuildProgress(0);
      setStage('coding');
    }
  }, [inViewport, autoAdvance, splitMode]);

  // Coordinated Code -> Building -> Product Preview progression when in viewport
  useEffect(() => {
    if (!inViewport || !autoAdvance || splitMode || prefersReducedMotion()) return;

    if (stage === 'coding') {
      if (visibleLineCount < activeFile.lines.length) {
        const t = window.setTimeout(() => {
          setVisibleLineCount((prev) => prev + 1);
        }, 210);
        return () => window.clearTimeout(t);
      }
      const hold = window.setTimeout(() => {
        setBuildProgress(12);
        setStage('building');
      }, 1350);
      return () => window.clearTimeout(hold);
    }

    if (stage === 'building') {
      if (buildProgress < 100) {
        const t = window.setTimeout(() => {
          setBuildProgress((prev) => Math.min(100, prev + 14));
        }, 210);
        return () => window.clearTimeout(t);
      }
      const switchTimer = window.setTimeout(() => {
        setStage('preview');
      }, 650);
      return () => window.clearTimeout(switchTimer);
    }

    if (stage === 'preview') {
      const cycleBack = window.setTimeout(() => {
        setVisibleLineCount(14);
        setBuildProgress(0);
        setStage('coding');
      }, 7200);
      return () => window.clearTimeout(cycleBack);
    }
  }, [
    inViewport,
    autoAdvance,
    splitMode,
    stage,
    visibleLineCount,
    activeFile.lines.length,
    buildProgress,
  ]);

  const handleSelectStage = (next: StudioStage) => {
    setSplitMode(false);
    setAutoAdvance(false);
    setStage(next);
    if (next === 'coding') {
      setVisibleLineCount(activeFile.lines.length);
    }
    if (next === 'building') {
      setBuildProgress(100);
    }
  };

  const handleReplay = () => {
    setSplitMode(false);
    setActiveFileIdx(0);
    setVisibleLineCount(3);
    setBuildProgress(0);
    setAutoAdvance(true);
    setStage('coding');
  };

  const studioRunning = inViewport && previewPlaying;
  const showIdeStage = !splitMode && (stage === 'coding' || stage === 'building');
  const showPreviewStage = !splitMode && stage === 'preview';

  const renderIdePanel = (compactSplit: boolean) => (
    <div className="h-full flex flex-col bg-[#1B1D22]">
      {/* IDE Chrome Header */}
      <div className="shrink-0 px-5 py-2.5 bg-[#101114] border-b border-neutral-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="flex gap-1.5 shrink-0" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-700" />
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-700" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#E84A1A]" />
          </span>
          <span className="font-display text-xs font-bold text-white shrink-0">
            HMT Dev Studio AI
          </span>
          <span className="text-neutral-600 shrink-0" aria-hidden="true">
            ·
          </span>
          <span className="font-mono text-[11px] text-neutral-400 truncate">
            {activeFile.path}
          </span>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono shrink-0">
          {stage === 'building' && !compactSplit ? (
            <span className="text-[#E84A1A]">Compiling Modules · {buildProgress}%</span>
          ) : (
            <span className="text-neutral-300">Authoring TypeScript</span>
          )}
        </div>
      </div>

      {/* Main IDE Body (Expanded cleanly with zero scrollbars) */}
      <div className="relative flex-1 min-h-0 flex flex-col md:grid md:grid-cols-12 overflow-hidden">
        {/* File Explorer Sidebar (always visible in normal mode, hidden in compact split mode for legibility) */}
        {!compactSplit && (
          <div className="md:col-span-3 shrink-0 border-b md:border-b-0 md:border-r border-neutral-800 bg-[#15171B] p-3.5 sm:p-4 flex flex-col justify-between overflow-hidden">
            <div>
              <p className="flex items-center gap-2 text-[11px] font-semibold text-neutral-400 mb-3">
                <FolderOpen className="w-3.5 h-3.5 text-[#E84A1A]" aria-hidden="true" />
                <span>Workspace Files</span>
              </p>
              <div className="space-y-1">
                {CODE_FILES.map((file, idx) => {
                  const selected = activeFileIdx === idx;
                  return (
                    <button
                      key={file.name}
                      type="button"
                      onClick={() => {
                        setActiveFileIdx(idx);
                        setVisibleLineCount(file.lines.length);
                        setAutoAdvance(false);
                      }}
                      className={`w-full text-left px-2.5 py-2 rounded-md text-xs font-mono flex items-center gap-2 transition-colors ${
                        selected
                          ? 'bg-[#1F2229] text-white border border-neutral-700'
                          : 'text-neutral-400 hover:text-white hover:bg-neutral-800/60'
                      }`}
                    >
                      <FileCode2
                        className={`w-3.5 h-3.5 shrink-0 ${
                          selected ? 'text-[#E84A1A]' : 'text-neutral-400'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="truncate">{file.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-3 md:mt-6 pt-3 md:pt-4 border-t border-neutral-800 text-[11px] text-neutral-400 space-y-1">
              <p className="font-semibold text-neutral-200">Illustrative Concept</p>
              <p className="leading-relaxed">
                Visual demonstration of modular code structure compiling into a custom application
                interface.
              </p>
            </div>
          </div>
        )}

        {/* Syntax-Highlighted Editor (sized so all lines & sidebar fit with zero scrollbars) */}
        <div
          className={`${
            compactSplit ? 'md:col-span-12' : 'md:col-span-9'
          } flex-1 min-h-0 px-3.5 py-3.5 sm:px-6 sm:py-4 font-mono text-[11px] sm:text-xs leading-[1.45] overflow-hidden bg-[#181A20]`}
        >
          <div className="space-y-0.5">
            {activeFile.lines.map((line, lineIdx) => {
              const revealed = compactSplit || lineIdx < visibleLineCount;
              const isTypingLine =
                !compactSplit &&
                stage === 'coding' &&
                lineIdx === Math.max(0, visibleLineCount - 1);
              const hasKeyword =
                line.startsWith('export') ||
                line.startsWith('import') ||
                line.includes('interface') ||
                line.includes('function') ||
                line.includes('return');

              return (
                <div
                  key={lineIdx}
                  className={`flex items-start gap-3 sm:gap-4 px-2 py-[1px] rounded transition-opacity duration-200 ${
                    revealed ? 'opacity-100' : 'opacity-0 select-none'
                  } ${isTypingLine ? 'bg-white/[0.04]' : ''}`}
                >
                  <span className="w-5 sm:w-6 text-right text-neutral-500 select-none shrink-0 tabular-nums">
                    {lineIdx + 1}
                  </span>
                  <code
                    className={`min-w-0 whitespace-pre-wrap break-words ${
                      hasKeyword
                        ? 'text-[#FF9573]'
                        : line.includes('return') || line.includes('frame')
                        ? 'text-neutral-100'
                        : 'text-neutral-300'
                    }`}
                  >
                    {line || ' '}
                    {isTypingLine && (
                      <span
                        className="inline-block w-2 h-4 align-middle bg-[#E84A1A] ml-1"
                        aria-hidden="true"
                      />
                    )}
                  </code>
                </div>
              );
            })}
          </div>
        </div>

        {/* STAGE 2 OVERLAY: Build Verification & UI Assembly inside fixed-height parent */}
        {!compactSplit && (
          <div
            aria-hidden={stage !== 'building'}
            className={`absolute inset-0 bg-[#141518]/92 backdrop-blur-xs flex items-center justify-center p-6 transition-[opacity,transform] duration-300 ${
              stage === 'building'
                ? 'opacity-100 scale-100 pointer-events-auto'
                : 'opacity-0 scale-[0.985] pointer-events-none'
            }`}
          >
            <div className="w-full max-w-lg rounded-2xl bg-[#1B1D22] border border-neutral-700 p-6 sm:p-8 space-y-5 shadow-2xl">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <Cpu className="w-5 h-5 text-[#E84A1A]" aria-hidden="true" />
                  <span className="font-display text-base font-bold text-white">
                    Building Application Modules
                  </span>
                </div>
                <span className="font-mono text-sm font-bold tabular-nums text-[#E84A1A]">
                  {buildProgress}%
                </span>
              </div>

              <div className="h-2 rounded-full bg-neutral-800 overflow-hidden">
                <div
                  className="h-full bg-[#E84A1A] transition-[width] duration-200"
                  style={{ width: `${buildProgress}%` }}
                />
              </div>

              <ul className="space-y-2.5 pt-2">
                {BUILD_STEPS.map((label, idx) => {
                  const threshold = (idx + 1) * 24;
                  const done = buildProgress >= threshold;
                  return (
                    <li
                      key={label}
                      className={`flex items-center gap-2.5 text-xs font-mono transition-colors ${
                        done ? 'text-white' : 'text-neutral-400'
                      }`}
                    >
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 ${
                          done ? 'text-[#E84A1A]' : 'text-neutral-500'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{label}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const renderPreviewPanel = () => (
    <div className="h-full flex flex-col bg-[#181A20]">
      {/* Finished App Top Bar */}
      <div className="shrink-0 px-5 py-3 bg-[#101114] border-b border-neutral-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <Film className="w-4 h-4 text-[#E84A1A] shrink-0" aria-hidden="true" />
          <span className="font-display text-xs sm:text-sm font-bold text-white truncate">
            FrameCraft Studio — Illustrative Software Concept
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="inline-flex p-0.5 rounded-md bg-neutral-900 border border-neutral-800">
            {(['16:9', '9:16'] as const).map((ratio) => (
              <button
                key={ratio}
                type="button"
                onClick={() => setAspect(ratio)}
                className={`px-2 py-1 text-[11px] font-mono rounded ${
                  aspect === ratio
                    ? 'bg-[#E84A1A] text-white'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                {ratio}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setExportConfirmed(true);
              window.setTimeout(() => setExportConfirmed(false), 2600);
            }}
            className="px-3 py-1.5 text-[11px] font-semibold bg-[#E84A1A] hover:bg-[#D03E12] text-white rounded-md transition-colors whitespace-nowrap"
          >
            {exportConfirmed ? 'Export Queued' : 'Export Build'}
          </button>
        </div>
      </div>

      {/* Finished Software Workspace Grid */}
      <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-12 border-b border-neutral-800 overflow-y-auto md:overflow-hidden">
        {/* Media Library Bin */}
        <div className="md:col-span-3 border-b md:border-b-0 md:border-r border-neutral-800 bg-[#14161A] p-4 overflow-y-auto">
          <p className="flex items-center gap-1.5 text-[11px] font-semibold text-neutral-300 mb-3">
            <Layers className="w-3.5 h-3.5 text-[#E84A1A]" aria-hidden="true" />
            <span>Media Bin</span>
          </p>
          <div className="space-y-2">
            {STUDIO_CLIPS.map((clip) => {
              const active = selectedClipId === clip.id;
              return (
                <button
                  key={clip.id}
                  type="button"
                  onClick={() => setSelectedClipId(clip.id)}
                  className={`w-full text-left p-2.5 rounded-lg border transition-colors ${
                    active
                      ? 'bg-[#1F222A] border-[#E84A1A] text-white'
                      : 'bg-[#191B20] border-neutral-800 text-neutral-400 hover:text-white'
                  }`}
                >
                  <p className="font-mono text-[11px] font-medium truncate">{clip.name}</p>
                  <p className="font-mono text-[10px] text-neutral-400 mt-0.5">
                    {clip.duration} · H.265
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Center Video Preview Viewport */}
        <div className="md:col-span-6 p-4 sm:p-5 flex flex-col justify-between bg-[#101115]">
          <div className="flex-1 flex items-center justify-center min-h-[200px]">
            <div
              className={`rounded-xl border border-neutral-700 overflow-hidden bg-gradient-to-br ${activeClip.palette} transition-all duration-300 flex flex-col justify-between p-4 ${
                aspect === '16:9' ? 'w-full max-w-md h-44 sm:h-48' : 'w-36 h-48 sm:h-52'
              }`}
            >
              <div className="flex items-center justify-between text-[10px] font-mono text-neutral-300">
                <span className="truncate">{activeClip.name}</span>
                <span className="text-[#E84A1A]">{speedLabel}</span>
              </div>

              <div
                className="my-auto rounded-lg border border-white/15 bg-black/35 p-3 text-center transition-transform duration-300"
                style={{
                  transform: `scale(${(scalePct / 100).toFixed(2)})`,
                  filter: `brightness(${exposureLevel}%)`,
                }}
              >
                <p className="font-display text-sm font-bold text-white">
                  H Mart Traders Studio Preview
                </p>
                <p className="font-mono text-[10px] text-neutral-300 mt-1">
                  Scale {scalePct}% · Exp {exposureLevel}%
                </p>
              </div>

              <div className="flex items-center justify-between text-[10px] font-mono text-neutral-400">
                <span>60 fps Compositor</span>
                <span>{aspect}</span>
              </div>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-neutral-800 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setPreviewPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-neutral-800 hover:bg-[#E84A1A] rounded-md transition-colors"
            >
              {previewPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Pause Timeline</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Play Timeline</span>
                </>
              )}
            </button>
            <span className="font-mono text-[11px] text-neutral-400">Ready in UI</span>
          </div>
        </div>

        {/* Right Properties Inspector */}
        <div className="md:col-span-3 border-t md:border-t-0 md:border-l border-neutral-800 bg-[#14161A] p-4 space-y-4 overflow-y-auto">
          <p className="flex items-center gap-1.5 text-[11px] font-semibold text-neutral-300">
            <Sliders className="w-3.5 h-3.5 text-[#E84A1A]" aria-hidden="true" />
            <span>Inspector Controls</span>
          </p>

          <div>
            <div className="flex justify-between text-[11px] font-mono text-neutral-400 mb-1">
              <span>Viewport Scale</span>
              <span className="text-white tabular-nums">{scalePct}%</span>
            </div>
            <input
              type="range"
              min={90}
              max={120}
              value={scalePct}
              onChange={(e) => setScalePct(Number(e.target.value))}
              aria-label="Viewport Scale"
              className="w-full accent-[#E84A1A] cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-[11px] font-mono text-neutral-400 mb-1">
              <span>Exposure</span>
              <span className="text-white tabular-nums">{exposureLevel}%</span>
            </div>
            <input
              type="range"
              min={75}
              max={125}
              value={exposureLevel}
              onChange={(e) => setExposureLevel(Number(e.target.value))}
              aria-label="Exposure Level"
              className="w-full accent-[#E84A1A] cursor-pointer"
            />
          </div>

          <div>
            <p className="text-[11px] font-mono text-neutral-400 mb-1.5">Playback Speed</p>
            <div className="grid grid-cols-3 gap-1">
              {(['1x', '1.5x', '2x'] as const).map((sp) => (
                <button
                  key={sp}
                  type="button"
                  onClick={() => setSpeedLabel(sp)}
                  className={`py-1 text-[11px] font-mono rounded border transition-colors ${
                    speedLabel === sp
                      ? 'bg-[#E84A1A] text-white border-[#E84A1A]'
                      : 'bg-[#191B20] text-neutral-400 border-neutral-800 hover:text-white'
                  }`}
                >
                  {sp}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Multi-Track Editing Timeline */}
      <div className="shrink-0 p-3.5 sm:p-4 bg-[#121317] relative overflow-hidden">
        <div
          className="hmart-studio-playhead hidden sm:block absolute top-3 bottom-3 left-20 w-[2px] bg-[#E84A1A] z-10 pointer-events-none"
          aria-hidden="true"
        >
          <span className="block -ml-[4px] w-2.5 h-2.5 rounded-sm bg-[#E84A1A]" />
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] text-neutral-400 w-12 shrink-0">V1 Video</span>
            <div className="flex-1 grid grid-cols-3 gap-2 h-8">
              {STUDIO_CLIPS.map((clip) => (
                <button
                  key={clip.id}
                  type="button"
                  onClick={() => setSelectedClipId(clip.id)}
                  className={`rounded-md border px-2.5 text-left font-mono text-[10px] truncate transition-colors ${
                    selectedClipId === clip.id
                      ? 'bg-[#E84A1A]/25 border-[#E84A1A] text-white'
                      : 'bg-[#1B1D22] border-neutral-700 text-neutral-300'
                  }`}
                >
                  {clip.name}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] text-neutral-400 w-12 shrink-0">A1 Audio</span>
            <div className="flex-1 h-6 rounded-md bg-[#181A20] border border-neutral-800 px-3 flex items-end gap-1 py-1">
              {Array.from({ length: 32 }).map((_, i) => (
                <span
                  key={i}
                  className="hmart-wave-bar flex-1 bg-[#E84A1A]/75 rounded-t-[1px]"
                  style={{
                    height: `${4 + ((i * 7) % 11)}px`,
                    animationDelay: `${(i % 10) * 65}ms`,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <section
      ref={sectionRef}
      id="software-showcase"
      data-paused={studioRunning ? 'false' : 'true'}
      className="py-12 lg:py-16 border-t border-neutral-800 bg-[#141518] text-white overflow-x-clip"
    >
      <SectionScrollZoom>
        <div className="max-w-[1440px] 2xl:max-w-[1720px] mx-auto px-6 lg:px-8">
        {/* Top Editorial Header & Transformation Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-6 border-b border-neutral-800">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#E84A1A]">
              Software Product Demonstration · Code to Finished Application
            </p>
            <SkewUpReveal>
              <h2
                className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white mt-3 leading-[1.08]"
                style={{ textWrap: 'balance' }}
              >
                Architecture, structured code, and finished application interfaces.
              </h2>
            </SkewUpReveal>
            <p className="text-[15px] text-neutral-300 leading-relaxed mt-3 max-w-2xl">
              An interactive engineering demonstration inside{' '}
              <strong className="text-white">HMT Dev Studio AI</strong> showing modular TypeScript
              compilation into the <strong className="text-white">FrameCraft Studio</strong>{' '}
              application interface.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-wrap lg:justify-end items-center gap-2.5">
            {/* Stage Selector — matched dynamically to the exact rendered height of "Split Code + App" */}
            <div
              ref={tabListRef}
              className="inline-flex items-center p-[3px] rounded-lg bg-[#1B1D22] border border-neutral-800 box-border"
              role="tablist"
              aria-label="Software Engineering Stages"
              style={matchedControlHeight ? { height: `${matchedControlHeight}px` } : undefined}
            >
              {(
                [
                  { id: 'coding', label: '01. Coding' },
                  { id: 'building', label: '02. Building' },
                  { id: 'preview', label: '03. Product Preview' },
                ] as const
              ).map((item) => {
                const active = !splitMode && stage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSelectStage(item.id)}
                    className={`h-full inline-flex items-center px-3 py-0 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#E84A1A] text-white'
                        : 'text-neutral-300 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <button
              ref={splitButtonRef}
              type="button"
              onClick={() => setSplitMode((prev) => !prev)}
              aria-pressed={splitMode}
              className={`hidden lg:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap ${
                splitMode
                  ? 'bg-white text-[#141518] border-white'
                  : 'bg-[#1B1D22] text-neutral-300 border-neutral-700 hover:border-white hover:text-white'
              }`}
            >
              <Columns2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{splitMode ? 'Split View Active' : 'Split Code + App'}</span>
            </button>

            <button
              ref={replayButtonRef}
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#1B1D22] text-neutral-300 border border-neutral-700 hover:border-[#E84A1A] hover:text-white transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#E84A1A]" aria-hidden="true" />
              <span>Replay Sequence</span>
            </button>
          </div>
        </div>

        {/* Near-Full-Screen Balanced Transformation Frame (zero vertical layout shift & zero coding scrollbars) */}
        <ScrollReveal variant="zoom-in" className="mt-6">
          <div className="relative h-[860px] md:h-[628px] lg:h-[628px] rounded-2xl border border-neutral-800 bg-[#141518] overflow-hidden shadow-2xl">
            {/* Layer 1: Coding & Building Stage */}
            <div
              aria-hidden={!showIdeStage}
              className={`absolute inset-0 transition-[opacity,transform] duration-500 ease-out ${
                showIdeStage
                  ? 'opacity-100 translate-y-0 pointer-events-auto z-10'
                  : 'opacity-0 -translate-y-2 pointer-events-none z-0'
              }`}
            >
              {renderIdePanel(false)}
            </div>

            {/* Layer 2: Finished Desktop Software Product Preview */}
            <div
              aria-hidden={!showPreviewStage}
              className={`absolute inset-0 transition-[opacity,transform] duration-500 ease-out ${
                showPreviewStage
                  ? 'opacity-100 translate-y-0 pointer-events-auto z-10'
                  : 'opacity-0 translate-y-2 pointer-events-none z-0'
              }`}
            >
              {renderPreviewPanel()}
            </div>

            {/* Layer 3: Desktop Side-by-Side Split View (same locked frame height) */}
            <div
              aria-hidden={!splitMode}
              className={`absolute inset-0 transition-[opacity,transform] duration-500 ease-out ${
                splitMode
                  ? 'opacity-100 scale-100 pointer-events-auto z-20'
                  : 'opacity-0 scale-[0.985] pointer-events-none z-0'
              }`}
            >
              <div className="h-full grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-5 h-full border-b lg:border-b-0 lg:border-r border-neutral-800 overflow-hidden">
                  {renderIdePanel(true)}
                </div>
                <div className="lg:col-span-7 h-full overflow-hidden">{renderPreviewPanel()}</div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Bottom Summary Bar */}
        <div className="mt-5 pt-4 border-t border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-neutral-400">
          <div className="flex items-center gap-2">
            <Code2 className="w-4 h-4 text-[#E84A1A] shrink-0" aria-hidden="true" />
            <span>
              Interactive concept demonstrating our end-to-end engineering flow from code to
              custom desktop &amp; web software.
            </span>
          </div>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('contact');
            }}
            className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#E84A1A] transition-colors whitespace-nowrap"
          >
            <span>Commission Custom Software</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#E84A1A]" aria-hidden="true" />
          </a>
        </div>
      </div>
      </SectionScrollZoom>
    </section>
  );
}

export default SoftwareDevShowcase;
