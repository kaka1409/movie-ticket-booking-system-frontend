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

const ITEMS_CONFIG: Omit<InteractiveItem, "currentX" | "currentY" | "targetX" | "targetY">[] = [
  // Client Terminal (Left ticket node)
  {
    id: "client-node",
    baseX: 115,
    baseY: 110,
    baseRot: 0,
    radius: 120,
    maxPush: 25,
    freq: 1.1,
    amplitude: 5,
    rotAmplitude: 1.5,
    phase: 0.2,
  },
  // Server Core Hub (Right film spool node)
  {
    id: "server-node",
    baseX: 425,
    baseY: 110,
    baseRot: 0,
    radius: 120,
    maxPush: 25,
    freq: 0.95,
    amplitude: 5,
    rotAmplitude: -2,
    phase: 3.4,
  },
  // Floating Popcorn Kernel 1 (Top mid-left)
  {
    id: "popcorn-1",
    baseX: 245,
    baseY: 65,
    baseRot: 14,
    radius: 80,
    maxPush: 32,
    freq: 1.4,
    amplitude: 6,
    rotAmplitude: 3,
    phase: 0.8,
  },
  // Floating Popcorn Kernel 2 (Bottom mid-right)
  {
    id: "popcorn-2",
    baseX: 295,
    baseY: 155,
    baseRot: -18,
    radius: 80,
    maxPush: 32,
    freq: 1.5,
    amplitude: 6,
    rotAmplitude: -3,
    phase: 2.6,
  },
  // Central Data Packet Diamond (Center fracture gap)
  {
    id: "data-diamond",
    baseX: 270,
    baseY: 110,
    baseRot: 45,
    radius: 90,
    maxPush: 36,
    freq: 1.8,
    amplitude: 7,
    rotAmplitude: 6,
    phase: 1.6,
  },
];

/**
 * Interactive Client-Server connection artwork for SectionFallback.
 * - Follows Protected Route DNA: deep dark canvas (#151515), Gold (#ffcc4d), White and Alert Red.
 * - Visualizes a disrupted cinema data beam between Client Terminal (ticket) and Server Core (film spool).
 * - Organic zero-gravity floating with spring-damped cursor repulsion physics.
 */
