import type { Category } from "@/services/category.service";
import type { InventoryItem } from "@/services/inventory.service";
import type { ShelfWithItems } from "@/services/shelf.service";

export type InventoryItemWithCategoryAndShelf = InventoryItem & {
  category: Category | undefined;
  shelf: ShelfWithItems | undefined;
};
