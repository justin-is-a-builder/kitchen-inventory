<script setup lang="ts">
import { onMounted, ref } from "vue";
import ClosetShelf from "@/components/ClosetShelf.vue";
import Layout from "@/components/Layout.vue";
import { useCategoryStore } from "@/stores/category";
import { useShelfStore } from "@/stores/shelf";

const categoryStore = useCategoryStore();
const shelfStore = useShelfStore();

const newShelfName = ref("");
const isAddingShelf = ref(false);

onMounted(() => {
  shelfStore.loadShelves();
  categoryStore.loadCategories();
});

async function handleAddShelf(event: Event) {
  event.preventDefault();
  if (!newShelfName.value.trim()) return;

  isAddingShelf.value = true;
  const shelf = await shelfStore.addShelf(newShelfName.value.trim());
  if (shelf) {
    newShelfName.value = "";
  }
  isAddingShelf.value = false;
}
</script>

<template>
  <Layout title="Kitchen Inventory - Closet">
    <div class="w-full max-w-4xl mx-auto p-4">
      <h2 class="text-2xl font-bold mb-6 text-center">My Closet</h2>

      <div class="mb-8 bg-white rounded-lg shadow p-4 border border-gray-200">
        <h3 class="text-lg font-semibold mb-3">Add New Shelf</h3>
        <form class="flex gap-2" @submit.prevent="handleAddShelf">
          <input
            v-model="newShelfName"
            type="text"
            name="name"
            placeholder="Shelf name"
            required
            class="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            :disabled="isAddingShelf"
          >
            {{ isAddingShelf ? "Adding..." : "Add Shelf" }}
          </button>
        </form>
      </div>

      <ClosetShelf />
    </div>
  </Layout>
</template>
