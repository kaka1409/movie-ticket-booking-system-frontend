"use client";

import InteractiveHero, { type HeroItemConfig } from "@/components/shared/legal/InteractiveHero";

const ITEMS_CONFIG: HeroItemConfig[] = [
  // Refund Coin Stack (Left)
  {
    id: "coin-stack",
    baseX: 175,
    baseY: 125,
    baseRot: -10,
    radius: 135,
    maxPush: 30,
    freq: 1.1,
    amplitude: 6,
    rotAmplitude: 1.4,
    phase: 0.5,
  },
  // Circular Refund Arrow (Center)
  {
    id: "refund-arrow",
    baseX: 360,
    baseY: 115,
    baseRot: 0,
    radius: 145,
    maxPush: 26,
    freq: 0.85,
    amplitude: 5,
    rotAmplitude: 1.1,
    phase: 3.9,
  },
  // Ticket Stub (Right)
  {
    id: "ticket-stub",
    baseX: 545,
    baseY: 118,
    baseRot: 10,
    radius: 130,
    maxPush: 28,
    freq: 1.25,
    amplitude: 5.5,
    rotAmplitude: -1.5,
    phase: 2.2,
  },
  // Refund Check Seal (Bottom Left)
  {
    id: "check-seal",
    baseX: 90,
    baseY: 188,
    baseRot: -12,
    radius: 95,
    maxPush: 22,
    freq: 1.55,
    amplitude: 6,
    rotAmplitude: 2.1,
    phase: 4.4,
  },
  // Percent Tag (Top Right)
  {
    id: "percent-tag",
    baseX: 635,
    baseY: 62,
    baseRot: 15,
    radius: 90,
    maxPush: 24,
    freq: 1.45,
    amplitude: 5,
    rotAmplitude: -2.3,
    phase: 1.4,
  },
];

/**
 * Interactive Refund Policy Artwork for `/refund-policy` — same art language as
 * the other legal heroes: gold/white wireframes on the dark canvas. Themes:
 * refund coin stack, circular return arrow, ticket stub, approval seal and a
 * percent tag. Motion engine lives in `InteractiveHero`.
 */
