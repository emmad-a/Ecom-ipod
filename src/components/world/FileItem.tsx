"use client";

import { motion } from "motion/react";
import type { WorldItem } from "@/types/world";

interface FileItemProps {
  item: WorldItem;
}

const iconMap: Record<string, string> = {
  folder: "📁",
  txt: "📄",
  mp4: "🎬",
  jpg: "🖼️",
  png: "🖼️",
  pdf: "📑",
};

const sizeMap = {
  sm: "w-16",
  md: "w-20",
  lg: "w-24",
};

export default function FileItem({ item }: FileItemProps) {
  return (
    <motion.div
      drag
      dragMomentum={false}
      whileDrag={{ scale: 1.1, zIndex: 50 }}
      className="absolute flex flex-col items-center cursor-grab active:cursor-grabbing select-none"
      style={{
        left: `${item.position.x}%`,
        top: `${item.position.y}%`,
      }}
    >
      <div
        className={`${sizeMap[item.size]} aspect-square flex items-center justify-center text-3xl rounded-lg ${
          item.type === "folder"
            ? "bg-white/40"
            : item.fileType === "mp4" || item.fileType === "jpg"
              ? "bg-gray-800 text-white"
              : "bg-white/60"
        } shadow-sm backdrop-blur-sm`}
      >
        {item.fileType === "mp4" || item.fileType === "jpg" ? (
          <div className="relative w-full h-full rounded-lg overflow-hidden bg-gray-700 flex items-center justify-center">
            <span className="text-2xl">{iconMap[item.fileType]}</span>
            {item.fileType === "mp4" && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-8 h-8 bg-white/30 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <span className="text-white text-xs ml-0.5">▶</span>
                </div>
              </div>
            )}
          </div>
        ) : (
          <span>{iconMap[item.fileType] || "📄"}</span>
        )}
      </div>
      <span className="mt-1.5 text-[11px] font-medium text-black/80 bg-blue-500/0 px-1 py-0.5 rounded text-center max-w-[100px] truncate hover:bg-blue-500 hover:text-white transition-colors">
        {item.name}
      </span>
    </motion.div>
  );
}