export default function SectionFallbackArt() {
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

        // Spring damping interpolation
        item.currentX += (item.targetX - item.currentX) * 0.12;
        item.currentY += (item.targetY - item.currentY) * 0.12;

        // Ambient floating oscillations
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
    const mouseX = ((event.clientX - rect.left) / rect.width) * 540;
    const mouseY = ((event.clientY - rect.top) / rect.height) * 220;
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
      className="relative flex h-full min-h-[190px] w-full items-center justify-center overflow-hidden bg-[#151515] p-4 select-none sm:min-h-[220px] sm:p-6"
    >
      <svg
        viewBox="0 0 540 220"
        className="h-full w-full max-h-[230px] max-w-[540px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Ambient background grid and radar lines */}
        <g stroke="#ffffff" strokeOpacity="0.04" strokeWidth="1">
          <line x1="20" y1="110" x2="520" y2="110" strokeDasharray="6 6" />
          <line x1="270" y1="20" x2="270" y2="200" strokeDasharray="6 6" />
          <circle cx="270" cy="110" r="85" strokeDasharray="3 5" />
        </g>
        <circle
          cx="270"
          cy="110"
          r="45"
          stroke="#ffcc4d"
          strokeOpacity="0.06"
          strokeDasharray="2 4"
        />

        {/* Left Client connection beam (outgoing) */}
        <path d="M 165 110 L 225 110" stroke="#ffcc4d" strokeWidth="2" strokeDasharray="5 3" />
        <circle cx="165" cy="110" r="3" fill="#ffcc4d" />

        {/* Right Server connection beam (incoming) */}
        <path d="M 315 110 L 375 110" stroke="#ef4444" strokeWidth="2" strokeDasharray="5 3" />
        <circle cx="375" cy="110" r="3" fill="#ef4444" />

        {/* Interrupted signal fracture spark in the gap */}
        <path
          d="M 225 110 L 238 103 L 252 117 L 268 105 L 284 116 L 298 104 L 315 110"
          fill="none"
          stroke="#ef4444"
          strokeWidth="1.8"
          strokeDasharray="3 3"
        />

        {/* Client Terminal (Ticket) Node */}
        <g
          ref={(element) => {
            elementsRef.current["client-node"] = element;
          }}
          transform="translate(115, 110)"
        >
          <circle
            cx="0"
            cy="0"
            r="50"
            stroke="#ffcc4d"
            strokeOpacity="0.16"
            strokeDasharray="3 4"
          />
          <rect
            x="-46"
            y="-30"
            width="92"
            height="60"
            rx="8"
            fill="#ffcc4d"
            fillOpacity="0.08"
            stroke="#ffcc4d"
            strokeWidth="1.8"
          />
          <circle cx="-46" cy="0" r="8" fill="#151515" stroke="#ffcc4d" strokeWidth="1.5" />
          <circle cx="46" cy="0" r="8" fill="#151515" stroke="#ffcc4d" strokeWidth="1.5" />
          <line
            x1="16"
            y1="-30"
            x2="16"
            y2="30"
            stroke="#ffcc4d"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />

          {/* Barcode details on ticket stub */}
          <line
            x1="24"
            y1="-18"
            x2="24"
            y2="18"
            stroke="#ffffff"
            strokeOpacity="0.7"
            strokeWidth="1.5"
          />
          <line
            x1="28"
            y1="-18"
            x2="28"
            y2="18"
            stroke="#ffffff"
            strokeOpacity="0.4"
            strokeWidth="1"
          />
          <line
            x1="33"
            y1="-18"
            x2="33"
            y2="18"
            stroke="#ffcc4d"
            strokeOpacity="0.8"
            strokeWidth="2"
          />
          <line
            x1="38"
            y1="-18"
            x2="38"
            y2="18"
            stroke="#ffffff"
            strokeOpacity="0.6"
            strokeWidth="1.2"
          />

          {/* Micro HUD badge */}
          <rect
            x="-36"
            y="-20"
            width="40"
            height="12"
            rx="3"
            fill="#151515"
            stroke="#ffcc4d"
            strokeWidth="1"
          />
          <text
            x="-16"
            y="-11.5"
            textAnchor="middle"
            fill="#ffcc4d"
            fontSize="6.5"
            fontWeight="900"
            letterSpacing="0.8"
            fontFamily="ui-monospace, monospace"
          >
            CLIENT
          </text>
          <rect x="-36" y="-2" width="34" height="3" rx="1.5" fill="#ffffff" fillOpacity="0.75" />
          <rect x="-36" y="6" width="22" height="3" rx="1.5" fill="#ffcc4d" fillOpacity="0.5" />
        </g>

        {/* Server Core Hub Node */}
        <g
          ref={(element) => {
            elementsRef.current["server-node"] = element;
          }}
          transform="translate(425, 110)"
        >
          {/* Rack brackets */}
          <path
            d="M -50 -36 L -50 -48 L -38 -48"
            stroke="#ffffff"
            strokeOpacity="0.25"
            strokeWidth="1.5"
            fill="none"
          />
          <path
            d="M 50 -36 L 50 -48 L 38 -48"
            stroke="#ffffff"
            strokeOpacity="0.25"
            strokeWidth="1.5"
            fill="none"
          />
          <path
            d="M -50 36 L -50 48 L -38 48"
            stroke="#ffffff"
            strokeOpacity="0.25"
            strokeWidth="1.5"
            fill="none"
          />
          <path
            d="M 50 36 L 50 48 L 38 48"
            stroke="#ffffff"
            strokeOpacity="0.25"
            strokeWidth="1.5"
            fill="none"
          />

          <circle
            cx="0"
            cy="0"
            r="40"
            stroke="#ffffff"
            strokeOpacity="0.12"
            strokeWidth="1.5"
            strokeDasharray="5 4"
          />
          <circle cx="0" cy="0" r="32" fill="#151515" stroke="#ffcc4d" strokeWidth="1.8" />
          <circle
            cx="-14"
            cy="0"
            r="6"
            fill="#151515"
            stroke="#ffffff"
            strokeOpacity="0.4"
            strokeWidth="1"
          />
          <circle
            cx="14"
            cy="0"
            r="6"
            fill="#151515"
            stroke="#ffffff"
            strokeOpacity="0.4"
            strokeWidth="1"
          />
          <circle
            cx="0"
            cy="-14"
            r="6"
            fill="#151515"
            stroke="#ffffff"
            strokeOpacity="0.4"
            strokeWidth="1"
          />
          <circle
            cx="0"
            cy="14"
            r="6"
            fill="#151515"
            stroke="#ffffff"
            strokeOpacity="0.4"
            strokeWidth="1"
          />
          <circle cx="0" cy="0" r="8" fill="#ef4444" fillOpacity="0.85" />
          <circle cx="0" cy="0" r="2.5" fill="#ffffff" />

          {/* Micro HUD badge */}
          <rect
            x="-28"
            y="-45"
            width="56"
            height="11"
            rx="2.5"
            fill="#151515"
            stroke="#ef4444"
            strokeWidth="1"
          />
          <text
            x="0"
            y="-37"
            textAnchor="middle"
            fill="#ef4444"
            fontSize="5.8"
            fontWeight="900"
            letterSpacing="0.8"
            fontFamily="ui-monospace, monospace"
          >
            SERVER // 500
          </text>
        </g>

        {/* Floating Popcorn Cluster 1 */}
        <g
          ref={(element) => {
            elementsRef.current["popcorn-1"] = element;
          }}
          transform="translate(245, 65) rotate(14)"
        >
          <circle cx="0" cy="0" r="7.5" fill="#ffcc4d" />
          <circle cx="6.5" cy="-2.5" r="6" fill="#ffffff" fillOpacity="0.9" />
          <circle cx="4.5" cy="5.5" r="6.5" fill="#ffcc4d" fillOpacity="0.85" />
          <circle cx="-3.5" cy="4.5" r="5" fill="#ffffff" fillOpacity="0.75" />
        </g>

        {/* Floating Popcorn Cluster 2 */}
        <g
          ref={(element) => {
            elementsRef.current["popcorn-2"] = element;
          }}
          transform="translate(295, 155) rotate(-18)"
        >
          <circle cx="0" cy="0" r="7" fill="#ffcc4d" />
          <circle cx="-5.5" cy="-2" r="5.5" fill="#ffffff" fillOpacity="0.9" />
          <circle cx="3.5" cy="4.5" r="5.5" fill="#ffcc4d" fillOpacity="0.85" />
          <circle cx="5" cy="-3.5" r="4.5" fill="#ffffff" fillOpacity="0.8" />
        </g>

        {/* Central Data Packet Diamond */}
        <g
          ref={(element) => {
            elementsRef.current["data-diamond"] = element;
          }}
          transform="translate(270, 110) rotate(45)"
        >
          <rect
            x="-6.5"
            y="-6.5"
            width="13"
            height="13"
            rx="2"
            fill="#ef4444"
            fillOpacity="0.2"
            stroke="#ef4444"
            strokeWidth="1.5"
          />
          <circle cx="0" cy="0" r="2.8" fill="#ffcc4d" />
        </g>

        {/* Scattered static embers */}
        <circle cx="215" cy="85" r="2" fill="#ffcc4d" fillOpacity="0.75" />
        <circle cx="330" cy="75" r="2" fill="#ffffff" fillOpacity="0.7" />
        <circle cx="210" cy="140" r="2" fill="#ef4444" fillOpacity="0.8" />
        <circle cx="335" cy="145" r="2.5" fill="#ffcc4d" fillOpacity="0.6" />

        {/* Micro status footer banner */}
        <text
          x="270"
          y="204"
          textAnchor="middle"
          fill="#ffffff"
          fillOpacity="0.28"
          fontSize="6.8"
          fontWeight="600"
          letterSpacing="1.8"
          fontFamily="ui-monospace, monospace"
        >
          API CONNECTION DESYNC // RETRY TO RESTORE STREAM
        </text>
      </svg>
    </div>
  );
}
