"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SignatureSection from "@/components/SignatureSection";
import MenuSection from "@/components/MenuSection";
import OffersCommunitySection from "@/components/OffersCommunitySection";
import BranchesSection from "@/components/BranchesSection";
import OrderDrawer, { CartItem } from "@/components/OrderDrawer";
import FloatingOrderTracker from "@/components/FloatingOrderTracker";
import Footer from "@/components/Footer";
import type { MenuItem } from "@/data/restaurantData";
import { useContent } from "@/context/ContentContext";

export default function HomePage() {
  const { BRANCHES } = useContent();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedBranchId, setSelectedBranchId] = useState<string>(BRANCHES[0].id);

  const handleAddToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((entry) => entry.item.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.item.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.item.id === id ? { ...entry, quantity: entry.quantity + delta } : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleSelectBranchForOrder = (branchId: string) => {
    setSelectedBranchId(branchId);
    setIsCartOpen(true);
  };

  const totalItems = cart.reduce((sum, entry) => sum + entry.quantity, 0);

  return (
    <main className="min-h-screen bg-[#FFFDF7] text-[#1C1917]">
      <Navbar cartCount={totalItems} onOpenCart={() => setIsCartOpen(true)} />

      <HeroSection onOrderNow={() => setIsCartOpen(true)} />

      <SignatureSection onAddToCart={handleAddToCart} />

      <MenuSection onAddToCart={handleAddToCart} />

      <OffersCommunitySection />

      <BranchesSection onSelectBranchForOrder={handleSelectBranchForOrder} />

      <Footer />
      <FloatingOrderTracker />

      <OrderDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        selectedBranchId={selectedBranchId}
        onSelectBranch={setSelectedBranchId}
        onUpdateQty={handleUpdateQty}
        onClearCart={() => setCart([])}
      />
    </main>
  );
}