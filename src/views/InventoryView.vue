<script setup lang="ts">
import { onMounted } from "vue";
import CategoryForm from "@/components/CategoryForm.vue";
import DeleteCategoryButton from "@/components/DeleteCategoryButton.vue";
import Layout from "@/components/Layout.vue";
import { useCategoryStore } from "@/stores/category";
import { useInventoryStore } from "@/stores/inventory";

const categoryStore = useCategoryStore();
const inventoryStore = useInventoryStore();

onMounted(() => {
  inventoryStore.loadItems();
  categoryStore.loadCategories();
});

function categoryName(categoryId: number | null) {
  if (!categoryId) return "Unknown";
  return categoryStore.categories.find((c) => c.id === categoryId)?.name ?? "Unknown";
}
</script>

<template>
  <Layout title="Kitchen Inventory - Inventory">
    <div class="container mx-auto px-4 py-8">
      <div class="flex justify-between items-center mb-8">
        <h1 class="text-3xl font-bold text-gray-800">Inventory</h1>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="md:col-span-2">
          <div class="bg-white shadow rounded-lg p-6">
            <h2 class="text-xl font-semibold text-gray-700 mb-4">Items</h2>
            <div
              v-if="inventoryStore.items && inventoryStore.items.length > 0"
              class="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <div
                v-for="item in inventoryStore.items"
                :key="item.id"
                class="bg-gray-50 p-4 rounded-md"
              >
                <h3 class="font-medium text-lg text-gray-800">
                  {{ item.name }}
                </h3>
                <p class="text-gray-600">Quantity: {{ item.quantity }}</p>
                <p v-if="item.category_id" class="text-gray-600">
                  Category: {{ categoryName(item.category_id) }}
                </p>
              </div>
            </div>
            <p v-else class="text-gray-500">No inventory items found.</p>
          </div>
        </div>

        <div>
          <div class="bg-white shadow rounded-lg mb-6">
            <div class="p-6">
              <h2 class="text-xl font-semibold text-gray-700 mb-4">Categories</h2>
              <ul v-if="categoryStore.categories.length > 0" class="space-y-2">
                <li
                  v-for="category in categoryStore.categories"
                  :key="category.id"
                  class="px-3 py-2 bg-gray-50 rounded-md flex justify-between items-center"
                >
                  <span>{{ category.name }}</span>
                  <DeleteCategoryButton
                    :category-id="category.id"
                    @success="categoryStore.loadCategories()"
                  />
                </li>
              </ul>
              <p v-else class="text-gray-500">No categories found.</p>
            </div>
          </div>

          <CategoryForm @success="categoryStore.loadCategories()" />
        </div>
      </div>
    </div>
  </Layout>
</template>
