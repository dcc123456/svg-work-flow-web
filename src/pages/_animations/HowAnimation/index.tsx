import { cn } from "@site/src/utils/twUtils";
import useReducedMotion from "@site/src/utils/useReducedMotion";
import SvgGlowFilter from "@site/src/utils/visual-effects/SvgGlowFilter";
import { Fragment, useId } from "react";
import { DASH_ARRAY, DASH_OFFSET_DURATION } from "../constants";
import SourceDocument from "./SourceDocument";
import PipelinePanel, {
  PANEL_DEFS,
  PANEL_H,
  PANEL_W,
  PANEL_X,
} from "./PipelinePanel";
import IndexNode from "./IndexNode";
import OutputTarget from "./OutputTarget";
import CogAnimation from "@site/src/components/CogAnimation";
import IconBox from "@site/src/components/IconBox";
import ParserData from "./ParserData";

// ─── Layout (viewBox 0 0 998 400) ───────────────────────────────────────────
//   Parser (x=250) ──> Template (x=410) ──> 5 panels (x=569) ──> Indexer (x=791) ──> AI agents (x=934)
const PARSER_X = 250;
const TEMPLATE_X = 410;
const PILL_RIGHT = 89; // pill width
const INDEXER_RIGHT_X = 791 + 72; // Indexer pill right edge (widened for "Indexer")

// ─── Timing (seconds) ───────────────────────────────────────────────────────
// Full left-to-right cycle:
//   Parser highlight -> Parser dot -> Template highlight ->
//   Template dots -> Panel highlights -> Panel dots ->
//   Indexer highlight -> Indexer dot -> Output highlight.
const PARSER_HIGHLIGHT_DURATION = 1.5;
const PARSER_DOT_DELAY = 0.8;
const PARSER_DOT_DURATION = 1.5; // straight Parser -> Template
const TEMPLATE_HIGHLIGHT_DURATION = 1.5;
const TEMPLATE_DOT_DELAY = 0.5;
const TEMPLATE_DOT_DURATION = 2.5; // Template -> panels (curved)
const PANEL_HIGHLIGHT_DURATION = 1.5;
const PANEL_DOT_DELAY = 0.5;
const PANEL_DOT_DURATION = 2.5; // panels -> Indexer
const INDEXER_HIGHLIGHT_DURATION = 1.5;
const INDEXER_DOT_DELAY = 0.5;
const INDEXER_DOT_DURATION = 2.0; // Indexer -> output
const OUTPUT_HIGHLIGHT_DURATION = 3.0;
const TAIL_PADDING = 1.5;

// Panel highlight stagger: outer panels (longer curved paths) light up a touch later.
const PANEL_HIGHLIGHT_STAGGER = 0.18;

// ─── Motion paths (all drawn left -> right) ──────────────────────────────────
// Stage 1: Parser right edge -> Template left edge (straight horizontal).
const PARSER_TO_TEMPLATE_PATH = `M${PARSER_X + PILL_RIGHT} 192 L${TEMPLATE_X} 192`;

// Stage 2: Template right edge (499,192) -> panel left edges (x=569), fanning out.
const TEMPLATE_TO_PANEL_PATHS: string[] = [
  "M590 48H528.491C515.236 48 504.491 58.7452 504.491 72V168C504.491 181.255 493.745 192 480.491 192H442",
  "M590 117H534.268C521.013 117 510.268 127.745 510.268 141V168C510.268 181.255 499.523 192 486.268 192H452",
  "M590 191H504.491",
  "M590 261H534.268C521.013 261 510.268 250.255 510.268 237V216C510.268 202.745 499.523 192 486.268 192H452",
  "M590 331H528.491C515.236 331 504.491 320.255 504.491 307V216C504.491 202.745 493.745 192 480.491 192H442",
];

