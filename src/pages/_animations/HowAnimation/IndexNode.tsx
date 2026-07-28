import { useId } from "react";
import useReducedMotion from "@site/src/utils/useReducedMotion";
import SvgGlowFilter from "@site/src/utils/visual-effects/SvgGlowFilter";

// "Indexer" pill geometry from how.svg: x=791.., y=180..204.
// Widened from the original 61px to fit "Indexer" (7 chars).
const PILL_X = 791;
const PILL_Y = 180;
const PILL_W = 72;
const PILL_H = 24;
const PILL_RX = 12;
const GLOW_PAD = 4;

interface Props {
  /** SMIL begin reference - highlight fires when dots arrive (default: "0s"). */
  beginRef?: string;
}

// Mid-right convergence node: an "Indexer" pill that collects dots from the
// five pipeline panels before emitting a final dot toward the AI agents output.
export default function IndexNode({ beginRef = "0s" }: Props) {
  const rawId = useId();
  const id = rawId.replace(/:/g, "");
  const reduced = useReducedMotion();

  const filterGlow = `${id}IdxGlow`;
  const filterBgGlow = `${id}IdxBgGlow`;
  const gradPill = `${id}IdxPill`;
  const gradText = `${id}IdxText`;

  const activated = reduced || beginRef !== "0s";

  return (
    <g opacity={reduced ? 1 : 0.35}>
      {!reduced && activated && (
        <animate
          attributeName="opacity"
          values="0.35;1;1;0.35"
          keyTimes="0;0.2;0.8;1"
          dur="2.5s"
          begin={beginRef}
          repeatCount="1"
          fill="freeze"
        />
      )}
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
          x1={PILL_X}
          y1={PILL_Y}
          x2={PILL_X}
          y2={PILL_Y + PILL_H}
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#42B6FF" />
          <stop offset={1} stopColor="#2BE8AA" />
        </linearGradient>
        <linearGradient id={gradText} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#01BEB4" />
          <stop offset={1} stopColor="#01C48D" />
        </linearGradient>
      </defs>

      {/* Blurred glow background */}
      <g filter={`url(#${filterBgGlow})`}>
        <rect
          x={PILL_X - GLOW_PAD}
          y={PILL_Y - GLOW_PAD}
          width={PILL_W + GLOW_PAD * 2}
          height={PILL_H + GLOW_PAD * 2}
          rx={PILL_RX + GLOW_PAD}
          fill={`url(#${gradPill})`}
          fillOpacity={0.5}
        />
      </g>

      {/* Dark inner pill */}
      <rect
        x={PILL_X}
        y={PILL_Y}
        width={PILL_W}
        height={PILL_H}
        rx={PILL_RX}
        fill="#161618"
      />

      {/* Index/database-style icon (stacked cylinders) */}
      <g
        transform={`translate(${PILL_X + 10} ${PILL_Y + PILL_H / 2})`}
        fill={`url(#${gradText})`}
      >
        <ellipse cx={0} cy={-5} rx={4} ry={1.4} fillOpacity={0.3} stroke={`url(#${gradText})`} strokeWidth={0.7} />
        <path d="M-4 -5 V-1 C-4 0.2 -2.5 1 0 1 C2.5 1 4 0.2 4 -1 V-5" fill="none" stroke={`url(#${gradText})`} strokeWidth={0.7} />
        <path d="M-4 -1 V3 C-4 4.2 -2.5 5 0 5 C2.5 5 4 4.2 4 3 V-1" fill="none" stroke={`url(#${gradText})`} strokeWidth={0.7} />
      </g>

      {/* Pill border */}
      <rect
        x={PILL_X}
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
        x={PILL_X + 22}
        y={PILL_Y + PILL_H / 2}
        fill={`url(#${gradText})`}
        fontSize={10}
        fontWeight={600}
        fontFamily="system-ui, -apple-system, sans-serif"
        dominantBaseline="middle"
      >
        Indexer
      </text>

      {/* Highlight glow border */}
      {!reduced && activated && (
        <g filter={`url(#${filterGlow})`} opacity={0}>
          <animate
            attributeName="opacity"
            values="0;1;1;0"
            keyTimes="0;0.2;0.8;1"
            dur="2.5s"
            begin={beginRef}
            repeatCount="1"
            fill="freeze"
          />
          <rect
            x={PILL_X}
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
