import React from "react";
import { BRAND_INFO } from "@/data/restaurantData";

export default function Footer() {
  return (
    <footer className="bg-[#0D0605] border-t border-[#F5B800]/20 py-12 text-center sm:text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <p className="font-display text-2xl font-extrabold text-[#F5B800]">
            {BRAND_INFO.name} <span className="font-tamil text-lg">({BRAND_INFO.tamilName})</span>
          </p>
          <p className="text-xs text-[#FFF8F0]/65 mt-1">
            {BRAND_INFO.tagline} • Authentic Homestyle Takeaway Kitchens in Tiruchirappalli
          </p>
        </div>

        <div className="text-xs text-[#FFF8F0]/60 space-y-1 sm:text-right">
          <p>© {new Date().getFullYear()} J Curry House. All rights reserved.</p>
          <p className="text-[#F5B800]/80">Direct Website Orders • Zero Third-Party Markup</p>
        </div>
      </div>
    </footer>
  );
}