import { getClient } from "@/db";
import type { Tables } from "@/db/types";

export type InventoryItem = Tables<"items">;

export type ItemInput = Omit<InventoryItem, "id" | "created_at" | "updated_at">;

export async function getInventory(): Promise<InventoryItem[]> {
  const client = getClient();
  const { data: items } = await client.from("items").select("*");
  return items ?? [];
}

export async function addInventoryToShelf(item: ItemInput): Promise<void> {
  const client = getClient();

  const { data: category } = await client
    .from("categories")
    .select("id")
    .eq("id", item.category_id)
    .single();
  if (category?.id !== item.category_id) {
    throw new Error("Category not found");
  }

  const { data: existing } = await client
    .from("items")
    .select("id, quantity")
    .eq("barcode", item.barcode)
    .eq("shelf_id", item.shelf_id)
    .single();

  if (existing) {
    const { error } = await client
      .from("items")
      .update({ quantity: existing.quantity + item.quantity })
      .eq("id", existing.id);
    if (error) {
      console.error(error);
      throw new Error("Failed to update item quantity");
    }
    return;
  }

  const { error } = await client
    .from("items")
    .insert({
      barcode: item.barcode,
      name: item.name,
      quantity: item.quantity,
      image: item.image === "" ? null : item.image,
      shelf_id: item.shelf_id,
      expiration_date: item.expiration_date,
      unit: item.unit,
      category_id: item.category_id,
      minimum_quantity: item.minimum_quantity,
    })
    .single();

  if (error) {
    console.error(error);
    throw new Error("Failed to add item to shelf");
  }
}

export async function searchByBarcode(barcode: string): Promise<InventoryItem | null> {
  const client = getClient();
  const { data: foundItem } = await client
    .from("items")
    .select("*")
    .eq("barcode", barcode)
    .single();
  return foundItem;
}
