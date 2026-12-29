<script setup lang="ts">
import { ref } from "vue";
import { useCategoryStore } from "@/stores/category";

const emit = defineEmits<{
  success: [];
}>();

const categoryStore = useCategoryStore();
const categoryName = ref("");
const isLoading = ref(false);
const localError = ref<string | null>(null);
const success = ref(false);

async function handleSubmit() {
  localError.value = null;

  if (!categoryName.value.trim()) {
    localError.value = "Category name is required";
    return;
  }

  isLoading.value = true;

  const newCategory = await categoryStore.addCategory(categoryName.value.trim());

  if (newCategory) {
    categoryName.value = "";
    success.value = true;
    setTimeout(() => (success.value = false), 1000);
    emit("success");
  } else {
    localError.value = categoryStore.error ?? "Failed to add category";
  }

  isLoading.value = false;
}
</script>

<template>
  <div class="bg-white shadow-md rounded-lg p-6 max-w-md mx-auto">
    <h2 class="text-xl font-semibold text-gray-800 mb-4">Add New Category</h2>

    <div
      v-if="success"
      class="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4 relative"
    >
      Category added successfully!
    </div>

    <div
      v-if="localError"
      class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4 relative"
    >
      {{ localError }}
    </div>

    <form class="space-y-4" @submit.prevent="handleSubmit">
      <div>
        <label for="categoryName" class="block text-sm font-medium text-gray-700 mb-1">
          Category Name
        </label>
        <input
          id="categoryName"
          v-model="categoryName"
          type="text"
          class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
          placeholder="Enter category name"
          :disabled="isLoading"
        />
      </div>

      <button
        type="submit"
        :disabled="isLoading"
        class="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        :class="isLoading ? 'bg-indigo-400' : 'bg-indigo-600 hover:bg-indigo-700'"
      >
        {{ isLoading ? "Adding..." : "Add Category" }}
      </button>
    </form>
  </div>
</template>
