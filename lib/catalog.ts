import { MENU_ITEMS } from "@/data/restaurantData"; // change if your menu array has a different name

export function findItem(id: string) {
  const m = MENU_ITEMS.find((i) => i.id === id);
  return m ? { id: m.id, name: m.name, price: m.directPrice } : undefined;
}