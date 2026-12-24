import { createClient } from "@supabase/supabase-js";
import {
  BRAND_INFO,
  BRANCHES,
  MENU_ITEMS,
  DISCOUNT_OFFERS,
  CATERING_PACKAGES,
  LUNCH_BOX_PLANS,
  SEASONAL_FRUITS,
} from "../data/restaurantData";
import { ORDER_CONFIG } from "../data/orderConfig";

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SECRET_KEY;
if (!url || !key) {
  console.error("Missing SUPABASE_URL or SUPABASE_SECRET_KEY in .env.local");
  process.exit(1);
}
const db = createClient(url, key, { auth: { persistSession: false } });

// ignoreDuplicates: rows that already exist are NEVER overwritten,
// so re-running this can't wipe out the owner's edits.
async function insertNew(table: string, rows: object[], conflict = "id") {
  const { error } = await db
    .from(table)
    .upsert(rows, { onConflict: conflict, ignoreDuplicates: true });
  if (error) {
    console.error(`✗ ${table}: ${error.message}`);
    process.exit(1);
  }
  console.log(`✓ ${table}: ${rows.length} rows checked`);
}

async function main() {
  await insertNew(
    "menu_items",
    MENU_ITEMS.map((m, i) => ({
      id: m.id,
      name: m.name,
      name_ta: m.nameTa,
      category: m.category,
      category_ta: m.categoryTa,
      direct_price: m.directPrice,
      description: m.description,
      description_ta: m.descriptionTa,
      image: m.image,
      is_signature: !!m.isSignature,
      is_today_special: !!m.isTodaySpecial,
      spice_level: m.spiceLevel,
      is_veg: m.isVeg,
      sort_order: i,
    }))
  );

  await insertNew(
    "branches",
    BRANCHES.map((b, i) => ({
      id: b.id,
      type: b.type,
      type_ta: b.typeTa,
      name: b.name,
      name_ta: b.nameTa,
      address: b.address,
      address_ta: b.addressTa,
      pincode: b.pincode,
      phones: b.phones,
      timings: b.timings,
      timings_ta: b.timingsTa,
      service_badge: b.serviceBadge,
      service_badge_ta: b.serviceBadgeTa,
      map_query: b.mapQuery,
      sort_order: i,
    }))
  );

  await insertNew(
    "discount_offers",
    DISCOUNT_OFFERS.map((o, i) => ({
      id: o.id,
      badge: o.badge,
      badge_ta: o.badgeTa,
      title: o.title,
      title_ta: o.titleTa,
      discount_text: o.discountText,
      discount_text_ta: o.discountTextTa,
      description: o.description,
      description_ta: o.descriptionTa,
      terms: o.terms,
      terms_ta: o.termsTa,
      cta_label: o.ctaLabel,
      cta_label_ta: o.ctaLabelTa,
      cta_href: o.ctaHref,
      is_whatsapp_only: !!o.isWhatsAppOnly,
      sort_order: i,
    }))
  );

  await insertNew(
    "catering_packages",
    CATERING_PACKAGES.map((c, i) => ({
      id: c.id,
      name: c.name,
      name_ta: c.nameTa,
      min_guests: c.minGuests,
      price_per_plate: c.pricePerPlate,
      tag: c.tag,
      tag_ta: c.tagTa,
      highlights: c.highlights,
      highlights_ta: c.highlightsTa,
      sort_order: i,
    }))
  );

  await insertNew(
    "lunch_box_plans",
    LUNCH_BOX_PLANS.map((l, i) => ({
      id: l.id,
      name: l.name,
      name_ta: l.nameTa,
      price: l.price,
      cut_off_time: l.cutOffTime,
      cut_off_time_ta: l.cutOffTimeTa,
      delivery_window: l.deliveryWindow,
      delivery_window_ta: l.deliveryWindowTa,
      items: l.items,
      items_ta: l.itemsTa,
      is_veg: l.isVeg,
      sort_order: i,
    }))
  );

  await insertNew(
    "seasonal_fruits",
    SEASONAL_FRUITS.map((f, i) => ({
      id: f.id,
      name: f.name,
      name_ta: f.nameTa,
      unit: f.unit,
      unit_ta: f.unitTa,
      price: f.price,
      availability: f.availability,
      availability_ta: f.availabilityTa,
      origin: f.origin,
      origin_ta: f.originTa,
      description: f.description,
      description_ta: f.descriptionTa,
      image: f.image,
      sort_order: i,
    }))
  );

  await insertNew(
    "site_settings",
    [
      { key: "brand", value: BRAND_INFO },
      {
        key: "orders",
        value: {
          accepting_orders: true,
          min_order_value: ORDER_CONFIG.minOrderValue,
          delivery_fee: ORDER_CONFIG.delivery.fee,
          free_delivery_above: ORDER_CONFIG.delivery.freeAbove,
          open: ORDER_CONFIG.hours.open,
          close: ORDER_CONFIG.hours.close,
        },
      },
    ],
    "key"
  );

  console.log("Done ✅");
}

main();