"use client";

import { useState } from "react";
import { motion } from "motion/react";
import eventsData from "@/data/events.json";
import type { TourEvent } from "@/types/event";

const events = eventsData as TourEvent[];

export default function TourSection({ onClose }: { onClose: () => void }) {
  const [activeTab, setActiveTab] = useState<"tournee" | "live">("tournee");
  const filtered = events.filter((e) => e.type === activeTab);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-heavy flex items-center justify-center"
    >
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 50, opacity: 0 }}
        transition={{ type: "spring", damping: 25 }}
        className="bg-white/90 backdrop-blur-heavy rounded-2xl w-full max-w-lg max-h-[70vh] overflow-hidden mx-4"
      >
        {/* Tabs */}
        <div className="flex items-center gap-4 px-6 pt-5 pb-3">
          <button
            onClick={() => setActiveTab("tournee")}
            className={`text-sm font-bold tracking-wider ${
              activeTab === "tournee" ? "text-black" : "text-gray-400"
            }`}
          >
            TOURNÉE
          </button>
          <button
            onClick={() => setActiveTab("live")}
            className={`text-sm font-bold tracking-wider border px-2 py-0.5 ${
              activeTab === "live"
                ? "border-black text-black"
                : "border-gray-300 text-gray-400"
            }`}
          >
            LIVE
          </button>
        </div>

        {/* Events list */}
        <div className="px-6 pb-4 overflow-y-auto max-h-[45vh]">
          {filtered.map((event, i) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.03 }}
              className="py-2 text-sm"
            >
              <span className="font-mono inline-block w-16">{event.displayDate}</span>
              <span className="mx-1">-</span>
              <span className="font-semibold">{event.city}</span>
              <span className="text-gray-500 ml-2">{event.venue}</span>
              {event.isSoldOut && (
                <span className="ml-2 text-[10px] bg-red-600 text-white px-1.5 py-0.5 font-bold">
                  SOLD OUT
                </span>
              )}
            </motion.div>
          ))}
        </div>

        {/* Close / CTA */}
        <div className="px-6 pb-5">
          <button className="w-full py-3 bg-gray-100 text-sm font-bold tracking-wider rounded-lg hover:bg-gray-200 transition-colors">
            TOURNÉE
          </button>
        </div>

        {/* Mini nav */}
        <div className="flex justify-center pb-4">
          <div className="flex items-center gap-4 bg-[#1a1a1a] rounded-full px-6 py-3">
            <button className="text-white/80 hover:text-white text-sm font-bold">◀◀</button>
            <button onClick={onClose} className="text-white/80 hover:text-white text-sm font-bold">✕</button>
            <button className="text-white/80 hover:text-white text-sm font-bold">▶▶</button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
