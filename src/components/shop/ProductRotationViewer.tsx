"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import ProductSVG from "./ProductSVG";

interface ProductRotationViewerProps {
  category: string;
  color: string;
}

const rotationLabels = ["FRONT", "SIDE", "BACK", "SIDE"];

export default function ProductRotationViewer({
  category,
  color,
}: ProductRotationViewerProps) {
  const [rotation, setRotation] = useState(0);
  const [direction, setDirection] = useState(1);
  const [size, setSize] = useState(180);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => setSize(window.innerWidth < 640 ? 130 : 180);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  const startXRef = useRef<number | null>(null);
  const lastRotation = useRef(rotation);

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    startXRef.current = e.clientX;
    lastRotation.current = rotation;
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  }, [rotation]);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (startXRef.current === null) return;
    const deltaX = e.clientX - startXRef.current;
    const threshold = 60;

    if (Math.abs(deltaX) >= threshold) {
      const steps = Math.floor(Math.abs(deltaX) / threshold);
      const newDir = deltaX > 0 ? 1 : -1;
      setDirection(newDir);
      const newRotation = (lastRotation.current + steps * newDir + 400) % 4;
      setRotation(newRotation);
    }
  }, []);

  const handlePointerUp = useCallback(() => {
    startXRef.current = null;
  }, []);

  const goTo = (dir: number) => {
    setDirection(dir);
    setRotation((prev) => (prev + dir + 4) % 4);
  };

  return (
    <div className="flex flex-col items-center gap-3">
      {/* Rotation viewer */}
      <div
        ref={containerRef}
        className="relative cursor-grab active:cursor-grabbing touch-none select-none"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={rotation}
            initial={{ opacity: 0, rotateY: direction > 0 ? 30 : -30 }}
            animate={{ opacity: 1, rotateY: 0 }}
            exit={{ opacity: 0, rotateY: direction > 0 ? -30 : 30 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            style={{ perspective: 800 }}
          >
            <ProductSVG
              category={category}
              color={color}
              rotation={rotation}
              size={size}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Rotation controls */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => goTo(-1)}
          className="w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-xs text-gray-500 transition-colors"
        >
          ‹
        </button>

        {/* Dot indicators */}
        <div className="flex items-center gap-2">
          {[0, 1, 2, 3].map((i) => (
            <button
              key={i}
              onClick={() => {
                setDirection(i > rotation ? 1 : -1);
                setRotation(i);
              }}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${
                i === rotation
                  ? "bg-black w-4"
                  : "bg-gray-300 hover:bg-gray-400"
              }`}
            />
          ))}
        </div>

        <button
          onClick={() => goTo(1)}
          className="w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-xs text-gray-500 transition-colors"
        >
          ›
        </button>
      </div>

      {/* Label */}
      <span className="text-[10px] text-gray-400 tracking-widest font-medium">
        {rotationLabels[rotation]} — DRAG TO ROTATE
      </span>
    </div>
  );
}
