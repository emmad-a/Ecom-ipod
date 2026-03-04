"use client";

import { motion } from "motion/react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";

export default function CartView({ onClose }: { onClose: () => void }) {
  const { state, dispatch } = useCart();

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
        className="bg-white/95 backdrop-blur-heavy rounded-2xl w-full max-w-md max-h-[70vh] overflow-hidden mx-4"
      >
        <div className="px-6 pt-5 pb-3 flex items-center justify-between">
          <h2 className="text-sm font-bold tracking-wider">CART ({state.totalItems})</h2>
          {state.items.length > 0 && (
            <button
              onClick={() => dispatch({ type: "CLEAR_CART" })}
              className="text-xs text-gray-400 hover:text-red-500 transition-colors"
            >
              Clear all
            </button>
          )}
        </div>

        <div className="px-6 pb-4 overflow-y-auto max-h-[45vh]">
          {state.items.length === 0 ? (
            <p className="text-sm text-gray-400 py-8 text-center">Cart is empty</p>
          ) : (
            state.items.map((item, i) => (
              <motion.div
                key={`${item.product.id}-${item.selectedSize}-${item.selectedFormat}`}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3 py-3 border-b border-gray-100 last:border-0"
              >
                <div
                  className="w-12 h-12 rounded product-placeholder shrink-0"
                  style={{ backgroundColor: item.product.color }}
                />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold truncate">{item.product.name}</div>
                  <div className="text-xs text-gray-400">
                    {item.selectedSize && `Size: ${item.selectedSize}`}
                    {item.selectedFormat && `Format: ${item.selectedFormat}`}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      dispatch({
                        type: "UPDATE_QUANTITY",
                        payload: {
                          productId: item.product.id,
                          size: item.selectedSize,
                          format: item.selectedFormat,
                          quantity: item.quantity - 1,
                        },
                      })
                    }
                    className="w-6 h-6 flex items-center justify-center border border-gray-300 text-xs rounded hover:bg-gray-100"
                  >
                    −
                  </button>
                  <span className="text-sm font-semibold w-5 text-center">{item.quantity}</span>
                  <button
                    onClick={() =>
                      dispatch({
                        type: "UPDATE_QUANTITY",
                        payload: {
                          productId: item.product.id,
                          size: item.selectedSize,
                          format: item.selectedFormat,
                          quantity: item.quantity + 1,
                        },
                      })
                    }
                    className="w-6 h-6 flex items-center justify-center border border-gray-300 text-xs rounded hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>
                <div className="text-sm font-bold w-14 text-right">
                  {formatPrice(item.product.price * item.quantity)}
                </div>
              </motion.div>
            ))
          )}
        </div>

        {state.items.length > 0 && (
          <div className="px-6 pb-5">
            <div className="flex justify-between items-center mb-3 pt-2 border-t border-gray-200">
              <span className="text-sm font-bold">Total</span>
              <span className="text-lg font-bold">{formatPrice(state.totalPrice)}</span>
            </div>
            <button className="w-full py-3.5 bg-black text-white text-sm font-bold tracking-wider rounded-lg hover:bg-gray-800 transition-colors">
              CHECKOUT
            </button>
          </div>
        )}

        {/* Close nav */}
        <div className="flex justify-center pb-4">
          <button
            onClick={onClose}
            className="bg-[#1a1a1a] rounded-full px-6 py-3 text-white/80 hover:text-white text-sm font-bold"
          >
            ✕
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
