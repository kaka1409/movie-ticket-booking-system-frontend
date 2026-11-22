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
  // Encrypted Smart Ticket (Left)
  {
    id: "encrypted-ticket",
    baseX: 180,
    baseY: 120,
    baseRot: -8,
    radius: 140,
    maxPush: 30,
    freq: 1.15,
    amplitude: 6,
    rotAmplitude: 1.5,
    phase: 0.3,
  },
  // Optical Privacy Shield Vault (Center)
  {
    id: "shield-vault",
    baseX: 360,
    baseY: 110,
    baseRot: 0,
    radius: 150,
    maxPush: 24,
    freq: 0.9,
    amplitude: 5,
    rotAmplitude: 1.2,
    phase: 4.1,
  },
  // Security Token & Digital Session Card (Right)
  {
    id: "security-token",
    baseX: 540,
    baseY: 115,
    baseRot: 9,
    radius: 135,
    maxPush: 28,
    freq: 1.05,
    amplitude: 5,
    rotAmplitude: -1.6,
    phase: 2.4,
  },
  // Digital Key Pass (Bottom Left)
  {
    id: "privacy-key",
    baseX: 85,
    baseY: 185,
    baseRot: -14,
    radius: 95,
    maxPush: 22,
    freq: 1.6,
    amplitude: 6,
    rotAmplitude: 2.2,
    phase: 3.5,
  },
  // Protected Popcorn Cluster (Top Right)
  {
    id: "popcorn-guard",
    baseX: 640,
    baseY: 60,
    baseRot: 14,
    radius: 90,
    maxPush: 25,
    freq: 1.4,
    amplitude: 5.5,
    rotAmplitude: -2.5,
    phase: 1.2,
  },
];

/**
 * Interactive Cinema Privacy Vault Artwork for `/privacy-policy`.
 * - Deep dark canvas (#151515) with PrimeSeat Gold (#ffcc4d) and White (#ffffff).
 * - Central themes: Optical Privacy Shield, Encrypted Smart Ticket, and Secure Session Token.
 * - Organic zero-gravity floating motion with spring-damped cursor repulsion physics.
 */
