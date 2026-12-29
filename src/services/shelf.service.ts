import { getClient } from "@/db";
import type { Tables } from "@/db/types";

export type Shelf = Omit<Tables<"shelves">, "created_at" | "updated_at">;
export type ShelfWithItems = Shelf & {
  items: Tables<"items">[];
};

export async function getShelves(): Promise<ShelfWithItems[]> {
  const client = getClient();
  const { data: shelves } = await client
    .from("shelves")
    .select("id, name, items(*)")
    .order("created_at", { ascending: false });

  if (!shelves) return [];

  return shelves.map((shelf) => ({
    id: shelf.id,
    name: shelf.name,
    items: shelf.items ?? [],
  }));
}

export async function addShelf(nameOfShelf: string): Promise<Shelf> {
  const client = getClient();
  const { data: newShelf } = await client
    .from("shelves")
    .insert({ name: nameOfShelf })
    .select("id, name")
    .single();

  if (!newShelf) {
    throw new Error("Failed to add shelf");
  }
  return newShelf;
}
