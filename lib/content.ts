/* eslint-disable @typescript-eslint/no-explicit-any */
import { supabaseAdmin as db } from "@/lib/supabaseAdmin";
import {
  BRAND_INFO,
  BRANCHES,
  MENU_ITEMS,
  DISCOUNT_OFFERS,
  CATERING_PACKAGES,
  LUNCH_BOX_PLANS,
  SEASONAL_FRUITS,
  type Branch,
  type MenuItem,
  type DiscountOffer,
  type CateringPackage,
  type LunchBoxPlan,
  type SeasonalFruit,
} from "@/data/restaurantData";
import { ORDER_CONFIG } from "@/data/orderConfig";

export type MenuItemEx = MenuItem & { isAvailable: boolean };

export interface OrderSettings {
  acceptingOrders: boolean;
  minOrderValue: number;
  deliveryFee: number;
  freeDeliveryAbove: number;
  open: string;
  close: string;
}

export interface SiteContent {
  BRAND_INFO: typeof BRAND_INFO;
  BRANCHES: Branch[];
  MENU_ITEMS: MenuItemEx[];
  DISCOUNT_OFFERS: DiscountOffer[];
  CATERING_PACKAGES: CateringPackage[];
  LUNCH_BOX_PLANS: LunchBoxPlan[];
  SEASONAL_FRUITS: SeasonalFruit[];
  ORDER_SETTINGS: OrderSettings;
}

const FALLBACK_SETTINGS: OrderSettings = {
  acceptingOrders: true,
  minOrderValue: ORDER_CONFIG.minOrderValue,
  deliveryFee: ORDER_CONFIG.delivery.fee,
  freeDeliveryAbove: ORDER_CONFIG.delivery.freeAbove,
  open: ORDER_CONFIG.hours.open,
  close: ORDER_CONFIG.hours.close,
};

const FALLBACK: SiteContent = {
  BRAND_INFO,
  BRANCHES,
  MENU_ITEMS: MENU_ITEMS.map((m) => ({ ...m, isAvailable: true })),
  DISCOUNT_OFFERS,
  CATERING_PACKAGES,
  LUNCH_BOX_PLANS,
  SEASONAL_FRUITS,
  ORDER_SETTINGS: FALLBACK_SETTINGS,
};

async function rows(table: string, activeOnly = true): Promise<any[]> {
  let q = db.from(table).select("*").order("sort_order", { ascending: true });
  if (activeOnly) q = q.eq("is_active", true);
  const { data, error } = await q;
  if (error) throw error;
  return data ?? [];
}

const toMenu = (r: any): MenuItemEx => ({
  id: r.id,
  name: r.name,
  nameTa: r.name_ta,
  category: r.category,
  categoryTa: r.category_ta,
  directPrice: r.direct_price,
  description: r.description,
  descriptionTa: r.description_ta,
  image: r.image,
  isSignature: r.is_signature,
  isTodaySpecial: r.is_today_special,
  spiceLevel: r.spice_level,
  isVeg: r.is_veg,
  isAvailable: r.is_available,
});

const toBranch = (r: any): Branch => ({
  id: r.id,
  type: r.type,
  typeTa: r.type_ta,
  name: r.name,
  nameTa: r.name_ta,
  address: r.address,
  addressTa: r.address_ta,
  pincode: r.pincode,
  phones: r.phones,
  timings: r.timings,
  timingsTa: r.timings_ta,
  serviceBadge: r.service_badge,
  serviceBadgeTa: r.service_badge_ta,
  mapQuery: r.map_query,
});

const toOffer = (r: any): DiscountOffer => ({
  id: r.id,
  badge: r.badge,
  badgeTa: r.badge_ta,
  title: r.title,
  titleTa: r.title_ta,
  discountText: r.discount_text,
  discountTextTa: r.discount_text_ta,
  description: r.description,
  descriptionTa: r.description_ta,
  terms: r.terms,
  termsTa: r.terms_ta,
  ctaLabel: r.cta_label,
  ctaLabelTa: r.cta_label_ta,
  ctaHref: r.cta_href,
  isWhatsAppOnly: r.is_whatsapp_only,
});

const toCatering = (r: any): CateringPackage => ({
  id: r.id,
  name: r.name,
  nameTa: r.name_ta,
  minGuests: r.min_guests,
  pricePerPlate: r.price_per_plate,
  tag: r.tag,
  tagTa: r.tag_ta,
  highlights: r.highlights,
  highlightsTa: r.highlights_ta,
});

const toLunch = (r: any): LunchBoxPlan => ({
  id: r.id,
  name: r.name,
  nameTa: r.name_ta,
  price: r.price,
  cutOffTime: r.cut_off_time,
  cutOffTimeTa: r.cut_off_time_ta,
  deliveryWindow: r.delivery_window,
  deliveryWindowTa: r.delivery_window_ta,
  items: r.items,
  itemsTa: r.items_ta,
  isVeg: r.is_veg,
});

const toFruit = (r: any): SeasonalFruit => ({
  id: r.id,
  name: r.name,
  nameTa: r.name_ta,
  unit: r.unit,
  unitTa: r.unit_ta,
  price: r.price,
  availability: r.availability,
  availabilityTa: r.availability_ta,
  origin: r.origin,
  originTa: r.origin_ta,
  description: r.description,
  descriptionTa: r.description_ta,
  image: r.image,
});

async function loadSettings() {
  const { data, error } = await db.from("site_settings").select("key,value");
  if (error) throw error;
  const map: Record<string, any> = Object.fromEntries(
    (data ?? []).map((r: any) => [r.key, r.value])
  );
  const o = map.orders ?? {};
  const orders: OrderSettings = {
    acceptingOrders: o.accepting_orders ?? true,
    minOrderValue: o.min_order_value ?? FALLBACK_SETTINGS.minOrderValue,
    deliveryFee: o.delivery_fee ?? FALLBACK_SETTINGS.deliveryFee,
    freeDeliveryAbove: o.free_delivery_above ?? FALLBACK_SETTINGS.freeDeliveryAbove,
    open: o.open ?? FALLBACK_SETTINGS.open,
    close: o.close ?? FALLBACK_SETTINGS.close,
  };
  return { brand: (map.brand ?? BRAND_INFO) as typeof BRAND_INFO, orders };
}

export async function getSiteContent(): Promise<SiteContent> {
  try {
    const [menu, branches, offers, catering, lunch, fruits, settings] =
      await Promise.all([
        rows("menu_items", false),
        rows("branches"),
        rows("discount_offers"),
        rows("catering_packages"),
        rows("lunch_box_plans"),
        rows("seasonal_fruits"),
        loadSettings(),
      ]);
    return {
      BRAND_INFO: settings.brand,
      BRANCHES: branches.map(toBranch),
      MENU_ITEMS: menu.map(toMenu),
      DISCOUNT_OFFERS: offers.map(toOffer),
      CATERING_PACKAGES: catering.map(toCatering),
      LUNCH_BOX_PLANS: lunch.map(toLunch),
      SEASONAL_FRUITS: fruits.map(toFruit),
      ORDER_SETTINGS: settings.orders,
    };
  } catch (e) {
    console.error("Content load failed, using built-in data:", e);
    return FALLBACK;
  }
}

export async function getOrderSettings(): Promise<OrderSettings> {
  try {
    return (await loadSettings()).orders;
  } catch (e) {
    console.error("Settings load failed, using defaults:", e);
    return FALLBACK_SETTINGS;
  }
}