"use client";

import { useCart } from "@/context/CartContext";

export default function CartBadge() {
  const { state } = useCart();

  if (state.totalItems === 0) return null;

  return (
    <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
      {state.totalItems}
    </span>
  );
}
