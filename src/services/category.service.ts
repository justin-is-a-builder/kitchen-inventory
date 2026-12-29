import { getClient } from "@/db";
import type { Tables } from "@/db/types";

export type Category = Tables<"categories">;

export async function getCategories(): Promise<Category[]> {
  const client = getClient();
  const { data: categories } = await client
    .from("categories")
    .select("*")
    .order("name", { ascending: true });

  return categories ?? [];
}

export async function addCategory(name: string): Promise<Category | null> {
  const client = getClient();
  const { data, error } = await client.from("categories").insert({ name }).select().single();

  if (error) {
    console.error("Failed to add category:", error);
    return null;
  }

  return data;
}

export async function deleteCategory(id: number): Promise<boolean> {
  const client = getClient();
  const { error } = await client.from("categories").delete().eq("id", id);

  if (error) {
    console.error("Failed to delete category:", error);
    return false;
  }

  return true;
}
