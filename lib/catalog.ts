import { supabaseAdmin as db } from "@/lib/supabaseAdmin";

export interface CatalogItem {
  id: string;
  name: string;
  price: number;
  available: boolean;
}

export async function findItem(id: string): Promise<CatalogItem | null> {
  const { data, error } = await db
    .from("menu_items")
    .select("id,name,direct_price,is_available")
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  if (!data) return null;
  return {
    id: data.id,
    name: data.name,
    price: data.direct_price,
    available: data.is_available,
  };
}