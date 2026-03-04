"use client";

import { useState, useRef, useCallback } from "react";
import { AnimatePresence, motion } from "motion/react";
import Header from "@/components/layout/Header";
import IpodController from "@/components/layout/IpodController";
import MenuOverlay from "@/components/layout/MenuOverlay";
import ProductCarousel from "@/components/shop/ProductCarousel";
import ProductDetailDrawer from "@/components/shop/ProductDetailDrawer";
import TourSection from "@/components/tour/TourSection";
import CartView from "@/components/cart/CartView";
import productsData from "@/data/products.json";
import type { Product } from "@/types/product";
import { formatPrice } from "@/lib/utils";

const products = productsData as Product[];

export default function Home() {
  const [focusedProduct, setFocusedProduct] = useState<Product>(products[0]);
  const [selectedProduct, setSelectedProduct] = useState<{
    product: Product;
    index: number;
  } | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("shop");
  const [showTour, setShowTour] = useState(false);
  const [showCart, setShowCart] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToProduct = useCallback(
    (direction: "left" | "right") => {
      const container = scrollRef.current;
      if (!container) return;

      const containerRect = container.getBoundingClientRect();
      const centerX = containerRect.width / 2;
      const cards = container.querySelectorAll("[data-product-index]");

      // Find the currently centered card
      let currentIdx = 0;
      let closestDist = Infinity;
      cards.forEach((card) => {
        const r = card.getBoundingClientRect();
        const cardCenter = r.left - containerRect.left + r.width / 2;
        const dist = Math.abs(cardCenter - centerX);
        const idx = parseInt(card.getAttribute("data-product-index") || "0");
        if (dist < closestDist) {
          closestDist = dist;
          currentIdx = idx;
        }
      });

      // Get the next/prev card
      const targetIdx = direction === "right"
        ? Math.min(currentIdx + 1, cards.length - 1)
        : Math.max(currentIdx - 1, 0);

      const targetCard = container.querySelector(
        `[data-product-index="${targetIdx}"]`
      );
      if (!targetCard) return;

      const targetRect = targetCard.getBoundingClientRect();
      const targetCenter =
        targetRect.left - containerRect.left + targetRect.width / 2;
      container.scrollBy({ left: targetCenter - centerX, behavior: "smooth" });
    },
    []
  );

  const handleNavigate = (section: string) => {
    setActiveSection(section);
    if (section === "tournee") {
      setShowTour(true);
    } else if (section === "cart") {
      setShowCart(true);
    }
  };

  const handleProductClick = (product: Product, index: number) => {
    setSelectedProduct({ product, index });
  };

  const handleDrawerNavigate = (index: number) => {
    setSelectedProduct({ product: products[index], index });
  };

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[var(--bg-primary)]">
      {/* Header */}
      <Header
        category={focusedProduct.category}
        productName={focusedProduct.name}
      />

      {/* Product Carousel */}
      <ProductCarousel
        products={products}
        onProductFocus={setFocusedProduct}
        onProductClick={handleProductClick}
        scrollRef={scrollRef}
      />

      {/* Mobile product button */}
      {!selectedProduct && (
        <div className="fixed bottom-[190px] sm:bottom-[230px] left-1/2 -translate-x-1/2 z-30">
          <AnimatePresence mode="wait">
            <motion.button
              key={focusedProduct.id}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.2 }}
              onClick={() => {
                const idx = products.findIndex((p) => p.id === focusedProduct.id);
                handleProductClick(focusedProduct, idx);
              }}
              className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-full text-xs font-bold tracking-wider shadow-lg hover:bg-gray-800 transition-colors"
            >
              <span>{focusedProduct.name}</span>
              <span className="opacity-60">—</span>
              <span>{formatPrice(focusedProduct.price, focusedProduct.currency)}</span>
            </motion.button>
          </AnimatePresence>
        </div>
      )}

      {/* iPod Controller */}
      {!selectedProduct && (
        <IpodController
          onMenu={() => setIsMenuOpen(!isMenuOpen)}
          onPrev={() => scrollToProduct("left")}
          onNext={() => scrollToProduct("right")}
          onCenter={() => {
            const idx = products.findIndex((p) => p.id === focusedProduct.id);
            handleProductClick(focusedProduct, idx);
          }}
          onRotate={(dir) => scrollToProduct(dir === "cw" ? "right" : "left")}
          isMenuOpen={isMenuOpen}
          theme="dark"
        />
      )}

      {/* Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && !selectedProduct && (
          <MenuOverlay
            onClose={() => setIsMenuOpen(false)}
            onNavigate={handleNavigate}
            activeSection={activeSection}
          />
        )}
      </AnimatePresence>

      {/* Product Detail Drawer */}
      <AnimatePresence>
        {selectedProduct && (
          <ProductDetailDrawer
            product={selectedProduct.product}
            products={products}
            currentIndex={selectedProduct.index}
            onClose={() => setSelectedProduct(null)}
            onNavigate={handleDrawerNavigate}
          />
        )}
      </AnimatePresence>

      {/* Tour Section */}
      <AnimatePresence>
        {showTour && <TourSection onClose={() => setShowTour(false)} />}
      </AnimatePresence>

      {/* Cart View */}
      <AnimatePresence>
        {showCart && <CartView onClose={() => setShowCart(false)} />}
      </AnimatePresence>
    </div>
  );
}
