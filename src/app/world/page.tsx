"use client";

import { useState } from "react";
import { AnimatePresence } from "motion/react";
import Header from "@/components/layout/Header";
import IpodController from "@/components/layout/IpodController";
import MenuOverlay from "@/components/layout/MenuOverlay";
import DesktopCanvas from "@/components/world/DesktopCanvas";

export default function WorldPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="relative h-screen w-screen overflow-hidden">
      <Header />

      <DesktopCanvas />

      <IpodController
        onMenu={() => setIsMenuOpen(!isMenuOpen)}
        onPrev={() => {}}
        onNext={() => {}}
        onCenter={() => {}}
        isMenuOpen={isMenuOpen}
        theme="light"
      />

      <AnimatePresence>
        {isMenuOpen && (
          <MenuOverlay
            onClose={() => setIsMenuOpen(false)}
            onNavigate={() => setIsMenuOpen(false)}
            activeSection="world"
          />
        )}
      </AnimatePresence>
    </div>
  );
}
