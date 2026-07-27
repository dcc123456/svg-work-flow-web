import { useId } from "react";

import { cn } from "@site/src/utils/twUtils";

import SvgGlowFilter from "@site/src/utils/visual-effects/SvgGlowFilter";
import SvgBreathingGlowFilter from "@site/src/utils/visual-effects/SvgBreathingGlowFilter";

import DocumentParsingIcon from "./DocumentParsingIcon";
import AgenticSearchIcon from "./AgenticSearchIcon";
import KnowledgeCompilationIcon from "./KnowledgeCompilationIcon";
import HybridSearchIcon from "./HybridSearchIcon";
import { AiAgentsGlow, AiAgentsBlock, AiAgentsLogo } from "./AiAgentsIcon";

import {
  DASH_ARRAY,
  DASH_OFFSET_DURATION,
  DASH_PULSE_ARRAY,
} from "../constants";

// Connector paths extracted from relation/financial.svg (Lines 34/36/35/37).
// Each runs from a corner icon to the central aiagents block.
const PATH_DOC_PARSING =
  "M137.873 46.9004H182.428C187.795 46.9004 192.146 51.2513 192.146 56.6184V156.782C192.146 162.149 196.497 166.5 201.864 166.5H215";
const PATH_AGENTIC_SEARCH =
  "M413.473 44.2998H368.918C363.551 44.2998 359.2 48.6507 359.2 54.0178V154.182C359.2 159.549 354.849 163.9 349.482 163.9H335";
const PATH_KNOWLEDGE =
  "M137.873 308.2H182.428C187.795 308.2 192.146 303.849 192.146 298.482V176.218C192.146 170.851 196.497 166.5 201.864 166.5H215";
const PATH_HYBRID =
  "M413.473 305.6H368.918C363.551 305.6 359.2 301.249 359.2 295.882V173.618C359.2 168.251 354.849 163.9 349.482 163.9H335";

// Gradient stroke ids for connector paths (defined in <defs> below).
const GRAD_DOC_PARSING = "url(#gradDocParsingConnector)";
const GRAD_AGENTIC_SEARCH = "url(#gradAgenticSearchConnector)";
const GRAD_KNOWLEDGE = "url(#gradKnowledgeConnector)";
const GRAD_HYBRID = "url(#gradHybridConnector)";

const CONNECTOR_WIDTH = 1;

// Entrance timeline (seconds):
//   0.0s - 0.4s   center block (Rectangle 46) fades in
//   0.4s - 0.7s   rag-logo fades in
//   0.7s - 1.1s   background highlight (outer glow + breathing) fades in
//   1.1s - 1.6s   4 connector paths fade in
//   1.6s - 2.0s   corner icons fade in (immediately after paths)
//   2.0s           light pulse cycle begins (fade in at corner)
//   2.4s - 5.6s   pulse travels from corner to center (path end)
//   6.0s+          only the pulse keeps cycling; everything else stays visible
const T_BLOCK_FADE_DUR = 0.4;
const T_LOGO_FADE_START = 0.4;
const T_LOGO_FADE_DUR = 0.3;
const T_GLOW_FADE_START = 0.7;
const T_GLOW_FADE_DUR = 0.4;
const T_PATH_FADE_START = 1.1;
const T_PATH_FADE_DUR = 0.5;
const T_PATH_FLOW_START = T_PATH_FADE_START + T_PATH_FADE_DUR; // 1.6s
const T_ICON_FADE_START = T_PATH_FLOW_START; // 1.6s - icons appear right after paths
const T_ICON_FADE_DUR = 0.4;
const T_ICON_STAGGER = 0.05;
const T_PULSE_CYCLE_START = T_ICON_FADE_START + T_ICON_FADE_DUR; // 2.0s - pulse after icons
const T_PULSE_CYCLE_DUR = 4; // 4s per cycle (slower travel)
// Within each cycle (keyTimes 0;0.1;0.9;0.95;1):
//   0.00 - 0.40s   opacity 0 -> 1 (fade in at corner, dashoffset holds at 0%)
//   0.40 - 3.60s   opacity 1 (travel: dashoffset 0% -> 100% = corner -> center)
//   3.60 - 3.80s   opacity 1 -> 0 (fade out at center, dashoffset holds at 100%)
//   3.80 - 4.00s   opacity 0 (invisible reset: dashoffset 100% -> 0% back to corner)
// The invisible reset prevents the visible "jump" at the cycle boundary.
const T_PULSE_FADE_IN = 0.4;
const T_PULSE_TRAVEL = 3.2;

