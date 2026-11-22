"use client";

import { useEffect, useRef } from "react";

interface InteractiveItem {
  id: string;
  baseX: number;
  baseY: number;
  baseRot: number;
  radius: number;
  maxPush: number;
  freq: number;
  amplitude: number;
  rotAmplitude: number;
  phase: number;
  currentX: number;
  currentY: number;
  targetX: number;
  targetY: number;
}

const VIEW_WIDTH = 720;
const VIEW_HEIGHT = 240;

const ITEMS_CONFIG: Omit<InteractiveItem, "currentX" | "currentY" | "targetX" | "targetY">[] = [
  {
    id: "doc-gold",
    baseX: 170,
    baseY: 120,
    baseRot: -9,
    radius: 130,
    maxPush: 34,
    freq: 1.2,
    amplitude: 6,
    rotAmplitude: 1.6,
    phase: 0.4,
  },
  {
    id: "doc-white",
    baseX: 555,
    baseY: 115,
    baseRot: 11,
    radius: 125,
    maxPush: 28,
    freq: 1.0,
    amplitude: 5,
    rotAmplitude: -1.6,
    phase: 2.6,
  },
  {
    id: "pen",
    baseX: 365,
    baseY: 105,
    baseRot: -18,
    radius: 150,
    maxPush: 24,
    freq: 0.9,
    amplitude: 5,
    rotAmplitude: 1.2,
    phase: 4.1,
  },
  {
    id: "signature",
    baseX: 640,
    baseY: 185,
    baseRot: 4,
    radius: 100,
    maxPush: 22,
    freq: 1.5,
    amplitude: 6,
    rotAmplitude: -2,
    phase: 1.2,
  },
  {
    id: "seal",
    baseX: 90,
    baseY: 190,
    baseRot: -10,
    radius: 100,
    maxPush: 22,
    freq: 1.7,
    amplitude: 6,
    rotAmplitude: 2.4,
    phase: 3.4,
  },
];

/**
 * Decorative SVG banner for `/terms-of-service` — same art language as
 * `PrivacyHeroArt`/`LoginPromptArt`: gold/white wireframe shapes on the dark
 * canvas, organic float plus cursor repulsion. Contract-themed items: document
 * pages, a fountain pen, a signature squiggle and an agreement seal.
 * aria-hidden, pointer-driven only.
 */
