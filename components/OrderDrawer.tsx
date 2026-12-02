"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  MapPin,
  Sparkles,
  CheckCircle2,
  Truck,
  Store,
} from "lucide-react";
import { BRANCHES, MenuItem } from "@/data/restaurantData";

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

interface OrderDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  selectedBranchId: string;
  onSelectBranch: (id: string) => void;
  onUpdateQty: (id: string, delta: number) => void;
  onClearCart: () => void;
}

export default function OrderDrawer({
  isOpen,
  onClose,
  cart,
  selectedBranchId,
  onSelectBranch,
  onUpdateQty,
  onClearCart,
}: OrderDrawerProps) {
  const [orderType, setOrderType] = useState<"Takeaway" | "Delivery">("Takeaway");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  const subtotal = cart.reduce((sum, entry) => sum + entry.item.directPrice * entry.quantity, 0);
  const appTotal = cart.reduce(
    (sum, entry) => sum + (entry.item.aggregatorPrice || entry.item.directPrice) * entry.quantity,
    0
  );
  const totalSaved = Math.max(0, appTotal - subtotal);

  const selectedBranch = BRANCHES.find((b) => b.id === selectedBranchId) || BRANCHES[0];

  const handleDemoPlaceOrder = () => {
    setOrderSubmitted(true);
    setTimeout(() => {
      onClearCart();
      setOrderSubmitted(false);
      onClose();
    }, 2800);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-[#180B09] border-l border-[#F5B800]/30 z-50 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="p-5 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#F5B800]" />
                <div>
                  <h3 className="font-display text-xl font-bold text-white">Your Order Bag</h3>
                  <p className="text-xs text-[#F5B800]">
                    No Dine-In • Takeaway & Delivery Available
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Order Type + Branch Selector */}
            <div className="p-4 bg-[#22100C] border-b border-white/10 space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setOrderType("Takeaway")}
                  className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                    orderType === "Takeaway"
                      ? "bg-[#F5B800] text-[#120907] border-[#F5B800]"
                      : "bg-[#140907] text-white/75 border-white/10"
                  }`}
                >
                  <Store className="w-3.5 h-3.5" /> Takeaway
                </button>
                <button
                  type="button"
                  onClick={() => setOrderType("Delivery")}
                  className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                    orderType === "Delivery"
                      ? "bg-[#F5B800] text-[#120907] border-[#F5B800]"
                      : "bg-[#140907] text-white/75 border-white/10"
                  }`}
                >
                  <Truck className="w-3.5 h-3.5" /> Delivery
                </button>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-[#F5B800] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" /> Select Kitchen Branch
                </label>
                <select
                  value={selectedBranchId}
                  onChange={(e) => onSelectBranch(e.target.value)}
                  className="w-full bg-[#140907] border border-[#F5B800]/30 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#F5B800]"
                >
                  {BRANCHES.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name} ({b.pincode})
                    </option>
                  ))}
                </select>
              </div>

              {orderType === "Delivery" && (
                <input
                  type="text"
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  placeholder="Enter delivery street / landmark in Trichy..."
                  className="w-full bg-[#140907] border border-white/15 rounded-xl px-3.5 py-2 text-xs text-white placeholder:text-white/40 outline-none focus:border-[#F5B800]"
                />
              )}
            </div>

            {/* Cart Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {orderSubmitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-3 py-12">
                  <CheckCircle2 className="w-16 h-16 text-emerald-400" />
                  <h4 className="font-display text-2xl font-bold text-white">
                    {orderType} Preview Ready!
                  </h4>
                  <p className="text-sm text-white/75 max-w-xs">
                    {orderType} via <strong>{selectedBranch.name}</strong>. Final payment & order
                    dispatch will be connected once confirmed.
                  </p>
                </div>
              ) : cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-3 py-12">
                  <ShoppingBag className="w-12 h-12 text-white/20" />
                  <p className="font-bold text-white/80">Your order bag is empty</p>
                  <p className="text-xs text-white/55 max-w-xs">
                    Add Signature Nandu Masala, Eral Thokku, or today&apos;s fresh kulambu items from
                    the menu!
                  </p>
                </div>
              ) : (
                cart.map(({ item, quantity }) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#22100C] border border-white/10"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-14 h-14 rounded-xl object-cover"
                      />
                      <div>
                        <p className="font-tamil text-[11px] text-[#F5B800]">{item.tamilName}</p>
                        <h4 className="font-bold text-sm text-white">{item.name}</h4>
                        <p className="text-xs font-extrabold text-[#F5B800] mt-0.5">
                          ₹{item.directPrice * quantity}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 bg-[#140907] rounded-full px-2 py-1 border border-white/10">
                      <button
                        onClick={() => onUpdateQty(item.id, -1)}
                        className="p-1 text-white/75 hover:text-[#F5B800] cursor-pointer"
                      >
                        {quantity === 1 ? (
                          <Trash2 className="w-3.5 h-3.5 text-red-400" />
                        ) : (
                          <Minus className="w-3.5 h-3.5" />
                        )}
                      </button>
                      <span className="text-xs font-extrabold w-4 text-center">{quantity}</span>
                      <button
                        onClick={() => onUpdateQty(item.id, 1)}
                        className="p-1 text-white/75 hover:text-[#F5B800] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary */}
            {cart.length > 0 && !orderSubmitted && (
              <div className="p-5 border-t border-white/10 bg-[#140806] space-y-4">
                {totalSaved > 0 && (
                  <div className="flex items-center justify-between text-xs font-bold bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 px-3.5 py-2 rounded-xl">
                    <span className="flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" /> Direct Website Savings
                    </span>
                    <span>You save ₹{totalSaved}!</span>
                  </div>
                )}

                <div className="flex items-center justify-between text-base font-extrabold">
                  <span className="text-white/80">Total Payable ({orderType})</span>
                  <span className="text-2xl text-[#F5B800]">₹{subtotal}</span>
                </div>

                <button
                  onClick={handleDemoPlaceOrder}
                  className="w-full py-4 rounded-full bg-gradient-to-r from-[#F5B800] to-[#E09F00] text-[#120907] font-extrabold text-sm shadow-xl hover:brightness-105 transition cursor-pointer"
                >
                  Proceed to {orderType} Checkout →
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}