const PULSE_KEYTIMES = "0;0.1;0.9;0.95;1";
const PULSE_OPACITY_VALUES = "0;1;1;0;0";
// dashoffset 0% -> dash at path START (corner); 100% -> dash at path END (center).
// The final 0% resets the dash back to the corner while opacity is 0, so the
// next cycle starts seamlessly at the corner with no visible jump.
const PULSE_DASHOFFSET_VALUES = "0%;0%;100%;100%;0%";

export default function RelationAnimation({
  className,
  ...restProps
}: React.HTMLAttributes<HTMLDivElement>) {
  const id = useId();

  // Connector path ids (referenced via <use>).
  const mpathDocParsing = `${id}MpathDocParsing`;
  const mpathAgenticSearch = `${id}MpathAgenticSearch`;
  const mpathKnowledge = `${id}MpathKnowledge`;
  const mpathHybrid = `${id}MpathHybrid`;

  // Animation filter ids.
  const filterHardGlow = `${id}FilterHardGlow`;
  const filterBreathing = `${id}FilterBreathing`;

  const connectors = [
    { pathId: mpathDocParsing, d: PATH_DOC_PARSING, grad: GRAD_DOC_PARSING },
    {
      pathId: mpathAgenticSearch,
      d: PATH_AGENTIC_SEARCH,
      grad: GRAD_AGENTIC_SEARCH,
    },
    { pathId: mpathKnowledge, d: PATH_KNOWLEDGE, grad: GRAD_KNOWLEDGE },
    { pathId: mpathHybrid, d: PATH_HYBRID, grad: GRAD_HYBRID },
  ];

  const cornerIcons = [
    DocumentParsingIcon,
    AgenticSearchIcon,
    KnowledgeCompilationIcon,
    HybridSearchIcon,
  ];

  return (
    <div className={cn("ragflow-animation-root", className)} {...restProps}>
      <svg
        className="block size-full absolute inset-0 pointer-events-none"
        viewBox="0 0 526 482"
        preserveAspectRatio="xMidYMid meet"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      >
        <defs>
          {/* Connector stroke gradients (from the original financial.svg). */}
          <linearGradient
            id="gradDocParsingConnector"
            x1="139.818"
            y1="168.145"
            x2="305.36"
            y2="87.8064"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="#00BEB4" />
            <stop offset="0.768299" stop-color="#00BEB4" stop-opacity="0.472859" />
            <stop offset="1" stop-color="#00BEB4" stop-opacity="0" />
          </linearGradient>
          <linearGradient
            id="gradAgenticSearchConnector"
            x1="411.527"
            y1="165.544"
            x2="245.985"
            y2="85.2058"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="#00BEB4" />
            <stop offset="0.768299" stop-color="#00BEB4" stop-opacity="0.472859" />
            <stop offset="1" stop-color="#00BEB4" stop-opacity="0" />
          </linearGradient>
          <linearGradient
            id="gradKnowledgeConnector"
            x1="139.818"
            y1="164.552"
            x2="314.963"
            y2="236.294"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="#00BEB4" />
            <stop offset="0.768299" stop-color="#00BEB4" stop-opacity="0.472859" />
            <stop offset="1" stop-color="#00BEB4" stop-opacity="0" />
          </linearGradient>
          <linearGradient
            id="gradHybridConnector"
            x1="411.527"
            y1="161.951"
            x2="236.383"
            y2="233.693"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="#00BEB4" />
            <stop offset="0.768299" stop-color="#00BEB4" stop-opacity="0.472859" />
            <stop offset="1" stop-color="#00BEB4" stop-opacity="0" />
          </linearGradient>

          {/* Connector paths (defined once, reused for base + pulse layers). */}
          {connectors.map(({ pathId, d }) => (
            <path key={pathId} id={pathId} d={d} />
          ))}

          {/* Hard glow filter for traveling pulses. */}
          <SvgGlowFilter
            id={filterHardGlow}
            extrude="2"
            colorMatrix="
              0 0 0 0 1
              0 0 0 0 1
              0 0 0 0 1
              0 0 0 1 0"
          />

          {/* Breathing glow filter for the background highlight. */}
          <SvgBreathingGlowFilter id={filterBreathing} />
        </defs>

        {/* Background highlight: outer glow rect (Rectangle 44) wrapped in the
            breathing glow filter. Fades in AFTER the block + logo are visible. */}
        <g opacity={0} filter={`url(#${filterBreathing})`}>
          <AiAgentsGlow />
          <animate
            attributeName="opacity"
            values="0;1"
            dur={`${T_GLOW_FADE_DUR}s`}
            begin={`${T_GLOW_FADE_START}s`}
            fill="freeze"
          />
        </g>

        {/* Center block (Rectangle 46) - first element to appear. */}
        <g opacity={0}>
          <AiAgentsBlock />
          <animate
            attributeName="opacity"
            values="0;1"
            dur={`${T_BLOCK_FADE_DUR}s`}
            begin="0s"
            fill="freeze"
          />
        </g>

        {/* Logo inside the block - appears after the block. */}
        <g opacity={0}>
          <AiAgentsLogo />
          <animate
            attributeName="opacity"
            values="0;1"
            dur={`${T_LOGO_FADE_DUR}s`}
            begin={`${T_LOGO_FADE_START}s`}
            fill="freeze"
          />
        </g>

        {/* Base connectors: fade in, then start the slow flowing dashes. */}
        <g strokeWidth={CONNECTOR_WIDTH}>
          {connectors.map(({ pathId, grad }) => (
            <use
              key={`base-${pathId}`}
              href={`#${pathId}`}
              stroke={grad}
              strokeOpacity={0}
              // strokeDasharray={DASH_ARRAY}
            >
              <animate
                attributeName="stroke-opacity"
                values="0;0.5"
                dur={`${T_PATH_FADE_DUR}s`}
                begin={`${T_PATH_FADE_START}s`}
                fill="freeze"
              />
              <animate
                attributeName="stroke-dashoffset"
                values="0%;100%"
                dur={DASH_OFFSET_DURATION}
                begin={`${T_PATH_FLOW_START}s`}
                repeatCount="indefinite"
              />
            </use>
          ))}
        </g>

        {/* Traveling pulses: appear at the corners, travel to the center, then
            loop indefinitely. Direction is corner -> center (dashoffset 0% -> 100%),
            matching the original flow along the path data. After the entrance, only
            this pulse cycle repeats; all other elements stay visible via fill="freeze". */}
        <g
          strokeWidth={CONNECTOR_WIDTH}
          strokeDasharray={DASH_PULSE_ARRAY}
          filter={`url(#${filterHardGlow})`}
        >
          {connectors.map(({ pathId, grad }) => (
            <use
              key={`pulse-${pathId}`}
              href={`#${pathId}`}
              stroke={grad}
              opacity={0}
            >
              <animate
                attributeName="opacity"
                values={PULSE_OPACITY_VALUES}
                keyTimes={PULSE_KEYTIMES}
                dur={`${T_PULSE_CYCLE_DUR}s`}
                begin={`${T_PULSE_CYCLE_START}s`}
                repeatCount="indefinite"
              />
              <animate
                attributeName="stroke-dashoffset"
                values={PULSE_DASHOFFSET_VALUES}
                keyTimes={PULSE_KEYTIMES}
                dur={`${T_PULSE_CYCLE_DUR}s`}
                begin={`${T_PULSE_CYCLE_START}s`}
                repeatCount="indefinite"
              />
            </use>
          ))}
        </g>

        {/* Corner icons - fade in (staggered) immediately after paths appear,
            before the pulse starts. */}
        {cornerIcons.map((Icon, i) => (
          <g key={`icon-${i}`} opacity={0}>
            <Icon />
            <animate
              attributeName="opacity"
              values="0;1"
              dur={`${T_ICON_FADE_DUR}s`}
              begin={`${T_ICON_FADE_START + i * T_ICON_STAGGER}s`}
              fill="freeze"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