export default function RefundHeroArt() {
  return (
    <InteractiveHero items={ITEMS_CONFIG}>
      {(registerItem) => (
        <>
          <g stroke="#ffffff" strokeOpacity="0.04" strokeWidth="1">
            <line x1="30" y1="120" x2="690" y2="120" strokeDasharray="6 6" />
            <line x1="360" y1="15" x2="360" y2="225" strokeDasharray="6 6" />
            <circle cx="360" cy="112" r="92" strokeDasharray="4 6" />
          </g>
          <circle
            cx="360"
            cy="112"
            r="140"
            stroke="#ffcc4d"
            strokeOpacity="0.04"
            strokeDasharray="3 7"
          />

          <line
            x1="55"
            y1="212"
            x2="665"
            y2="28"
            stroke="#ffcc4d"
            strokeOpacity="0.15"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />
          <line
            x1="85"
            y1="228"
            x2="685"
            y2="42"
            stroke="#ffffff"
            strokeOpacity="0.08"
            strokeWidth="1"
            strokeDasharray="4 8"
          />

          {/* Coin stack */}
          <g ref={registerItem("coin-stack")} transform="translate(175, 125) rotate(-10)">
            <ellipse
              cx="0"
              cy="26"
              rx="52"
              ry="12"
              fill="#ffcc4d"
              fillOpacity="0.1"
              stroke="#ffcc4d"
              strokeWidth="2"
            />
            <rect x="-52" y="10" width="104" height="16" fill="#ffcc4d" fillOpacity="0.06" />
            <ellipse
              cx="0"
              cy="10"
              rx="52"
              ry="12"
              fill="#151515"
              stroke="#ffcc4d"
              strokeWidth="2"
            />
            <rect x="-52" y="-6" width="104" height="16" fill="#ffcc4d" fillOpacity="0.06" />
            <ellipse
              cx="0"
              cy="-6"
              rx="52"
              ry="12"
              fill="#151515"
              stroke="#ffcc4d"
              strokeWidth="2"
            />
            <rect x="-52" y="-22" width="104" height="16" fill="#ffcc4d" fillOpacity="0.06" />
            <ellipse
              cx="0"
              cy="-22"
              rx="52"
              ry="12"
              fill="#ffcc4d"
              fillOpacity="0.12"
              stroke="#ffcc4d"
              strokeWidth="2.2"
            />
            <text
              x="0"
              y="-17"
              textAnchor="middle"
              fill="#ffcc4d"
              fontSize="11"
              fontWeight="900"
              fontFamily="ui-monospace, monospace"
            >
              ₫
            </text>
            <text
              x="0"
              y="42"
              textAnchor="middle"
              fill="#ffffff"
              fillOpacity="0.35"
              fontSize="6.5"
              fontWeight="700"
              letterSpacing="1.5"
              fontFamily="ui-monospace, monospace"
            >
              100% BACK
            </text>
          </g>

          {/* Circular refund arrow */}
          <g ref={registerItem("refund-arrow")} transform="translate(360, 115)">
            <circle
              cx="0"
              cy="0"
              r="52"
              stroke="#ffcc4d"
              strokeOpacity="0.2"
              strokeWidth="2"
              strokeDasharray="5 7"
            />
            <path
              d="M 0 -40 A 40 40 0 1 1 -32 24"
              stroke="#ffcc4d"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M -46 8 L -30 30 L -14 12"
              stroke="#ffcc4d"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <circle cx="0" cy="0" r="10" fill="#151515" stroke="#ffcc4d" strokeWidth="1.8" />
            <path
              d="M -4 0 L -1 4 L 6 -4"
              stroke="#ffcc4d"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </g>

          {/* Ticket stub */}
          <g ref={registerItem("ticket-stub")} transform="translate(545, 118) rotate(10)">
            <rect
              x="-88"
              y="-44"
              width="176"
              height="88"
              rx="10"
              fill="#ffffff"
              fillOpacity="0.04"
              stroke="#ffffff"
              strokeWidth="1.8"
              strokeDasharray="7 4"
            />
            <line
              x1="-30"
              y1="-44"
              x2="-30"
              y2="44"
              stroke="#ffffff"
              strokeOpacity="0.5"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <rect x="-72" y="-28" width="30" height="6" rx="2" fill="#ffcc4d" />
            <rect x="-72" y="-16" width="20" height="4" rx="2" fill="#ffffff" fillOpacity="0.5" />
            <rect x="-72" y="-6" width="24" height="4" rx="2" fill="#ffffff" fillOpacity="0.3" />
            <g transform="translate(52, -4)">
              <circle cx="0" cy="0" r="17" fill="#151515" stroke="#ffcc4d" strokeWidth="1.6" />
              <path
                d="M -6 0 L -2 4 L 7 -4"
                stroke="#ffcc4d"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </g>
            <text
              x="-72"
              y="26"
              fill="#ffcc4d"
              fillOpacity="0.65"
              fontSize="6.5"
              fontWeight="800"
              letterSpacing="1"
              fontFamily="ui-monospace, monospace"
            >
              REFUND OK
            </text>
          </g>

          {/* Check seal */}
          <g ref={registerItem("check-seal")} transform="translate(90, 188) rotate(-12)">
            <circle
              cx="0"
              cy="0"
              r="32"
              stroke="#ffcc4d"
              strokeWidth="2.2"
              fill="#ffcc4d"
              fillOpacity="0.08"
            />
            <circle
              cx="0"
              cy="0"
              r="24"
              stroke="#ffcc4d"
              strokeWidth="1.4"
              strokeDasharray="3 4"
              fill="none"
            />
            <path
              d="M -13 0 L -4 9 L 14 -9"
              stroke="#ffcc4d"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </g>

          {/* Percent tag */}
          <g ref={registerItem("percent-tag")} transform="translate(635, 62) rotate(15)">
            <rect
              x="-34"
              y="-26"
              width="68"
              height="52"
              rx="10"
              fill="#ffcc4d"
              fillOpacity="0.1"
              stroke="#ffcc4d"
              strokeWidth="2"
              strokeDasharray="5 3"
            />
            <circle cx="-9" cy="0" r="4" fill="#ffcc4d" />
            <line
              x1="-5"
              y1="0"
              x2="4"
              y2="0"
              stroke="#ffcc4d"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <line
              x1="-3"
              y1="-5"
              x2="3"
              y2="5"
              stroke="#ffcc4d"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <line
              x1="-3"
              y1="5"
              x2="3"
              y2="-5"
              stroke="#ffcc4d"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </g>

          <circle cx="285" cy="50" r="3" fill="#ffcc4d" fillOpacity="0.85" />
          <circle cx="445" cy="44" r="2.5" fill="#ffffff" fillOpacity="0.8" />
          <circle cx="495" cy="185" r="3" fill="#ffcc4d" fillOpacity="0.75" />
          <circle cx="250" cy="195" r="2.5" fill="#ffffff" fillOpacity="0.65" />
          <circle cx="50" cy="80" r="3" fill="#ffcc4d" fillOpacity="0.6" />

          <text
            x="360"
            y="226"
            textAnchor="middle"
            fill="#ffffff"
            fillOpacity="0.25"
            fontSize="7"
            fontWeight="600"
            letterSpacing="2.2"
            fontFamily="ui-monospace, monospace"
          >
            PRIMESEAT REFUND PROTOCOL // 100% CANCEL WINDOW // PROVIDER SETTLEMENT
          </text>
        </>
      )}
    </InteractiveHero>
  );
}
