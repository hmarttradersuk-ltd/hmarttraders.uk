import React from 'react';
import type { ArchitectureLayerId } from './hero/heroSlidesData';

interface HeroArchitectureDiagramProps {
  activeLayer: ArchitectureLayerId;
  activeServiceIndex: string;
  activeServiceName: string;
  isPaused: boolean;
}

const ACTIVE_COLOR = '#E84A1A';
const IDLE_STROKE = 'rgba(255, 255, 255, 0.14)';

export function HeroArchitectureDiagram({
  activeLayer,
  activeServiceIndex,
  activeServiceName,
  isPaused,
}: HeroArchitectureDiagramProps) {
  const isEdge = activeLayer === 'edge';
  const isCore = activeLayer === 'core';
  const isApi = activeLayer === 'api';
  const isCommerce = activeLayer === 'commerce';
  const isAutomation = activeLayer === 'automation';

  const busEdgeCore = isEdge || isCore;
  const busCoreApi = isCore || isApi;
  const busCoreCommerce = isCore || isCommerce;
  const busCoreAutomation = isCore || isAutomation;
  const busEdgeApi = isEdge || isApi;
  const busEdgeCommerce = isEdge || isCommerce;
  const busApiAutomation = isApi || isAutomation;
  const busCommerceAutomation = isCommerce || isAutomation;

  return (
    <div
      data-paused={isPaused ? 'true' : 'false'}
      className="relative rounded-2xl border border-white/10 bg-[#101217]/90 p-3.5 sm:p-4 overflow-hidden"
    >
      {/* Top Technical Schematic Bar */}
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 pb-2.5 border-b border-white/10 text-[11px] font-mono">
        <span className="text-neutral-400 uppercase tracking-wider min-w-0 break-words">
          System Architecture · Blueprint
        </span>
        <span className="text-[#E84A1A] tabular-nums shrink-0">
          {activeServiceIndex} · {activeServiceName}
        </span>
      </div>

      {/* Orthogonal Animated SVG Architecture Schematic */}
      <div className="mt-2 relative">
        <svg
          viewBox="0 0 560 390"
          className="w-full h-auto block select-none"
          role="img"
          aria-label={`Interactive system architecture diagram highlighting ${activeServiceName}`}
        >
          {/* Technical corner brackets */}
          <path d="M8 22 V8 H22" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
          <path d="M538 8 H552 V22" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
          <path d="M8 368 V382 H22" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
          <path
            d="M538 382 H552 V368"
            fill="none"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1.2"
          />

          {/* Coordinate labels */}
          <text x="20" y="24" fill="rgba(255,255,255,0.28)" fontSize="9" fontFamily="monospace">
            X-00 // TOPOLOGY
          </text>
          <text
            x="540"
            y="378"
            textAnchor="end"
            fill="rgba(255,255,255,0.28)"
            fontSize="9"
            fontFamily="monospace"
          >
            SYNC // REAL-TIME BUS
          </text>

          {/* Outer Base Hairline Buses */}
          <path d="M190 55 H91 V168" fill="none" stroke={IDLE_STROKE} strokeWidth="1.25" />
          <path d="M370 55 H469 V168" fill="none" stroke={IDLE_STROKE} strokeWidth="1.25" />
          <path d="M91 222 V331 H186" fill="none" stroke={IDLE_STROKE} strokeWidth="1.25" />
          <path d="M469 222 V331 H374" fill="none" stroke={IDLE_STROKE} strokeWidth="1.25" />
          <line x1="280" y1="80" x2="280" y2="164" stroke={IDLE_STROKE} strokeWidth="1.25" />
          <line x1="206" y1="195" x2="164" y2="195" stroke={IDLE_STROKE} strokeWidth="1.25" />
          <line x1="354" y1="195" x2="396" y2="195" stroke={IDLE_STROKE} strokeWidth="1.25" />
          <line x1="280" y1="226" x2="280" y2="306" stroke={IDLE_STROKE} strokeWidth="1.25" />

          {/* Active Illuminated Signal Paths */}
          {busEdgeApi && (
            <path
              d="M190 55 H91 V168"
              fill="none"
              stroke={ACTIVE_COLOR}
              strokeWidth="1.75"
              className="hmart-svg-flow-line"
            />
          )}
          {busEdgeCommerce && (
            <path
              d="M370 55 H469 V168"
              fill="none"
              stroke={ACTIVE_COLOR}
              strokeWidth="1.75"
              className="hmart-svg-flow-line"
            />
          )}
          {busApiAutomation && (
            <path
              d="M91 222 V331 H186"
              fill="none"
              stroke={ACTIVE_COLOR}
              strokeWidth="1.75"
              className="hmart-svg-flow-line"
            />
          )}
          {busCommerceAutomation && (
            <path
              d="M469 222 V331 H374"
              fill="none"
              stroke={ACTIVE_COLOR}
              strokeWidth="1.75"
              className="hmart-svg-flow-line"
            />
          )}
          {busEdgeCore && (
            <line
              x1="280"
              y1="80"
              x2="280"
              y2="164"
              stroke={ACTIVE_COLOR}
              strokeWidth="1.8"
              className="hmart-svg-flow-line"
            />
          )}
          {busCoreApi && (
            <line
              x1="206"
              y1="195"
              x2="164"
              y2="195"
              stroke={ACTIVE_COLOR}
              strokeWidth="1.8"
              className="hmart-svg-flow-line"
            />
          )}
          {busCoreCommerce && (
            <line
              x1="354"
              y1="195"
              x2="396"
              y2="195"
              stroke={ACTIVE_COLOR}
              strokeWidth="1.8"
              className="hmart-svg-flow-line"
            />
          )}
          {busCoreAutomation && (
            <line
              x1="280"
              y1="226"
              x2="280"
              y2="306"
              stroke={ACTIVE_COLOR}
              strokeWidth="1.8"
              className="hmart-svg-flow-line"
            />
          )}

          {/* Junction Dots */}
          {[
            [91, 55],
            [469, 55],
            [91, 331],
            [469, 331],
            [280, 122],
          ].map(([cx, cy], idx) => (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r="2.5"
              fill="#14171F"
              stroke="rgba(255,255,255,0.35)"
              strokeWidth="1"
            />
          ))}

          {/* NODE 1: CLIENT EDGE (Top) */}
          <g transform="translate(190, 30)">
            {isEdge && (
              <rect
                x="-4"
                y="-4"
                width="188"
                height="58"
                rx="11"
                fill="none"
                stroke={ACTIVE_COLOR}
                strokeOpacity="0.45"
                strokeWidth="1.2"
                className="hmart-node-halo"
              />
            )}
            <rect
              width="180"
              height="50"
              rx="8"
              fill={isEdge ? '#1A1D26' : '#14171F'}
              stroke={isEdge ? ACTIVE_COLOR : 'rgba(255,255,255,0.16)'}
              strokeWidth={isEdge ? '1.6' : '1'}
            />
            <text
              x="90"
              y="22"
              textAnchor="middle"
              fill={isEdge ? ACTIVE_COLOR : '#9CA3AF'}
              fontSize="9"
              fontFamily="monospace"
            >
              LAYER 01 · CLIENT EDGE
            </text>
            <text
              x="90"
              y="38"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="12"
              fontWeight="700"
            >
              Web &amp; Mobile Apps
            </text>
          </g>

          {/* NODE 2: API & PLUGINS (Left) */}
          <g transform="translate(18, 168)">
            {isApi && (
              <rect
                x="-4"
                y="-4"
                width="154"
                height="62"
                rx="11"
                fill="none"
                stroke={ACTIVE_COLOR}
                strokeOpacity="0.45"
                strokeWidth="1.2"
                className="hmart-node-halo"
              />
            )}
            <rect
              width="146"
              height="54"
              rx="8"
              fill={isApi ? '#1A1D26' : '#14171F'}
              stroke={isApi ? ACTIVE_COLOR : 'rgba(255,255,255,0.16)'}
              strokeWidth={isApi ? '1.6' : '1'}
            />
            <text
              x="73"
              y="22"
              textAnchor="middle"
              fill={isApi ? ACTIVE_COLOR : '#9CA3AF'}
              fontSize="9"
              fontFamily="monospace"
            >
              LAYER 02 · APIS
            </text>
            <text
              x="73"
              y="40"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="11.5"
              fontWeight="700"
            >
              Plugins &amp; Bridges
            </text>
          </g>

          {/* NODE 3: ENGINEERING CORE (Center) */}
          <g transform="translate(206, 164)">
            {isCore && (
              <rect
                x="-5"
                y="-5"
                width="158"
                height="72"
                rx="13"
                fill="none"
                stroke={ACTIVE_COLOR}
                strokeOpacity="0.55"
                strokeWidth="1.4"
                className="hmart-node-halo"
              />
            )}
            <rect
              width="148"
              height="62"
              rx="10"
              fill={isCore ? '#201818' : '#161922'}
              stroke={isCore ? ACTIVE_COLOR : 'rgba(255,255,255,0.24)'}
              strokeWidth={isCore ? '1.8' : '1.2'}
            />
            <text
              x="74"
              y="25"
              textAnchor="middle"
              fill={isCore ? ACTIVE_COLOR : '#D1D5DB'}
              fontSize="9"
              fontFamily="monospace"
            >
              CORE ARCHITECTURE
            </text>
            <text
              x="74"
              y="44"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="12.5"
              fontWeight="800"
            >
              Software Engine
            </text>
          </g>

          {/* NODE 4: COMMERCE ENGINE (Right) */}
          <g transform="translate(396, 168)">
            {isCommerce && (
              <rect
                x="-4"
                y="-4"
                width="154"
                height="62"
                rx="11"
                fill="none"
                stroke={ACTIVE_COLOR}
                strokeOpacity="0.45"
                strokeWidth="1.2"
                className="hmart-node-halo"
              />
            )}
            <rect
              width="146"
              height="54"
              rx="8"
              fill={isCommerce ? '#1A1D26' : '#14171F'}
              stroke={isCommerce ? ACTIVE_COLOR : 'rgba(255,255,255,0.16)'}
              strokeWidth={isCommerce ? '1.6' : '1'}
            />
            <text
              x="73"
              y="22"
              textAnchor="middle"
              fill={isCommerce ? ACTIVE_COLOR : '#9CA3AF'}
              fontSize="9"
              fontFamily="monospace"
            >
              LAYER 03 · COMMERCE
            </text>
            <text
              x="73"
              y="40"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="11.5"
              fontWeight="700"
            >
              Storefronts &amp; VAT
            </text>
          </g>

          {/* NODE 5: AUTOMATION BUS (Bottom) */}
          <g transform="translate(186, 306)">
            {isAutomation && (
              <rect
                x="-4"
                y="-4"
                width="196"
                height="58"
                rx="11"
                fill="none"
                stroke={ACTIVE_COLOR}
                strokeOpacity="0.45"
                strokeWidth="1.2"
                className="hmart-node-halo"
              />
            )}
            <rect
              width="188"
              height="50"
              rx="8"
              fill={isAutomation ? '#1A1D26' : '#14171F'}
              stroke={isAutomation ? ACTIVE_COLOR : 'rgba(255,255,255,0.16)'}
              strokeWidth={isAutomation ? '1.6' : '1'}
            />
            <text
              x="94"
              y="22"
              textAnchor="middle"
              fill={isAutomation ? ACTIVE_COLOR : '#9CA3AF'}
              fontSize="9"
              fontFamily="monospace"
            >
              LAYER 04 · OPERATIONS
            </text>
            <text
              x="94"
              y="38"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="12"
              fontWeight="700"
            >
              Supply &amp; Automation
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
}
