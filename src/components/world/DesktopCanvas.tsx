"use client";

import FileItem from "./FileItem";
import worldItemsData from "@/data/world-items.json";
import type { WorldItem } from "@/types/world";

const worldItems = worldItemsData as WorldItem[];

export default function DesktopCanvas() {
  return (
    <div className="relative w-full h-screen overflow-hidden" data-theme="world">
      {/* macOS-style menu bar */}
      <div className="absolute top-0 left-0 right-0 h-7 bg-white/70 backdrop-blur-md flex items-center px-4 z-10 text-[11px] font-medium text-black/80" style={{ marginTop: "0", top: "0" }}>
        <span className="font-bold mr-5">Finder</span>
        <span className="mr-5 opacity-70">File</span>
        <span className="mr-5 opacity-70">Edit</span>
        <span className="mr-5 opacity-70">View</span>
        <span className="mr-5 opacity-70">Go</span>
        <span className="mr-5 opacity-70">Window</span>
        <span className="mr-5 opacity-70">Help</span>
        <div className="ml-auto flex items-center gap-3">
          <span className="text-[10px]">
            {new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </span>
        </div>
      </div>

      {/* Desktop area */}
      <div className="absolute inset-0 pt-7 bg-gradient-to-br from-[#8e8e93] via-[#a2a2a7] to-[#c0c0c5]">
        {worldItems.map((item) => (
          <FileItem key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
