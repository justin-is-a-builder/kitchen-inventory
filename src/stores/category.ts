import { defineStore } from "pinia";
import { ref } from "vue";
import * as categoryService from "@/services/category.service";
import type { Category } from "@/services/category.service";

export const useCategoryStore = defineStore("category", () => {
  const categories = ref<Category[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  async function loadCategories() {
    loading.value = true;
    error.value = null;
    try {
      categories.value = await categoryService.getCategories();
    } catch (err) {
      error.value = err instanceof Error ? err.message : "Failed to load categories";
      console.error(error.value);
    } finally {
      loading.value = false;
    }
  }

  async function addCategory(name: string) {
    error.value = null;
    const newCategory = await categoryService.addCategory(name);
    if (newCategory) {
      categories.value.push(newCategory);
      categories.value.sort((a, b) => a.name.localeCompare(b.name));
      return newCategory;
    }
    error.value = "Failed to add category";
    return null;
  }

  async function deleteCategory(id: number) {
    error.value = null;
    const success = await categoryService.deleteCategory(id);
    if (success) {
      categories.value = categories.value.filter((c) => c.id !== id);
      return true;
    }
    error.value = "Failed to delete category";
    return false;
  }

  return {
    categories,
    loading,
    error,
    loadCategories,
    addCategory,
    deleteCategory,
  };
});
