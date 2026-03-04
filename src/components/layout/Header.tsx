"use client";

import { BRAND_NAME } from "@/lib/constants";
import { AnimatePresence, motion } from "motion/react";

interface HeaderProps {
  category?: string;
  productName?: string;
}

export default function Header({ category, productName }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4">
      <div className="bg-black text-white px-2.5 sm:px-3 py-1 sm:py-1.5 text-[10px] sm:text-xs font-bold tracking-wider shrink-0">
        {BRAND_NAME}
      </div>

      <AnimatePresence mode="wait">
        {category && (
          <motion.div
            key={`${category}-${productName}`}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.3 }}
            className="flex items-center gap-2 sm:gap-3 min-w-0"
          >
            <span className="border border-black px-1.5 sm:px-2 py-0.5 text-[8px] sm:text-[10px] font-bold tracking-wider shrink-0">
              {category}
            </span>
            <span className="text-xs sm:text-sm font-semibold tracking-wide truncate">
              {productName}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
