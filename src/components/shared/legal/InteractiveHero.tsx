"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** One floating artwork piece: base position in viewBox units plus motion tuning. */
export interface InteractiveHeroItem {
  id: string;
  baseX: number;
  baseY: number;
  baseRot: number;
  /** Cursor-repulsion radius in viewBox units. */
  radius: number;
  maxPush: number;
  freq: number;
  amplitude: number;
  rotAmplitude: number;
  phase: number;
}

export type HeroItemConfig = Omit<
  InteractiveHeroItem,
  "currentX" | "currentY" | "targetX" | "targetY"
>;

/** Registers an item's `<g>` node so the rAF loop can move it — pass to `ref`. */
export type RegisterHeroItem = (id: string) => (element: SVGGElement | null) => void;

/**
 * Shared engine for the legal-page hero banners: organic sinusoidal float plus
 * spring-damped cursor repulsion over a fixed viewBox. Each page supplies its
 * own `items` config and SVG artwork through the render prop — artwork `<g>`
 * nodes get their `ref` from `registerItem(id)`. Decorative only: aria-hidden,
 * pointer-driven, no input.
 */
export default function InteractiveHero({
  items,
  viewWidth = 720,
  viewHeight = 240,
  className,
  fitToView = true,
  children,
}: {
  items: HeroItemConfig[];
  viewWidth?: number;
  viewHeight?: number;
  /** Container classes — defaults to the bordered card the legal pages share. */
  className?: string;
  /** Cap the svg at the viewBox size (card banners); false lets it fill a fixed-height strip. */
  fitToView?: boolean;
  children: (registerItem: RegisterHeroItem) => ReactNode;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const elementsRef = useRef<Record<string, SVGGElement | null>>({});
  const itemsRef = useRef<InteractiveItemState[]>(
    items.map((item) => ({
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
    mouseRef.current = {
      x: ((event.clientX - rect.left) / rect.width) * viewWidth,
      y: ((event.clientY - rect.top) / rect.height) * viewHeight,
      active: true,
    };
  };

  const handlePointerLeave = () => {
    mouseRef.current.active = false;
  };

  const registerItem: RegisterHeroItem = (id) => (element) => {
    elementsRef.current[id] = element;
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-hidden="true"
      className={
        className ??
        "relative flex h-full min-h-[200px] w-full items-center justify-center overflow-hidden rounded-2xl border border-(--color-border) bg-[#151515] p-4 select-none sm:min-h-[240px] sm:p-6"
      }
    >
      <svg
        viewBox={`0 0 ${viewWidth} ${viewHeight}`}
        className="h-full w-full"
        style={fitToView ? { maxHeight: viewHeight, maxWidth: viewWidth } : undefined}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {children(registerItem)}
      </svg>
    </div>
  );
}

interface InteractiveItemState extends InteractiveHeroItem {
  currentX: number;
  currentY: number;
  targetX: number;
  targetY: number;
}
