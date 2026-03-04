"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import type { Product } from "@/types/product";
import ProductSVG from "./ProductSVG";

interface ProductCardProps {
  product: Product;
  index: number;
  isFocused: boolean;
  onClick: () => void;
}

const svgSizeMap = {
  sm: 65,
  md: 95,
  lg: 130,
};

const videoMaxMap = {
  sm: 120,
  md: 170,
  lg: 200,
};

export default function ProductCard({ product, index, isFocused, onClick }: ProductCardProps) {
  const svgSize = svgSizeMap[product.floatSize];
  const vidMax = videoMaxMap[product.floatSize];
  const [rotation, setRotation] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Auto-rotate SVG products continuously
  useEffect(() => {
    if (product.video) return; // skip for video products
    const speed = 2200 + index * 300;
    const interval = setInterval(() => {
      setRotation((r) => (r + 1) % 4);
    }, speed);
    return () => clearInterval(interval);
  }, [index, product.video]);

  // Play/pause video based on focus
  useEffect(() => {
    if (!videoRef.current) return;
    videoRef.current.play().catch(() => {});
  }, [isFocused]);

  return (
    <div
      data-product-index={index}
      onClick={onClick}
      className="shrink-0 flex flex-col items-center justify-center cursor-pointer"
    >
      <motion.div
        animate={{
          scale: isFocused ? 1.15 : 0.9,
          opacity: isFocused ? 1 : 0.6,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="drop-shadow-md hover:drop-shadow-lg transition-[filter] duration-300"
      >
        {product.video ? (
          <video
            ref={videoRef}
            src={product.video}
            autoPlay
            loop
            muted
            playsInline
            className="pointer-events-none"
            style={{ maxHeight: vidMax, maxWidth: vidMax, width: "auto", height: "auto" }}
          />
        ) : (
          <ProductSVG
            category={product.category}
            color={product.color}
            rotation={rotation}
            size={svgSize}
          />
        )}
      </motion.div>
    </div>
  );
}