export default function PrivacyHeroArt() {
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

        // Spring damping
        item.currentX += (item.targetX - item.currentX) * 0.12;
        item.currentY += (item.targetY - item.currentY) * 0.12;

        // Floating sinusoidal waves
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
    const mouseX = ((event.clientX - rect.left) / rect.width) * 720;
    const mouseY = ((event.clientY - rect.top) / rect.height) * 240;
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
      className="relative flex h-full min-h-[200px] w-full items-center justify-center overflow-hidden rounded-2xl border border-(--color-border) bg-[#151515] p-4 select-none sm:min-h-[240px] sm:p-6"
    >
      <svg
        viewBox="0 0 720 240"
        className="h-full w-full max-h-[240px] max-w-[720px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Ambient background grid and concentric radar lines */}
        <g stroke="#ffffff" strokeOpacity="0.04" strokeWidth="1">
          <line x1="30" y1="120" x2="690" y2="120" strokeDasharray="6 6" />
          <line x1="360" y1="15" x2="360" y2="225" strokeDasharray="6 6" />
          <circle cx="360" cy="110" r="95" strokeDasharray="4 6" />
        </g>
        <circle
          cx="360"
          cy="110"
          r="145"
          stroke="#ffcc4d"
          strokeOpacity="0.04"
          strokeDasharray="3 7"
        />

        {/* Diagonal laser guide lines */}
        <line
          x1="50"
          y1="215"
          x2="670"
          y2="25"
          stroke="#ffcc4d"
          strokeOpacity="0.16"
          strokeWidth="1.5"
          strokeDasharray="6 6"
        />
        <line
          x1="80"
          y1="230"
          x2="690"
          y2="40"
          stroke="#ffffff"
          strokeOpacity="0.08"
          strokeWidth="1"
          strokeDasharray="4 8"
        />

        {/* 1. Encrypted Smart Ticket (Left) */}
        <g
          ref={(element) => {
            elementsRef.current["encrypted-ticket"] = element;
          }}
          transform="translate(180, 120) rotate(-8)"
        >
          <rect
            x="-105"
            y="-52"
            width="210"
            height="104"
            rx="12"
            fill="#ffcc4d"
            fillOpacity="0.08"
            stroke="#ffcc4d"
            strokeWidth="2.2"
          />
          <circle cx="-105" cy="0" r="11" fill="#151515" stroke="#ffcc4d" strokeWidth="2" />
          <circle cx="105" cy="0" r="11" fill="#151515" stroke="#ffcc4d" strokeWidth="2" />
          <line
            x1="-24"
            y1="-52"
            x2="-24"
            y2="52"
            stroke="#ffcc4d"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            strokeOpacity="0.8"
          />

          {/* Ticket metadata bars */}
          <rect x="-84" y="-34" width="46" height="7" rx="2" fill="#ffcc4d" />
          <rect x="-84" y="-21" width="34" height="4" rx="2" fill="#ffffff" fillOpacity="0.8" />
          <rect x="-84" y="-12" width="40" height="4" rx="2" fill="#ffffff" fillOpacity="0.5" />

          {/* Privacy stamp replacing generic Admit One */}
          <g transform="translate(-84, 14)">
            <rect
              x="0"
              y="0"
              width="104"
              height="22"
              rx="4"
              fill="#151515"
              stroke="#ffcc4d"
              strokeWidth="1.4"
              strokeDasharray="4 2"
            />
            <text
              x="52"
              y="14"
              textAnchor="middle"
              fill="#ffcc4d"
              fontSize="7.5"
              fontWeight="900"
              letterSpacing="1.2"
              fontFamily="ui-monospace, monospace"
            >
              ENCRYPTED // PRIVACY
            </text>
          </g>

          {/* Right stub: NFC chip & security barcodes */}
          <rect
            x="52"
            y="-34"
            width="22"
            height="18"
            rx="3"
            fill="#151515"
            stroke="#ffcc4d"
            strokeWidth="1.2"
          />
          <line x1="57" y1="-28" x2="69" y2="-28" stroke="#ffcc4d" strokeWidth="1" />
          <line x1="57" y1="-22" x2="69" y2="-22" stroke="#ffcc4d" strokeWidth="1" />
          <line
            x1="2"
            y1="-32"
            x2="2"
            y2="32"
            stroke="#ffffff"
            strokeOpacity="0.7"
            strokeWidth="1.5"
          />
          <line
            x1="8"
            y1="-32"
            x2="8"
            y2="32"
            stroke="#ffcc4d"
            strokeOpacity="0.8"
            strokeWidth="2"
          />
          <line
            x1="15"
            y1="-32"
            x2="15"
            y2="32"
            stroke="#ffffff"
            strokeOpacity="0.5"
            strokeWidth="1.2"
          />
          <line
            x1="22"
            y1="-32"
            x2="22"
            y2="32"
            stroke="#ffcc4d"
            strokeOpacity="0.6"
            strokeWidth="1.8"
          />
        </g>

        {/* 2. Optical Privacy Shield Vault (Center) */}
        <g
          ref={(element) => {
            elementsRef.current["shield-vault"] = element;
          }}
          transform="translate(360, 110)"
        >
          <circle
            cx="0"
            cy="0"
            r="62"
            stroke="#ffcc4d"
            strokeOpacity="0.14"
            strokeDasharray="3 5"
          />
          <path
            d="M 0 -48 L 38 -36 V 10 C 38 34 20 48 0 56 C -20 48 -38 34 -38 10 V -36 Z"
            fill="#ffcc4d"
            fillOpacity="0.08"
            stroke="#ffcc4d"
            strokeWidth="2.5"
          />

          {/* Inner concentric biometric lens */}
          <circle
            cx="0"
            cy="4"
            r="22"
            stroke="#ffffff"
            strokeOpacity="0.25"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
          <circle cx="0" cy="4" r="14" fill="#151515" stroke="#ffcc4d" strokeWidth="1.8" />
          <path
            d="M -5 4 L -1 8 L 7 -1"
            stroke="#ffcc4d"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Micro HUD badge */}
          <rect
            x="-28"
            y="-62"
            width="56"
            height="12"
            rx="3"
            fill="#151515"
            stroke="#ffcc4d"
            strokeWidth="1"
          />
          <text
            x="0"
            y="-53.5"
            textAnchor="middle"
            fill="#ffcc4d"
            fontSize="6.5"
            fontWeight="900"
            letterSpacing="1.2"
            fontFamily="ui-monospace, monospace"
          >
            DATA VAULT
          </text>
        </g>

        {/* 3. Security Token & Digital Session Card (Right) */}
        <g
          ref={(element) => {
            elementsRef.current["security-token"] = element;
          }}
          transform="translate(540, 115) rotate(9)"
        >
          <rect
            x="-95"
            y="-48"
            width="190"
            height="96"
            rx="12"
            fill="#ffffff"
            fillOpacity="0.04"
            stroke="#ffffff"
            strokeWidth="1.8"
            strokeDasharray="6 3"
          />
          <rect x="-75" y="-32" width="46" height="6" rx="2" fill="#ffffff" fillOpacity="0.75" />
          <rect x="-75" y="-20" width="32" height="4" rx="2" fill="#ffffff" fillOpacity="0.4" />

          {/* Padlock icon tile */}
          <g transform="translate(48, -4)">
            <circle
              cx="0"
              cy="0"
              r="18"
              fill="#151515"
              stroke="#ffffff"
              strokeOpacity="0.7"
              strokeWidth="1.5"
            />
            <rect x="-7" y="-2" width="14" height="12" rx="2.5" fill="#ffcc4d" />
            <path
              d="M -4 -2 V -7 A 4 4 0 0 1 4 -7 V -2"
              fill="none"
              stroke="#ffcc4d"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="0" cy="4" r="1.5" fill="#151515" />
          </g>

          <text
            x="-75"
            y="18"
            fill="#ffffff"
            fillOpacity="0.75"
            fontSize="7.5"
            fontWeight="800"
            letterSpacing="1"
            fontFamily="ui-monospace, monospace"
          >
            TOKEN: SHA-256 VALID
          </text>
          <text
            x="-75"
            y="29"
            fill="#ffcc4d"
            fillOpacity="0.6"
            fontSize="6.5"
            fontWeight="700"
            letterSpacing="0.8"
            fontFamily="ui-monospace, monospace"
          >
            HttpOnly · Strict · Secure
          </text>
        </g>

        {/* 4. Digital Key Pass (Bottom Left) */}
        <g
          ref={(element) => {
            elementsRef.current["privacy-key"] = element;
          }}
          transform="translate(85, 185) rotate(-14)"
        >
          <circle cx="-12" cy="0" r="12" stroke="#ffcc4d" strokeWidth="2" fill="#151515" />
          <circle cx="-12" cy="0" r="4.5" fill="#ffcc4d" />
          <line
            x1="0"
            y1="0"
            x2="32"
            y2="0"
            stroke="#ffcc4d"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <line
            x1="18"
            y1="0"
            x2="18"
            y2="8"
            stroke="#ffcc4d"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <line
            x1="28"
            y1="0"
            x2="28"
            y2="10"
            stroke="#ffcc4d"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </g>

        {/* 5. Protected Popcorn Cluster (Top Right) */}
        <g
          ref={(element) => {
            elementsRef.current["popcorn-guard"] = element;
          }}
          transform="translate(640, 60) rotate(14)"
        >
          <circle cx="0" cy="0" r="18" stroke="#ffffff" strokeOpacity="0.1" strokeDasharray="2 3" />
          <circle cx="0" cy="0" r="7.5" fill="#ffcc4d" />
          <circle cx="6.5" cy="-2.5" r="6" fill="#ffffff" fillOpacity="0.9" />
          <circle cx="4.5" cy="5.5" r="6.5" fill="#ffcc4d" fillOpacity="0.85" />
          <circle cx="-3.5" cy="4.5" r="5" fill="#ffffff" fillOpacity="0.75" />
        </g>

        {/* Ambient floating embers and data sparks */}
        <circle cx="280" cy="48" r="3" fill="#ffcc4d" fillOpacity="0.85" />
        <circle cx="440" cy="42" r="2.5" fill="#ffffff" fillOpacity="0.8" />
        <circle cx="490" cy="180" r="3" fill="#ffcc4d" fillOpacity="0.75" />
        <circle cx="240" cy="190" r="2.5" fill="#ffffff" fillOpacity="0.65" />
        <circle cx="45" cy="75" r="3" fill="#ffcc4d" fillOpacity="0.6" />

        {/* Micro status footer banner */}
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
          PRIMESEAT PRIVACY PROTOCOL // 256-BIT ENCRYPTION // ZERO-KNOWLEDGE LOGS
        </text>
      </svg>
    </div>
  );
}
