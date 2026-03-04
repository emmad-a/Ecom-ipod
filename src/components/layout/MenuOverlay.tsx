"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

interface MenuOverlayProps {
  onClose: () => void;
  onNavigate: (section: string) => void;
  activeSection: string;
}

const menuItems = [
  { label: "SHOP", href: "/", section: "shop" },
  { label: "WORLD", href: "/world", section: "world" },
  { label: "TOURNÉE", href: "#tournee", section: "tournee" },
];

export default function MenuOverlay({ onClose, onNavigate, activeSection }: MenuOverlayProps) {
  const { state } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-x-0 bottom-[185px] sm:bottom-[220px] z-30 flex items-end justify-center"
    >
      <motion.nav
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 20, opacity: 0 }}
        transition={{ duration: 0.3, delay: 0.05 }}
        className="flex items-center gap-1 bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden"
      >
        {menuItems.map((item) => (
          <Link
            key={item.section}
            href={item.href}
            onClick={() => {
              onNavigate(item.section);
              onClose();
            }}
            className={`px-5 py-3 text-sm font-semibold tracking-wider transition-colors ${
              activeSection === item.section
                ? "bg-black text-white"
                : "text-black hover:bg-gray-100"
            }`}
          >
            {item.label}
          </Link>
        ))}

        {/* Cart button */}
        <button
          onClick={() => {
            onNavigate("cart");
            onClose();
          }}
          className="relative px-4 py-3 text-black hover:bg-gray-100 transition-colors"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 01-8 0" />
          </svg>
          {state.totalItems > 0 && (
            <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              {state.totalItems}
            </span>
          )}
        </button>
      </motion.nav>
    </motion.div>
  );
}
