<script setup lang="ts">
import { ref } from "vue";
import { useCategoryStore } from "@/stores/category";

const props = defineProps<{
  categoryId: number;
}>();

const emit = defineEmits<{
  success: [];
}>();

const categoryStore = useCategoryStore();
const isLoading = ref(false);
const showConfirmation = ref(false);
const localError = ref<string | null>(null);

async function handleDelete() {
  isLoading.value = true;
  localError.value = null;

  const success = await categoryStore.deleteCategory(props.categoryId);

  if (success) {
    showConfirmation.value = false;
    emit("success");
  } else {
    localError.value = categoryStore.error ?? "Failed to delete category";
  }

  isLoading.value = false;
}

function openConfirmation() {
  showConfirmation.value = true;
  localError.value = null;
}

function closeConfirmation() {
  showConfirmation.value = false;
  localError.value = null;
}
</script>

<template>
  <div>
    <button
      class="text-red-600 hover:text-red-800 transition-colors ml-2"
      aria-label="Delete category"
      :disabled="isLoading"
      @click="openConfirmation"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        class="h-5 w-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
        />
      </svg>
    </button>

    <div
      v-if="showConfirmation"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      @click.self="closeConfirmation"
    >
      <div class="bg-white rounded-lg shadow-lg max-w-md w-full">
        <div class="p-6">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Delete Category</h3>
          <p class="text-gray-600 mb-4">
            Are you sure you want to delete this category? This action cannot be undone.
          </p>

          <div
            v-if="localError"
            class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4 relative"
          >
            {{ localError }}
          </div>

          <div class="flex justify-end space-x-3">
            <button
              class="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-md text-gray-800 font-medium"
              :disabled="isLoading"
              @click="closeConfirmation"
            >
              Cancel
            </button>
            <button
              class="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-md text-white font-medium"
              :disabled="isLoading"
              @click="handleDelete"
            >
              {{ isLoading ? "Deleting..." : "Delete" }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
