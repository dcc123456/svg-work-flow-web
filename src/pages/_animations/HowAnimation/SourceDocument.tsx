import { useId } from "react";
import useReducedMotion from "@site/src/utils/useReducedMotion";
import SvgGlowFilter from "@site/src/utils/visual-effects/SvgGlowFilter";
import useCssVar from "@site/src/utils/useCssVar";

// Pill geometry. `x` is configurable so the same component renders both the
// leftmost Parser pill and the Template distributor pill.
const PILL_Y = 180;
const PILL_W = 89;
const PILL_H = 24;
const PILL_RX = 12;
const GLOW_PAD = 4;

export type FlowPillIcon = "parser" | "template";

interface Props {
  /** Pill left edge x (default 410 - the Template position). */
  x?: number;
  /** Label text (default "Template"). */
  name?: string;
  /** Icon variant (default "template"). */
  icon?: FlowPillIcon;
  /** SMIL begin reference - highlight fires when this triggers (default: "0s"). */
  beginRef?: string;
}

// Small line-art glyphs drawn in a ~14x14 box, centered on (7, 0).
// Colored via currentColor through the parent <g fill="...">.
function PillGlyph({ icon }: { icon: FlowPillIcon }) {
  switch (icon) {
    case "parser":
      // Code-brackets motif (parse / extract).
      return (
        <g>
          <path
            d="M2 -5 L-1 0 L2 5"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.4}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 -5 L15 0 L12 5"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.4}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1={5}
            y1={3}
            x2={9}
            y2={-3}
            stroke="currentColor"
            strokeWidth={1.4}
            strokeLinecap="round"
          />
        </g>
      );
    case "template":
      // Layout-grid motif (template / chunking layout).
      return (
        <g>
          <rect
            x={0}
            y={-5}
            width={14}
            height={10}
            rx={1}
            fill="currentColor"
            fillOpacity={0.12}
            stroke="currentColor"
            strokeWidth={1.1}
          />
          <line
            x1={0}
            y1={-1.5}
            x2={14}
            y2={-1.5}
            stroke="currentColor"
            strokeWidth={1}
            opacity={0.7}
          />
          <line
            x1={5}
            y1={-1.5}
            x2={5}
            y2={5}
            stroke="currentColor"
            strokeWidth={1}
            opacity={0.7}
          />
        </g>
      );
    default:
      return null;
  }
}

// A flow pill: blurred glow + dark inner rect + icon + label.
// Used for the leftmost Parser source and the Template distributor.
export default function SourceDocument({
  x = 410,
  name = "Template",
  icon = "template",
  beginRef = "0s",
}: Props) {
  const rawId = useId();
  const id = rawId.replace(/:/g, "");
  const reduced = useReducedMotion();
  // SMIL <animate> values don't resolve var(), so read it in JS.
  const bgChannels = useCssVar("--ragflow-bg-standard", "22, 22, 24");

  const filterGlow = `${id}SrcGlow`;
  const filterBgGlow = `${id}SrcBgGlow`;
  const gradPill = `${id}SrcPill`;
  const gradFill = `${id}SrcFill`;
  const gradText = `${id}SrcText`;

  const activated = reduced || beginRef !== "0s";

  return (
    <g opacity={1}>
      {/* {!reduced && activated && (
        <>
           <animate
            attributeName="opacity"
            values="0.35;1;1;0.35"
            keyTimes="0;0.15;0.85;1"
            dur="2.5s"
            begin={beginRef}
            repeatCount="1"
            fill="freeze"
          <animate
            attributeName="fill"
            values="red;green;blue;red"
            keyTimes="0;0.33;0.66;1"
            dur="2.5s"
            begin={beginRef}
            repeatCount="1"
            fill="freeze"
          />
        </>
      )} */}
      <defs>
        <SvgGlowFilter id={filterGlow} stdDeviation={2} extrude={0} />
        <filter
          id={filterBgGlow}
          x="-100%"
          y="-100%"
          width="300%"
          height="300%"
          filterUnits="objectBoundingBox"
          primitiveUnits="userSpaceOnUse"
        >
          <feGaussianBlur stdDeviation={6} />
        </filter>
        <linearGradient
          id={gradPill}
          x1={x}
          y1={PILL_Y}
          x2={x}
          y2={PILL_Y + PILL_H}
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#42B6FF" />
          <stop offset={1} stopColor="#00E8AA" />
        </linearGradient>
        <linearGradient id={gradText} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#01BEB4" />
          <stop offset={1} stopColor="#42FFA4" />
        </linearGradient>

        <linearGradient
          id={gradFill}
          x1="792.906"
          y1="191.164"
          x2="846.422"
          y2="192.028"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#01BEB4" />
          <stop offset="1" stop-color="#42FFA4" />
        </linearGradient>
      </defs>

      {/* Blurred glow background */}
      <g filter={`url(#${filterBgGlow})`}>
        <rect
          x={x - GLOW_PAD}
          y={PILL_Y - GLOW_PAD}
          width={PILL_W + GLOW_PAD * 2}
          height={PILL_H + GLOW_PAD * 2}
          rx={PILL_RX + GLOW_PAD}
          fill={`url(#${gradPill})`}
          fillOpacity={0.5}
        />
      </g>

      {/* Inner pill: gradient fill (base) + bg-color overlay that fades out */}
      <g>
        {/* Base: always gradient-filled */}
        {/* <rect
          x={x}
          y={PILL_Y}
          width={PILL_W}
          height={PILL_H}
          rx={PILL_RX}
          fill={`url(#${gradPill})`}
        /> */}
        {/* Overlay: bg color, opacity fades 1→0 to reveal gradient */}
        <rect
          x={x}
          y={PILL_Y}
          width={PILL_W}
          height={PILL_H}
          rx={PILL_RX}
          fill={`url(#${gradPill});url(#${gradFill})`}
        >
          <animate
            attributeName="opacity"
            values="1;0"
            keyTimes="0;1"
            dur="2.5s"
            begin={beginRef}
            repeatCount="indefinite"
            fill="freeze"
          />
        </rect>
      </g>

      {/* Icon */}
      <g
        transform={`translate(${x + 12} ${PILL_Y + PILL_H / 2})`}
        fill={`url(#${gradText})`}
      >
        <PillGlyph icon={icon} />
      </g>

      {/* Pill border */}
      <rect
        x={x}
        y={PILL_Y}
        width={PILL_W}
        height={PILL_H}
        rx={PILL_RX}
        fill="none"
        stroke={`url(#${gradPill})`}
        strokeOpacity={0.6}
        strokeWidth={0.6}
      />

      {/* Label */}
      <text
        x={x + 28}
        y={PILL_Y + PILL_H / 2}
        fill={`url(#${gradText})`}
        fontSize={10}
        fontWeight={600}
        fontFamily="system-ui, -apple-system, sans-serif"
        dominantBaseline="middle"
      >
        {name}
      </text>

      {/* Highlight glow ring */}
      {!reduced && activated && (
        <g filter={`url(#${filterGlow})`} opacity={0}>
          <animate
            attributeName="opacity"
            values="0;0.9;0.9;0"
            keyTimes="0;0.15;0.85;1"
            dur="2.5s"
            begin={beginRef}
            repeatCount="1"
            fill="freeze"
          />
          <rect
            x={x}
            y={PILL_Y}
            width={PILL_W}
            height={PILL_H}
            rx={PILL_RX}
            fill="none"
            stroke="#00BEB4"
            strokeWidth={1}
          />
        </g>
      )}
    </g>
  );
}