// Stage 3: Panel right edges (725, y) -> Indexer left edge (791, 192), converging.
const PANEL_TO_INDEXER_PATHS: string[] = [
  "M720 48H775.566C782.193 48 787.566 53.3726 787.566 60V180C787.566 186.627 792.939 192 799.566 192H907",
  "M720 333H775.961C782.589 333 787.961 327.627 787.961 321V204C787.961 197.373 793.334 192 799.961 192H932",
];

// Stage 4: Indexer right edge -> Output card left edge (straight).
const INDEXER_TO_OUTPUT_PATH = `M${INDEXER_RIGHT_X} 192 L934 192`;

// ─── Visible connector paths ────────────────────────────────────────────────
// Dashed (flowing stroke offset) for the upstream legs, solid for the downstream legs.
// const DASHED_PATHS = [PARSER_TO_TEMPLATE_PATH, ...TEMPLATE_TO_PANEL_PATHS];
const DASHED_PATHS = [
  "M133 195L64 195",
  "M408 195L339 195",
  ...TEMPLATE_TO_PANEL_PATHS,
];
const SOLID_PATHS = [...PANEL_TO_INDEXER_PATHS];

function offsetBegin(base: string, offset: number): string {
  if (!base || base === "0s") return `${offset}s`;
  return `${base}+${offset}s`;
}

