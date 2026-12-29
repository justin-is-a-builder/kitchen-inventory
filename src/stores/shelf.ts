import { defineStore } from "pinia";
import { computed, ref } from "vue";
import * as shelfService from "@/services/shelf.service";
import type { ShelfWithItems } from "@/services/shelf.service";

export const useShelfStore = defineStore("shelf", () => {
  const shelves = ref<ShelfWithItems[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  const categoryById = computed(() => {
    // populated by views that have category data; kept minimal here
    return new Map<number, { id: number; name: string }>();
  });

  async function loadShelves() {
    loading.value = true;
    error.value = null;
    try {
      shelves.value = await shelfService.getShelves();
    } catch (err) {
      error.value = err instanceof Error ? err.message : "Failed to load shelves";
      console.error(error.value);
    } finally {
      loading.value = false;
    }
  }

  async function addShelf(name: string) {
    error.value = null;
    try {
      const newShelf = await shelfService.addShelf(name);
      shelves.value.unshift({ ...newShelf, items: [] });
      return newShelf;
    } catch (err) {
      error.value = err instanceof Error ? err.message : "Failed to add shelf";
      console.error(error.value);
      return null;
    }
  }

  return {
    shelves,
    loading,
    error,
    categoryById,
    loadShelves,
    addShelf,
  };
});
