import { useId } from 'react';

import { cn } from '@site/src/utils/twUtils';
import useLinearGradient from '@site/src/utils/useLinearGradient';
import Icon from '@site/src/components/Icon';
import CogAnimation from '@site/src/components/CogAnimation';

import SvgSpotlightFilter from '@site/src/utils/visual-effects/SvgSpotlightFilter';
import SvgBreathingGlowFilter from '@site/src/utils/visual-effects/SvgBreathingGlowFilter';
import SvgGlowFilter from '@site/src/utils/visual-effects/SvgGlowFilter';
import SvgRecolorLinearGradientFilter from '@site/src/utils/visual-effects/SvgRecolorLinearGradientFilter';
import { DASH_ARRAY, DASH_OFFSET_DURATION } from './constants';

const SIDE_STAR_MOTION_DURATION = 22;
const MIDDLE_STAR_MOTION_DURATION = 16;
const BALL_TO_DATASET_MOTION_DURATION = 9.5;
const BALL_FADE_OUT_DURATION = 7.5;
const DATASET_ZAP_DURATION = 4;

function IndexFeatureEtlAnimation({
  className,
  ...restProps
}: React.HTMLAttributes<HTMLDivElement>) {
  const id = useId();

  const shapeBox = `${id}ShapeBox`;
  const shapeStar = `${id}ShapeStar`;
  const shapeDot = `${id}ShapeBall`;
  const filterGreyGradient = `${id}FilterGreyGradient`;
  const filterGlow = `${id}FilterGlow`;
  const filterGlowBlurBreathing = `${id}FilterGlowBlurBreathing`;
  const filterTopSpotlight = `${id}FilterTopSpotlight`;
  const filterDatasetZap = `${id}FilterDatasetZap`;
  const gradientGrey = `${id}GradientGrey`;
  const gradientBoxGlow = `${id}GradientBoxGlow`;
  const gradientConnector = `${id}GradientConnector`;
  const gradientConnectorReversed = `${id}GradientConnectorReversed`;
  const gradientConnectorVanishing = `${id}GradientConnectorVanishing`;
  const mpathImages = `${id}MpathImages`;
  const mpathDocuments = `${id}MpathDocuments`;
  const mpathDataSources = `${id}MpathDataSources`;
  const mpathDest = `${id}MpathDest`;
  const mpathRest = `${id}MpathRest`;

  const animStar1 = `${id}AnimStar1`;
  const animStar2 = `${id}AnimStar2`;
  const animStar3 = `${id}AnimStar3`;
  const animBallToRest = `${id}AnimBallToRest`;

  return (
    <div className={cn('ragflow-animation-root', className)} {...restProps}>
      <svg
        className="block size-full"
        viewBox="-310 -75 610 160"
        preserveAspectRatio="xMidYMid meet"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <defs>
          <rect
            id={shapeBox}
            x="-50"
            y="-50"
            width="100"
            height="100"
            rx="6"
            ry="6"
            fill="rgb(var(--ragflow-bg-standard))"
            stroke="var(--ragflow-border-component)"
            strokeWidth="var(--ragflow-global-border-width)"
            vectorEffect="non-scaling-stroke"
          />

          <circle id={shapeDot} cx="0" cy="0" r="4" filter={`url(#${filterGlow})`} />

          <path
            id={shapeStar}
            d="M-11 0 q12 2 11 -11 q-2 12 11 11 q-12 -2 -11 11 q2 -12 -11 -11z"
            filter={`url(#${filterGlow})`}
          />

          <linearGradient id={gradientGrey} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="white" />
            <stop offset="1" stopColor="#666666" />
          </linearGradient>

          <linearGradient id={gradientBoxGlow} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#42b6ff" />
            <stop offset="1" stopColor="#2be8aa" />
          </linearGradient>

          <linearGradient id={gradientConnector}>
            <stop stopColor="transparent" />
            <stop offset=".25" stopColor="rgb(var(--ragflow-color-primary))" stopOpacity="0.5" />
            <stop offset="1" stopColor="rgb(var(--ragflow-color-primary))" />
          </linearGradient>
            <stop offset=".25" stopColor="rgb(var(--ragflow-color-primary) / 0.5)" />
          <linearGradient id={gradientConnectorReversed}>
            <stop stopColor="rgb(var(--ragflow-color-primary))" />
            <stop offset=".75" stopColor="rgb(var(--ragflow-color-primary))" stopOpacity="0.5" />
            <stop offset="1" stopColor="transparent" />
          </linearGradient>
            <stop offset=".75" stopColor="rgb(var(--ragflow-color-primary) / 0.5)" />
          <linearGradient id={gradientConnectorVanishing}>
            <stop offset=".5" stopColor="rgb(var(--ragflow-theme-black))" stopOpacity="0.5" />
            <stop offset="1" stopColor="transparent" />
          </linearGradient>
            <stop offset=".5" stopColor="rgb(var(--ragflow-theme-black) / .5)" />
          <SvgRecolorLinearGradientFilter id={filterGreyGradient} to="bottom">
            <stop offset="0" stopColor="white" />
            <stop offset="1" stopColor="#666666" />
          </SvgRecolorLinearGradientFilter>

          <SvgSpotlightFilter
            id={filterTopSpotlight}
            lightingColor="rgb(47 236 168)"
            x="0"
            y="-80"
            z="200"
            pointsAtX="0"
            pointsAtY="-85"
            pointsAtZ="0"
            limitingConeAngle="15"
            stdDeviation="10"
            animateSpotlight={
              <animate
                attributeName="z"
                values="150;170;150"
                dur="5"
                repeatCount="indefinite"
                calcMode="spline"
                keyTimes="0;0.5;1"
                keySplines="0.5 0 0.5 1;0.5 0 0.5 1"
              />
            }
          />

          <SvgBreathingGlowFilter id={filterGlowBlurBreathing} />
          <SvgGlowFilter
            id={filterGlow}
            colorMatrix="
              5 0 0 0 .2
              0 5 0 0 .2
              0 0 5 0 .2
              0 0 0 .5 0"
          />

          <filter id={filterDatasetZap} x="-100" y="-100" width="300" height="300">
            <feColorMatrix
              type="matrix"
              values="
                0 0 0 0 0
                0 0 0 0 .74
                0 0 0 0 .7
                0 0 0 1 0"
              result="colored"
            />

            <feMorphology in="colored" operator="dilate" radius="1" result="dilated" />

            <feGaussianBlur in="dilated" stdDeviation="2" result="blurred" />

            <feComposite
              in="blurred"
              in2="SourceGraphic"
              operator="arithmetic"
              k1="0"
              k2="0"
              k3="1"
              k4="0"
            >
              <animate
                attributeName="k2"
                values="0;1;0;0"
                dur={DATASET_ZAP_DURATION}
                begin={`${animBallToRest}.begin`}
                keyTimes="0;0.02;0.66;1"
              />
            </feComposite>
          </filter>
        </defs>

        {/* Connectors */}
        <g strokeWidth="1" strokeDasharray={DASH_ARRAY}>
          <g stroke={`url(#${gradientConnector})`}>
            <path
              id={mpathImages}
              d="M0 0 h-115 a10 10 0 0 1 -10 -10 v-80 a10 10 0 0 0 -10 -10 h-100"
            />

            <path id={mpathDocuments} d="M0 -0.01 v0.01 h-235" />

            <path
              id={mpathDataSources}
              d="M0 0 h-115 0 a10 10 0 0 0 -10 10 v80 a10 10 0 0 1 -10 10 h-100"
            />

            <animate
              attributeName="stroke-dashoffset"
              values="0%;100%"
              dur={DASH_OFFSET_DURATION}
              repeatCount="indefinite"
            />
          </g>

          <g>
            <path
              id={mpathDest}
              d="M0 0 h90 a10 10 0 0 0 10 -10 v-20 a10 10 0 0 1 10 -10 h70"
              stroke={`url(#${gradientConnectorReversed})`}
            />

            <path
              id={mpathRest}
              d="M180,-40 h55 a10 10 0 0 1 10 10 v20 a10 10 0 0 0 10 10 h35"
              stroke={`url(#${gradientConnectorVanishing})`}
            />

            <animate
              attributeName="stroke-dashoffset"
              values="100%;0%"
              dur={DASH_OFFSET_DURATION}
              repeatCount="indefinite"
            />
          </g>
        </g>

        {/* Animating objects */}
        <g>
          <g fill="rgb(var(--ragflow-color-primary))">
            <use href={`#${shapeStar}`}>
              <animateMotion
                id={animStar1}
                dur={SIDE_STAR_MOTION_DURATION}
                begin={`5;${animStar1}.end+6`}
                keyTimes="0;1"
                keyPoints="1;0"
              >
                <mpath href={`#${mpathImages}`} />
              </animateMotion>

              <animate
                attributeName="fill-opacity"
                values="0;1"
                dur="5"
                begin={`${animStar1}.begin`}
                calcMode="paced"
              />
            </use>

            <use href={`#${shapeStar}`}>
              <animateMotion
                id={animStar2}
                dur={MIDDLE_STAR_MOTION_DURATION}
                begin={`0;${animStar2}.end+5`}
                keyTimes="0;1"
                keyPoints="1;0"
              >
                <mpath href={`#${mpathDocuments}`} />
              </animateMotion>

              <animate
                attributeName="fill-opacity"
                values="0;1"
                dur="5"
                begin={`${animStar2}.begin`}
                calcMode="paced"
              />
            </use>

            <use href={`#${shapeStar}`}>
              <animateMotion
                id={animStar3}
                dur={SIDE_STAR_MOTION_DURATION}
                begin={`14;${animStar3}.end+4`}
                keyTimes="0;1"
                keyPoints="1;0"
              >
                <mpath href={`#${mpathDataSources}`} />
              </animateMotion>

              <animate
                attributeName="fill-opacity"
                values="0;1"
                dur="5"
                begin={`${animStar3}.begin`}
                calcMode="paced"
              />
            </use>

            <use href={`#${shapeDot}`}>
              <animateMotion dur={BALL_TO_DATASET_MOTION_DURATION} begin={`${animStar1}.end`}>
                <mpath href={`#${mpathDest}`} />
              </animateMotion>
            </use>

            <use href={`#${shapeDot}`}>
              <animateMotion dur={BALL_TO_DATASET_MOTION_DURATION} begin={`${animStar2}.end`}>
                <mpath href={`#${mpathDest}`} />
              </animateMotion>
            </use>

            <use href={`#${shapeDot}`}>
              <animateMotion dur={BALL_TO_DATASET_MOTION_DURATION} begin={`${animStar3}.end`}>
                <mpath href={`#${mpathDest}`} />
              </animateMotion>
            </use>
          </g>

          <use href={`#${shapeDot}`} fill="rgb(var(--ragflow-color-secondary))">
            <animateMotion
              id={animBallToRest}
              dur={BALL_FADE_OUT_DURATION}
              begin={`5;${animBallToRest}.end+5`}
            >
              <mpath href={`#${mpathRest}`} />
            </animateMotion>

            <animate
              attributeName="fill-opacity"
              values="1;1;0"
              dur={BALL_FADE_OUT_DURATION}
              begin={`5;${animBallToRest}.end+5`}
            />
          </use>
        </g>

        {/* Sources */}
        <g>
          <g transform="translate(-250, -100)">
            <foreignObject
              width="25"
              height="25"
              filter={`url(#${filterGreyGradient})`}
              transform="translate(-12, -15)"
            >
              <Icon icon="LucideFileImage" className="size-[24px]" />
            </foreignObject>

            <text className="text-xs text-disabled" y="24" textAnchor="middle">
              Images
            </text>
          </g>

          <g transform="translate(-250, 0)">
            <foreignObject
              width="25"
              height="25"
              filter={`url(#${filterGreyGradient})`}
              transform="translate(-12, -15)"
            >
              <Icon icon="LucideFolderKanban" className="size-[24px]" />
            </foreignObject>

            <text className="text-xs text-disabled" y="24" textAnchor="middle">
              Documents
            </text>
          </g>

          <g transform="translate(-250, 100)">
            <foreignObject
              width="25"
              height="25"
              filter={`url(#${filterGreyGradient})`}
              transform="translate(-12, -15)"
            >
              <Icon icon="LucideServer" className="size-[24px]" />
            </foreignObject>

            <text className="text-xs text-disabled" y="24" textAnchor="middle">
              Data sources
            </text>
          </g>
        </g>

        {/* Cog group */}
        <g>
          <g filter={`url(#${filterGlowBlurBreathing})`}>
            <use href={`#${shapeBox}`} />
          </g>

          <CogAnimation />
        </g>

        {/* Dataset */}
        <g transform="translate(180, -40)">
          <g>
            <g filter={`url(#${filterTopSpotlight})`}>
              <use href={`#${shapeBox}`} transform="scale(.6)" />
            </g>
          </g>

          {/* Cannot replace with <Icon /> because it partially applied with filter */}
          <path
            className="stroke-1.5"
            transform="translate(-12.5, -20)"
            stroke={`url(#${gradientGrey})`}
            d="M3 5 a9 3 0 1 0 18 0 a9 3 0 1 0 -18 0 M3 5V19 A9 3 0 0 0 15 21.84 M21 5V8 M3 12 A9 3 0 0 0 14.59 14.87"
          />

          <path
            className="stroke-1.5"
            transform="translate(-12.5, -20)"
            stroke={`url(#${gradientGrey})`}
            d="M21 12L18 17H22L19 22"
            filter={`url(#${filterDatasetZap})`}
          />

          <text
            className="text-xs text-disabled"
            y="15"
            textAnchor="middle"
            alignmentBaseline="middle"
          >
            Dataset
          </text>
        </g>
      </svg>
    </div>
  );
}

export default IndexFeatureEtlAnimation;