function HowAnimation({
  className,
  ...restProps
}: React.HTMLAttributes<HTMLDivElement>) {
  const shouldReduceMotion = useReducedMotion();
  const rawId = useId();
  const id = rawId.replace(/:/g, "");

  const shapeDot = `${id}ShapeDot`;
  const shapeSparkle = `${id}ShapeSparkle`;
  const filterGlow = `${id}FilterGlow`;
  const gradientLine = `${id}GradientLine`;

  // Hidden motion path IDs.
  const mpathParserToTemplate = `${id}ParserToTemplate`;
  const mpathTemplateToPanel = TEMPLATE_TO_PANEL_PATHS.map(
    (_, i) => `${id}TemplateToPanel${i}`,
  );
  const mpathPanelToIndexer = PANEL_TO_INDEXER_PATHS.map(
    (_, i) => `${id}PanelToIndexer${i}`,
  );
  const mpathIndexerToOutput = `${id}IndexerToOutput`;

  // ─── Stage timing chain ───────────────────────────────────────────────────
  // Stage 0: Parser highlights at 0s.
  const parserHighlightBegin = "0s";
  // Stage 1: Parser dot travels to Template.
  const parserDotBegin = offsetBegin(parserHighlightBegin, PARSER_DOT_DELAY);
  const parserDotEndRef = `${id}ParserDot.end`;
  // Stage 2: Template highlights when parser dot arrives.
  const templateHighlightBegin = parserDotEndRef;
  const templateDotBegin = offsetBegin(
    templateHighlightBegin,
    TEMPLATE_DOT_DELAY,
  );
  const templateDotEndRef = `${id}TemplateDot0.end`;
  // Stage 3: Panels highlight (staggered) when template dots arrive.
  const panelHighlightBegins = PANEL_DEFS.map((_, i) =>
    offsetBegin(
      templateDotEndRef,
      Math.abs(PANEL_DEFS[i].y + PANEL_H / 2 - 192) < 4
        ? 0
        : PANEL_HIGHLIGHT_STAGGER * (2 - Math.abs(2 - i)),
    ),
  );
  // Stage 4: Panel dots travel to Indexer.
  const firstPanelDotEndRef = `${id}PanelDot0.end`;
  // Stage 5: Indexer highlights when panel dots arrive.
  const indexerHighlightBegin = firstPanelDotEndRef;
  const indexerDotBegin = offsetBegin(indexerHighlightBegin, INDEXER_DOT_DELAY);
  const indexerDotEndRef = `${id}IndexerDot.end`;
  // Stage 6: Output highlights when indexer dot arrives.
  const outputHighlightBegin = indexerDotEndRef;

  return (
    <div
      className={cn("ragflow-animation-root relative", className)}
      {...restProps}
    >
      <svg
        className="absolute inset-0 size-full pointer-events-none"
        viewBox="0 0 998 400"
        preserveAspectRatio="xMidYMid meet"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <defs>
          {/* Hidden motion paths for traveling dots (left -> right). */}
          <path id={mpathParserToTemplate} d={PARSER_TO_TEMPLATE_PATH} />
          {TEMPLATE_TO_PANEL_PATHS.map((d, i) => (
            <path
              key={mpathTemplateToPanel[i]}
              id={mpathTemplateToPanel[i]}
              d={d}
            />
          ))}
          {PANEL_TO_INDEXER_PATHS.map((d, i) => (
            <path
              key={mpathPanelToIndexer[i]}
              id={mpathPanelToIndexer[i]}
              d={d}
            />
          ))}
          <path id={mpathIndexerToOutput} d={INDEXER_TO_OUTPUT_PATH} />

          {/* Reusable traveling dot. */}
          <circle
            id={shapeDot}
            cx="0"
            cy="0"
            r="3"
            filter={`url(#${filterGlow})`}
          />

          {/* Reusable sparkle (used for the final leg into the output). */}
          <path
            id={shapeSparkle}
            d="M0 -9 C1 -2 2 -1 9 0 C2 1 1 2 0 9 C-1 2 -2 1 -9 0 C-2 -1 -1 -2 0 -9 Z"
            filter={`url(#${filterGlow})`}
          />

          {/* Horizontal line gradient (fades in from the left edge). */}
          <linearGradient
            id={gradientLine}
            x1="0"
            y1="0"
            x2="998"
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#00BEB4" stopOpacity="0" />
            <stop offset="0.2" stopColor="#00BEB4" />
            <stop offset="1" stopColor="#00BEB4" />
          </linearGradient>

          <SvgGlowFilter id={filterGlow} />
        </defs>

        {/* Dashed connectors (Parser -> Template, Template -> panels). */}
        {DASHED_PATHS.map((d, i) => (
          <path
            key={`dashed-${i}`}
            d={d}
            stroke={`url(#${gradientLine})`}
            strokeWidth="1"
            strokeDasharray={DASH_ARRAY}
            opacity={0.85}
          >
            <animate
              attributeName="stroke-dashoffset"
              values="100%; 0%"
              dur={DASH_OFFSET_DURATION}
              repeatCount="indefinite"
            />
          </path>
        ))}

        {/* Solid connectors (panels -> Indexer -> output). */}
        {SOLID_PATHS.map((d, i) => (
          <path
            key={`solid-${i}`}
            d={d}
            stroke={`url(#${gradientLine})`}
            strokeWidth="1"
            opacity={0.85}
          />
        ))}
        <g transform="translate(130, 75) scale(1)">
          <ParserData begin={"0s"} />
        </g>
        {/* Parser animation (was "Parser").  */}
        <g transform="translate(30, 195) scale(0.6)">
          <IconBox
            background="rgba(var(--ragflow-text-secondary), 0.1)"
            textColor={{ from: "#fff", to: "#888" }}
            gradientDirection="vertical"
            box={{ x: -55, y: -55, w: 110, h: 110 }}
            text="Parser"
            textSize={24}
            textOffset={32}
          >
            <CogAnimation
              bodyColor={{ from: "#fff", to: "#999" }}
              innerColor={{
                from: "rgba(var(--ragflow-color-primary), 0.8)",
                to: "rgba(var(--ragflow-color-primary), 0.5)",
              }}
              begin="2s"
            />
          </IconBox>
        </g>

        {/* Template distributor pill (was "Document"). */}
        <SourceDocument
          x={TEMPLATE_X}
          name="Template"
          icon="template"
          beginRef={!shouldReduceMotion ? templateHighlightBegin : undefined}
        />

        {/* Five pipeline panels (Page / Agent / Mind / Tree / Data). */}
        {PANEL_DEFS.map((panel, i) => (
          <PipelinePanel
            key={panel.name}
            y={panel.y}
            name={panel.name}
            icon={panel.icon}
            beginRef={!shouldReduceMotion ? panelHighlightBegins[i] : undefined}
            highlightDuration={PANEL_HIGHLIGHT_DURATION}
          />
        ))}

        {/* Indexer node (was "Index"). */}
        <IndexNode
          beginRef={!shouldReduceMotion ? indexerHighlightBegin : undefined}
        />

        {/* Output target: AI agents card. */}
        <OutputTarget
          beginRef={!shouldReduceMotion ? outputHighlightBegin : undefined}
        />

        {/* Traveling dots - skipped when prefers-reduced-motion. */}
        {!shouldReduceMotion && (
          <>
            {/* Stage 1: Parser -> Template (single dot). */}
            <use href={`#${shapeDot}`} fill="#42FFA4" opacity="0">
              <animate
                attributeName="opacity"
                values="0;1;1;0"
                keyTimes="0;0.1;0.9;1"
                dur={PARSER_DOT_DURATION}
                begin={parserDotBegin}
                repeatCount="1"
              />
              <animateMotion
                id={`${id}ParserDot`}
                dur={PARSER_DOT_DURATION}
                begin={parserDotBegin}
                repeatCount="1"
              >
                <mpath href={`#${mpathParserToTemplate}`} />
              </animateMotion>
            </use>

            {/* Stage 2: Template -> panels (5 dots, all start together). */}
            {PANEL_DEFS.map((_, i) => (
              <use
                key={`template-dot-${i}`}
                href={`#${shapeDot}`}
                fill="#42FFA4"
                opacity="0"
              >
                <animate
                  attributeName="opacity"
                  values="0;1;1;0"
                  keyTimes="0;0.1;0.9;1"
                  dur={TEMPLATE_DOT_DURATION}
                  begin={templateDotBegin}
                  repeatCount="1"
                />
                <animateMotion
                  id={`${id}TemplateDot${i}`}
                  dur={TEMPLATE_DOT_DURATION}
                  begin={templateDotBegin}
                  repeatCount="1"
                >
                  <mpath href={`#${mpathTemplateToPanel[i]}`} />
                </animateMotion>
              </use>
            ))}

            {/* Stage 3: panels -> Indexer (5 dots, staggered start after panel highlight). */}
            {PANEL_DEFS.map((_, i) => {
              const panelDotBegin = offsetBegin(
                panelHighlightBegins[i],
                PANEL_DOT_DELAY,
              );
              return (
                <Fragment key={`panel-dot-${i}`}>
                  <use href={`#${shapeDot}`} fill="#00BEB4" opacity="0">
                    <animate
                      attributeName="opacity"
                      values="0;1;1;0"
                      keyTimes="0;0.1;0.9;1"
                      dur={PANEL_DOT_DURATION}
                      begin={panelDotBegin}
                      repeatCount="1"
                    />
                    <animateMotion
                      id={`${id}PanelDot${i}`}
                      dur={PANEL_DOT_DURATION}
                      begin={panelDotBegin}
                      repeatCount="1"
                    >
                      <mpath href={`#${mpathPanelToIndexer[i]}`} />
                    </animateMotion>
                  </use>
                </Fragment>
              );
            })}

            {/* Stage 4: Indexer -> output (single sparkle dot). */}
            <use href={`#${shapeSparkle}`} fill="#42FFA4" opacity="0">
              <animate
                attributeName="opacity"
                values="0;1;1;0"
                keyTimes="0;0.1;0.9;1"
                dur={INDEXER_DOT_DURATION}
                begin={indexerDotBegin}
                repeatCount="1"
              />
              <animateMotion
                id={`${id}IndexerDot`}
                dur={INDEXER_DOT_DURATION}
                begin={indexerDotBegin}
                repeatCount="1"
              >
                <mpath href={`#${mpathIndexerToOutput}`} />
              </animateMotion>
            </use>
          </>
        )}
      </svg>
    </div>
  );
}

export default HowAnimation;
