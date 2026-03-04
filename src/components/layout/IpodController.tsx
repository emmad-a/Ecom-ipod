"use client";

import { useCallback, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface IpodControllerProps {
  onMenu: () => void;
  onPrev: () => void;
  onNext: () => void;
  onCenter: () => void;
  onRotate?: (direction: "cw" | "ccw") => void;
  isMenuOpen: boolean;
  theme?: "dark" | "light";
}

export default function IpodController({
  onMenu,
  onPrev,
  onNext,
  onCenter,
  onRotate,
  isMenuOpen,
  theme = "dark",
}: IpodControllerProps) {
  const wheelRef = useRef<HTMLDivElement>(null);
  const lastAngleRef = useRef<number | null>(null);
  const accumulatedRef = useRef(0);
  const [isPressed, setIsPressed] = useState(false);

  const getAngle = useCallback((clientX: number, clientY: number) => {
    if (!wheelRef.current) return 0;
    const rect = wheelRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    return Math.atan2(clientY - centerY, clientX - centerX) * (180 / Math.PI);
  }, []);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent) => {
      setIsPressed(true);
      lastAngleRef.current = getAngle(e.clientX, e.clientY);
      accumulatedRef.current = 0;
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
    },
    [getAngle]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (lastAngleRef.current === null) return;
      const angle = getAngle(e.clientX, e.clientY);
      let delta = angle - lastAngleRef.current;
      if (delta > 180) delta -= 360;
      if (delta < -180) delta += 360;
      accumulatedRef.current += delta;
      lastAngleRef.current = angle;

      if (Math.abs(accumulatedRef.current) > 20) {
        onRotate?.(accumulatedRef.current > 0 ? "cw" : "ccw");
        accumulatedRef.current = 0;
      }
    },
    [getAngle, onRotate]
  );

  const handlePointerUp = useCallback(() => {
    setIsPressed(false);
    lastAngleRef.current = null;
    accumulatedRef.current = 0;
  }, []);

  const isDark = theme === "dark";

  return (
    <div className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-40">
      <div
        ref={wheelRef}
        className={cn(
          "ipod-wheel relative w-[160px] h-[160px] sm:w-[200px] sm:h-[200px] rounded-full flex items-center justify-center transition-colors duration-500",
          isDark ? "bg-[#1a1a1a]" : "bg-[#d4d4d4]",
          isPressed && (isDark ? "bg-[#222]" : "bg-[#c8c8c8]")
        )}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
      >
        {/* MENU / X button - top */}
        <button
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            onMenu();
          }}
          className={cn(
            "absolute top-3 sm:top-5 left-1/2 -translate-x-1/2 text-[10px] sm:text-xs font-bold tracking-wider transition-colors z-10",
            isDark ? "text-white/80 hover:text-white" : "text-black/60 hover:text-black"
          )}
        >
          {isMenuOpen ? "✕" : "MENU"}
        </button>

        {/* Prev button - left */}
        <button
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            onPrev();
          }}
          className={cn(
            "absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 text-base sm:text-lg font-bold transition-colors z-10",
            isDark ? "text-white/80 hover:text-white" : "text-black/60 hover:text-black"
          )}
        >
          ◀◀
        </button>

        {/* Next button - right */}
        <button
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          className={cn(
            "absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 text-base sm:text-lg font-bold transition-colors z-10",
            isDark ? "text-white/80 hover:text-white" : "text-black/60 hover:text-black"
          )}
        >
          ▶▶
        </button>

        {/* Center button */}
        <button
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            onCenter();
          }}
          className={cn(
            "w-[55px] h-[55px] sm:w-[70px] sm:h-[70px] rounded-full transition-all duration-200 active:scale-95 z-10",
            isDark
              ? "bg-[#333] hover:bg-[#3a3a3a]"
              : "bg-[#b0b0b0] hover:bg-[#a0a0a0]"
          )}
        />
      </div>
    </div>
  );
}
