import { defineStore } from "pinia";
import { ref } from "vue";
import * as inventoryService from "@/services/inventory.service";
import type { InventoryItem, ItemInput } from "@/services/inventory.service";

export const useInventoryStore = defineStore("inventory", () => {
  const items = ref<InventoryItem[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  async function loadItems() {
    loading.value = true;
    error.value = null;
    try {
      items.value = await inventoryService.getInventory();
    } catch (err) {
      error.value = err instanceof Error ? err.message : "Failed to load inventory";
      console.error(error.value);
    } finally {
      loading.value = false;
    }
  }

  async function searchByBarcode(barcode: string): Promise<InventoryItem | null> {
    error.value = null;
    try {
      return await inventoryService.searchByBarcode(barcode);
    } catch (err) {
      error.value = err instanceof Error ? err.message : "Failed to search barcode";
      console.error(error.value);
      return null;
    }
  }

  async function addItem(item: ItemInput) {
    error.value = null;
    try {
      await inventoryService.addInventoryToShelf(item);
      await loadItems();
      return true;
    } catch (err) {
      error.value = err instanceof Error ? err.message : "Failed to add item";
      console.error(error.value);
      return false;
    }
  }

  return {
    items,
    loading,
    error,
    loadItems,
    searchByBarcode,
    addItem,
  };
});