export default function TermsHeroArt() {
  const containerRef = useRef<HTMLDivElement>(null);
  const elementsRef = useRef<Record<string, SVGGElement | null>>({});
  const itemsRef = useRef<InteractiveItem[]>(
    ITEMS_CONFIG.map((item) => ({
      ...item,
      currentX: 0,
      currentY: 0,
      targetX: 0,
      targetY: 0,
    })),
  );
  const mouseRef = useRef({ x: 0, y: 0, active: false });

  useEffect(() => {
    let animationFrameId: number;

    const tick = () => {
      const mouse = mouseRef.current;
      const time = performance.now() * 0.001;

      itemsRef.current.forEach((item) => {
        if (mouse.active) {
          const deltaX = item.baseX - mouse.x;
          const deltaY = item.baseY - mouse.y;
          const distance = Math.hypot(deltaX, deltaY);

          if (distance < item.radius && distance > 0) {
            const intensity = Math.pow(1 - distance / item.radius, 1.4);
            const force = intensity * item.maxPush;
            item.targetX = (deltaX / distance) * force;
            item.targetY = (deltaY / distance) * force;
          } else {
            item.targetX = 0;
            item.targetY = 0;
          }
        } else {
          item.targetX = 0;
          item.targetY = 0;
        }

        item.currentX += (item.targetX - item.currentX) * 0.12;
        item.currentY += (item.targetY - item.currentY) * 0.12;

        const floatY = Math.sin(time * item.freq + item.phase) * item.amplitude;
        const floatX = Math.cos(time * (item.freq * 0.7) + item.phase) * (item.amplitude * 0.35);
        const floatRot = Math.sin(time * item.freq + item.phase) * item.rotAmplitude;

        const posX = item.baseX + item.currentX + floatX;
        const posY = item.baseY + item.currentY + floatY;
        const rot = item.baseRot + floatRot;

        const node = elementsRef.current[item.id];
        if (node) {
          node.setAttribute(
            "transform",
            `translate(${posX.toFixed(2)}, ${posY.toFixed(2)}) rotate(${rot.toFixed(2)})`,
          );
        }
      });

      animationFrameId = requestAnimationFrame(tick);
    };

    animationFrameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const mouseX = ((event.clientX - rect.left) / rect.width) * VIEW_WIDTH;
    const mouseY = ((event.clientY - rect.top) / rect.height) * VIEW_HEIGHT;
    mouseRef.current = { x: mouseX, y: mouseY, active: true };
  };

  const handlePointerLeave = () => {
    mouseRef.current.active = false;
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-hidden="true"
      className="relative h-44 w-full select-none overflow-hidden md:h-52"
    >
      <svg
        viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g stroke="#ffffff" strokeOpacity="0.08" strokeWidth="1.5">
          <circle cx="360" cy="115" r="90" strokeDasharray="4 6" />
          <circle cx="360" cy="115" r="60" />
          <line x1="40" y1="120" x2="680" y2="120" />
          <line x1="360" y1="25" x2="360" y2="205" />
        </g>

        <line
          x1="60"
          y1="205"
          x2="660"
          y2="30"
          stroke="#ffcc4d"
          strokeOpacity="0.22"
          strokeWidth="2"
        />
        <line
          x1="90"
          y1="215"
          x2="680"
          y2="45"
          stroke="#ffffff"
          strokeOpacity="0.1"
          strokeWidth="1"
          strokeDasharray="6 6"
        />

        <g
          ref={(element) => {
            elementsRef.current["doc-white"] = element;
          }}
          transform="translate(555, 115) rotate(11)"
        >
          <rect
            x="-105"
            y="-52"
            width="210"
            height="104"
            rx="12"
            fill="#ffffff"
            fillOpacity="0.04"
            stroke="#ffffff"
            strokeWidth="2"
            strokeDasharray="8 4"
          />
          <path d="M105 -52 L129 -52 L129 -28 L105 -28 Z" fill="#ffffff" fillOpacity="0.12" />
          <path d="M105 -52 L129 -28 L105 -28 Z" fill="#ffffff" fillOpacity="0.2" />
          <line
            x1="-80"
            y1="-30"
            x2="60"
            y2="-30"
            stroke="#ffffff"
            strokeWidth="5"
            strokeOpacity="0.7"
            strokeLinecap="round"
          />
          <line
            x1="-80"
            y1="-14"
            x2="70"
            y2="-14"
            stroke="#ffffff"
            strokeWidth="4"
            strokeOpacity="0.45"
            strokeLinecap="round"
          />
          <line
            x1="-80"
            y1="4"
            x2="50"
            y2="4"
            stroke="#ffffff"
            strokeWidth="4"
            strokeOpacity="0.3"
            strokeLinecap="round"
          />
        </g>

        <g
          ref={(element) => {
            elementsRef.current["doc-gold"] = element;
          }}
          transform="translate(170, 120) rotate(-9)"
        >
          <rect
            x="-115"
            y="-58"
            width="230"
            height="116"
            rx="14"
            fill="#ffcc4d"
            fillOpacity="0.1"
            stroke="#ffcc4d"
            strokeWidth="2.5"
          />
          <path d="M115 -58 L139 -58 L139 -34 L115 -34 Z" fill="#ffcc4d" fillOpacity="0.2" />
          <path d="M115 -58 L139 -34 L115 -34 Z" fill="#1c1b1b" fillOpacity="0.4" />
          <line
            x1="-88"
            y1="-36"
            x2="80"
            y2="-36"
            stroke="#ffffff"
            strokeWidth="6"
            strokeOpacity="0.85"
            strokeLinecap="round"
          />
          <line
            x1="-88"
            y1="-18"
            x2="90"
            y2="-18"
            stroke="#ffffff"
            strokeWidth="4.5"
            strokeOpacity="0.55"
            strokeLinecap="round"
          />
          <line
            x1="-88"
            y1="2"
            x2="60"
            y2="2"
            stroke="#ffffff"
            strokeWidth="4.5"
            strokeOpacity="0.35"
            strokeLinecap="round"
          />
          <g transform="translate(-4, 30)">
            <rect
              x="-42"
              y="-12"
              width="84"
              height="24"
              rx="4"
              fill="#1c1b1b"
              stroke="#ffcc4d"
              strokeWidth="1.5"
              strokeDasharray="4 2"
            />
            <text
              x="0"
              y="4"
              textAnchor="middle"
              fill="#ffcc4d"
              fontSize="8.5"
              fontWeight="900"
              letterSpacing="2.5"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            >
              TERMS
            </text>
          </g>
          <path
            d="M-60 44 q10 -12 20 -2 t20 -8 t16 4"
            stroke="#ffcc4d"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
        </g>

        <g
          ref={(element) => {
            elementsRef.current["pen"] = element;
          }}
          transform="translate(365, 105) rotate(-18)"
        >
          <rect
            x="-52"
            y="-9"
            width="74"
            height="18"
            rx="9"
            fill="#ffffff"
            fillOpacity="0.06"
            stroke="#ffffff"
            strokeWidth="2.5"
          />
          <path
            d="M22 -9 L44 0 L22 9 Z"
            fill="#ffcc4d"
            fillOpacity="0.25"
            stroke="#ffcc4d"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M44 0 L52 0" stroke="#ffcc4d" strokeWidth="3" strokeLinecap="round" />
          <line
            x1="-30"
            y1="-9"
            x2="-30"
            y2="9"
            stroke="#ffcc4d"
            strokeWidth="2"
            strokeOpacity="0.8"
          />
          <rect x="-44" y="-3" width="10" height="6" rx="3" fill="#ffcc4d" fillOpacity="0.5" />
        </g>

        <g
          ref={(element) => {
            elementsRef.current["seal"] = element;
          }}
          transform="translate(90, 190) rotate(-10)"
        >
          <circle
            cx="0"
            cy="0"
            r="34"
            stroke="#ffcc4d"
            strokeWidth="2.5"
            fill="#ffcc4d"
            fillOpacity="0.08"
          />
          <circle
            cx="0"
            cy="0"
            r="26"
            stroke="#ffcc4d"
            strokeWidth="1.5"
            strokeDasharray="3 4"
            fill="none"
          />
          <path
            d="M0 -14 L4 -4 L14 -4 L6 3 L9 13 L0 7 L-9 13 L-6 3 L-14 -4 L-4 -4 Z"
            fill="#ffcc4d"
            fillOpacity="0.9"
          />
        </g>

        <g
          ref={(element) => {
            elementsRef.current["signature"] = element;
          }}
          transform="translate(640, 185) rotate(4)"
        >
          <path
            d="M-46 6 q8 -18 16 -4 q8 14 16 -6 q8 -18 16 -2 q8 16 14 -8"
            stroke="#ffcc4d"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
          <line
            x1="-48"
            y1="18"
            x2="52"
            y2="18"
            stroke="#ffcc4d"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <line
            x1="-48"
            y1="24"
            x2="30"
            y2="24"
            stroke="#ffffff"
            strokeOpacity="0.5"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>

        <circle cx="300" cy="55" r="3.5" fill="#ffcc4d" />
        <circle cx="430" cy="48" r="3" fill="#ffffff" fillOpacity="0.9" />
        <circle cx="505" cy="170" r="3.5" fill="#ffcc4d" fillOpacity="0.8" />
        <circle cx="245" cy="185" r="3" fill="#ffffff" fillOpacity="0.7" />
        <circle cx="680" cy="70" r="4" fill="#ffcc4d" fillOpacity="0.7" />
        <circle cx="55" cy="80" r="3" fill="#ffffff" fillOpacity="0.8" />
      </svg>
    </div>
  );
}
