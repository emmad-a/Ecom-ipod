"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import type { Product } from "@/types/product";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";
import ProductRotationViewer from "./ProductRotationViewer";

interface ProductDetailDrawerProps {
  product: Product;
  products: Product[];
  currentIndex: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function ProductDetailDrawer({
  product,
  products,
  currentIndex,
  onClose,
  onNavigate,
}: ProductDetailDrawerProps) {
  const { dispatch } = useCart();
  const [selectedSize, setSelectedSize] = useState<string | undefined>(
    product.sizes?.[0]
  );
  const [selectedFormat, setSelectedFormat] = useState<string | undefined>(
    product.formats?.[0]
  );
  const [added, setAdded] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  // Reset selections when product changes
  useEffect(() => {
    setSelectedSize(product.sizes?.[0]);
    setSelectedFormat(product.formats?.[0]);
    setAdded(false);
    setShowInfo(false);
  }, [product]);

  const handleAddToCart = () => {
    dispatch({
      type: "ADD_ITEM",
      payload: { product, size: selectedSize, format: selectedFormat },
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handlePrev = () => {
    const prevIndex = currentIndex > 0 ? currentIndex - 1 : products.length - 1;
    onNavigate(prevIndex);
  };

  const handleNext = () => {
    const nextIndex = currentIndex < products.length - 1 ? currentIndex + 1 : 0;
    onNavigate(nextIndex);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-50 bg-[var(--bg-primary)] flex flex-col"
    >
      {/* Header - back button + product name + price */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="flex items-center justify-between px-4 sm:px-6 pt-4 sm:pt-5 pb-2"
      >
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={onClose}
            className="shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors text-black text-sm"
          >
            ←
          </button>
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-[10px] border border-black px-1.5 py-0.5 font-bold tracking-wider shrink-0">
              {product.category}
            </span>
            <span className="text-sm sm:text-lg font-bold truncate">{product.name}</span>
          </div>
        </div>
        <span className="text-sm font-semibold text-gray-800 shrink-0 ml-3">
          {formatPrice(product.price, product.currency)}
        </span>
      </motion.div>

      {/* Product visual - takes most of the screen */}
      <div className="flex-1 flex items-center justify-center overflow-hidden">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", damping: 25, stiffness: 200, delay: 0.1 }}
        >
          {product.video ? (
            <video
              key={product.id}
              src={product.video}
              autoPlay
              loop
              muted
              playsInline
              className="max-h-[50vh] sm:max-h-[55vh] w-auto object-contain"
            />
          ) : (
            <ProductRotationViewer
              category={product.category}
              color={product.color}
            />
          )}
        </motion.div>
      </div>

      {/* Bottom info panel - toggleable */}
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="px-4 sm:px-6 pb-20 sm:pb-20"
      >
        {!showInfo ? (
          <button
            onClick={() => setShowInfo(true)}
            className="w-full py-3 bg-black text-white text-sm font-bold tracking-wider rounded-lg hover:bg-gray-800 transition-colors"
          >
            ADD TO CART — {formatPrice(product.price, product.currency)}
          </button>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            {/* Description */}
            <p className="text-sm text-gray-600">{product.description}</p>

            {/* Size selector */}
            {product.sizes && (
              <div>
                <span className="text-xs font-bold tracking-wider block mb-2">SIZE</span>
                <div className="flex gap-2 flex-wrap">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-3 py-1.5 text-xs font-semibold border transition-colors ${
                        selectedSize === size
                          ? "bg-black text-white border-black"
                          : "border-gray-300 hover:border-black"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Format selector */}
            {product.formats && (
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold tracking-wider">FORMAT</span>
                <select
                  value={selectedFormat}
                  onChange={(e) => setSelectedFormat(e.target.value)}
                  className="text-sm border border-gray-300 px-2 py-1 rounded bg-white"
                >
                  {product.formats.map((f) => (
                    <option key={f} value={f}>{f}</option>
                  ))}
                </select>
              </div>
            )}

            {/* Add to cart button */}
            <button
              onClick={handleAddToCart}
              className={`w-full py-3.5 text-sm font-bold tracking-wider transition-all duration-300 rounded-lg ${
                added
                  ? "bg-green-600 text-white"
                  : "bg-black text-white hover:bg-gray-800"
              }`}
            >
              {added ? "ADDED ✓" : `ADD TO CART — ${formatPrice(product.price, product.currency)}`}
            </button>
          </motion.div>
        )}
      </motion.div>

      {/* Pill navigation - like reference site */}
      <div className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-50">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.25 }}
          className="flex items-center gap-5 bg-[#1a1a1a] rounded-full px-6 py-3"
        >
          <button
            onClick={handlePrev}
            className="text-white/80 hover:text-white text-sm font-bold transition-colors"
          >
            ◀
          </button>
          <button
            onClick={onClose}
            className="text-white/80 hover:text-white text-sm font-bold transition-colors"
          >
            ✕
          </button>
          <button
            onClick={handleNext}
            className="text-white/80 hover:text-white text-sm font-bold transition-colors"
          >
            ▶
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}
