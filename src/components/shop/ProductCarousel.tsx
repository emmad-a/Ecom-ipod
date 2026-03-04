"use client";

import { useCallback, useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import type { Product } from "@/types/product";

interface ProductCarouselProps {
  products: Product[];
  onProductFocus: (product: Product) => void;
  onProductClick: (product: Product, index: number) => void;
  scrollRef: React.RefObject<HTMLDivElement | null>;
}

export default function ProductCarousel({
  products,
  onProductFocus,
  onProductClick,
  scrollRef,
}: ProductCarouselProps) {
  const [focusedIndex, setFocusedIndex] = useState(0);

  const detectFocus = useCallback(() => {
    const container = scrollRef.current;
    if (!container) return;

    const containerRect = container.getBoundingClientRect();
    const centerX = containerRect.width / 2;
    const cards = container.querySelectorAll("[data-product-index]");

    let closestIndex = 0;
    let closestDistance = Infinity;

    cards.forEach((card) => {
      const cardRect = card.getBoundingClientRect();
      const cardCenter = cardRect.left - containerRect.left + cardRect.width / 2;
      const distance = Math.abs(cardCenter - centerX);
      const idx = parseInt(card.getAttribute("data-product-index") || "0");

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = idx;
      }
    });

    if (closestIndex !== focusedIndex) {
      setFocusedIndex(closestIndex);
      onProductFocus(products[closestIndex]);
    }
  }, [focusedIndex, onProductFocus, products, scrollRef]);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    container.addEventListener("scroll", detectFocus, { passive: true });
    detectFocus();
    return () => container.removeEventListener("scroll", detectFocus);
  }, [detectFocus, scrollRef]);

  // Mouse wheel → horizontal scroll
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      container.scrollLeft += e.deltaY + e.deltaX;
    };

    container.addEventListener("wheel", handleWheel, { passive: false });
    return () => container.removeEventListener("wheel", handleWheel);
  }, [scrollRef]);

  return (
    <div
      ref={scrollRef}
      className="absolute top-0 left-0 right-0 bottom-[220px] sm:bottom-[260px] overflow-x-auto overflow-y-hidden scrollbar-hide flex items-center"
    >
      <div
        className="flex items-center gap-8 sm:gap-[60px]"
        style={{
          paddingLeft: "calc(50vw - 80px)",
          paddingRight: "calc(50vw - 80px)",
        }}
      >
        {products.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            index={index}
            isFocused={index === focusedIndex}
            onClick={() => onProductClick(product, index)}
          />
        ))}
      </div>
    </div>
  );
}
