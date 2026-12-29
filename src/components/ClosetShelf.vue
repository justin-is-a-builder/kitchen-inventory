<script setup lang="ts">
import { computed, ref } from "vue";
import BarcodeScanner from "@/components/BarcodeScanner.vue";
import InventoryModal from "@/components/InventoryModal.vue";
import { useCategoryStore } from "@/stores/category";
import { useInventoryStore } from "@/stores/inventory";
import { useShelfStore } from "@/stores/shelf";
import type { InventoryItemWithCategoryAndShelf } from "@/lib/types";

const categoryStore = useCategoryStore();
const inventoryStore = useInventoryStore();
const shelfStore = useShelfStore();

const selectedShelf = ref<number | null>(null);
const itemName = ref("");
const itemCategoryId = ref<number | null>(null);
const itemUnit = ref("item");
const view = ref<"options" | "items">("options");
const barcodeInput = ref("");
const showNewItemForm = ref(false);
const showScanner = ref(false);
const barcodeError = ref<string | null>(null);

const selectedShelfData = computed(() =>
  shelfStore.shelves.find((s) => s.id === selectedShelf.value),
);

const selectedShelfItems = computed<InventoryItemWithCategoryAndShelf[]>(() => {
  if (!selectedShelfData.value) return [];
  return selectedShelfData.value.items.map((item) => ({
    ...item,
    category: categoryStore.categories.find((c) => c.id === item.category_id),
    shelf: selectedShelfData.value,
  }));
});

function handleShelfClick(shelfId: number) {
  if (selectedShelf.value === shelfId) {
    selectedShelf.value = null;
  } else {
    selectedShelf.value = shelfId;
    view.value = "options";
    barcodeInput.value = "";
    showNewItemForm.value = false;
    barcodeError.value = null;
  }
}

async function handleBarcodeSearch() {
  const barcode = barcodeInput.value.trim();
  if (!barcode) {
    barcodeError.value = "Please enter a barcode before searching";
    return;
  }

  barcodeError.value = null;
  const item = await inventoryStore.searchByBarcode(barcode);

  if (item) {
    itemName.value = item.name;
    itemCategoryId.value = item.category_id;
    itemUnit.value = item.unit;
  }
  showNewItemForm.value = true;
}

function handleBarcodeDetected(barcode: string) {
  barcodeInput.value = barcode;
  showScanner.value = false;
  barcodeError.value = null;
  setTimeout(() => {
    handleBarcodeSearch();
  }, 500);
}

async function handleAddItem(event: Event) {
  event.preventDefault();
  if (!selectedShelf.value || !itemCategoryId.value) return;

  const form = event.target as HTMLFormElement;
  const formData = new FormData(form);

  const success = await inventoryStore.addItem({
    barcode: barcodeInput.value,
    name: itemName.value,
    quantity: Number(formData.get("quantity") ?? 1),
    image: "",
    unit: itemUnit.value,
    expiration_date: new Date(String(formData.get("expirationDate") ?? "")).toISOString(),
    minimum_quantity: 0,
    category_id: itemCategoryId.value,
    shelf_id: selectedShelf.value,
  });

  if (success) {
    await shelfStore.loadShelves();
    resetForm();
  } else {
    barcodeError.value = inventoryStore.error ?? "Failed to add item";
  }
}

function resetForm() {
  showNewItemForm.value = false;
  barcodeInput.value = "";
  itemName.value = "";
  itemCategoryId.value = null;
  itemUnit.value = "item";
  barcodeError.value = null;
}

const hasCategories = computed(() => categoryStore.categories.length > 0);
</script>

<template>
  <div>
    <div class="bg-white rounded-lg shadow-lg p-6 border-2 border-gray-200">
      <div class="grid grid-cols-1 gap-4">
        <button
          v-for="shelf in shelfStore.shelves"
          :key="shelf.id"
          class="h-24 border-2 rounded-lg transition-all"
          :class="
            selectedShelf === shelf.id
              ? 'border-blue-500 bg-blue-50'
              : 'border-gray-300 hover:border-blue-300 hover:bg-gray-50'
          "
          @click="handleShelfClick(shelf.id)"
        >
          <div class="flex items-center justify-center h-full">
            <span class="text-lg font-medium">{{ shelf.name }}</span>
          </div>
        </button>
      </div>
    </div>

    <div
      v-if="selectedShelf && selectedShelfData"
      class="mt-6 bg-white rounded-lg shadow-lg p-6 border-2 border-gray-200"
    >
      <h3 class="text-xl font-semibold mb-4">
        {{ selectedShelfData.name }}
      </h3>

      <div v-if="view === 'options'" class="flex flex-col gap-4">
        <div class="flex justify-between items-center">
          <span class="text-gray-700"> {{ selectedShelfItems.length }} items in this shelf </span>
          <button
            class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
            :disabled="selectedShelfItems.length === 0"
            @click="view = 'items'"
          >
            View Items
          </button>
        </div>

        <div class="mt-4 pt-4 border-t border-gray-200">
          <h4 class="text-lg font-medium mb-3">Add Item to {{ selectedShelfData.name }}</h4>

          <div class="mb-4 w-full">
            <form class="flex flex-col gap-2" @submit.prevent="handleBarcodeSearch">
              <div class="flex flex-col">
                <input
                  v-model="barcodeInput"
                  type="text"
                  placeholder="Enter barcode"
                  class="flex-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  :class="barcodeError ? 'border-red-300' : 'border-gray-300'"
                  autofocus
                  @input="barcodeError = null"
                />
                <p v-if="barcodeError" class="mt-1 text-sm text-red-600">
                  {{ barcodeError }}
                </p>
              </div>
              <div class="flex justify-end gap-2">
                <button
                  type="button"
                  class="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  @click="showScanner = true"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M3 4a1 1 0 011-1h3a1 1 0 011 1v3a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm2 2V5h1v1H5zM3 13a1 1 0 011-1h3a1 1 0 011 1v3a1 1 0 01-1 1H4a1 1 0 01-1-1v-3zm2 2v-1h1v1H5zM13 3a1 1 0 00-1 1v3a1 1 0 001 1h3a1 1 0 001-1V4a1 1 0 00-1-1h-3zm1 2v1h1V5h-1z"
                      clip-rule="evenodd"
                    />
                    <path
                      d="M11 4a1 1 0 10-2 0v1a1 1 0 002 0V4zM10 7a1 1 0 011 1v1h2a1 1 0 110 2h-3a1 1 0 01-1-1V8a1 1 0 011-1zM16 9a1 1 0 100 2 1 1 0 000-2zM9 13a1 1 0 011-1h1a1 1 0 110 2v2a1 1 0 11-2 0v-3zM7 11a1 1 0 100-2H4a1 1 0 100 2h3zM17 13a1 1 0 01-1 1h-2a1 1 0 110-2h2a1 1 0 011 1zM16 17a1 1 0 100-2h-3a1 1 0 100 2h3z"
                    />
                  </svg>
                </button>
                <button
                  type="submit"
                  class="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </button>
              </div>
            </form>
          </div>

          <div
            v-if="showNewItemForm"
            class="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-md"
          >
            <p class="mb-3 text-sm text-yellow-800">
              <span v-if="itemName"> {{ itemName }} has been found. Add it to the shelf </span>
              <span v-else>
                Item with barcode "{{ barcodeInput }}" has not been found. Create a new item:
              </span>
            </p>
            <form class="space-y-4" @submit.prevent="handleAddItem">
              <div>
                <label for="itemName" class="block text-sm font-medium text-gray-700 mb-1">
                  Item Name
                </label>
                <input
                  id="itemName"
                  v-model="itemName"
                  type="text"
                  name="itemName"
                  placeholder="Enter item name"
                  required
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label for="category" class="block text-sm font-medium text-gray-700 mb-1">
                  Category
                </label>
                <select
                  id="category"
                  v-model="itemCategoryId"
                  name="category"
                  required
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option v-if="!itemCategoryId" :value="null">Select a category</option>
                  <option
                    v-for="category in categoryStore.categories"
                    :key="category.id"
                    :value="category.id"
                  >
                    {{ category.name }}
                  </option>
                </select>
              </div>

              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label for="quantity" class="block text-sm font-medium text-gray-700 mb-1">
                    Quantity
                  </label>
                  <input
                    id="quantity"
                    type="number"
                    name="quantity"
                    min="1"
                    value="1"
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label for="unit" class="block text-sm font-medium text-gray-700 mb-1">
                    Unit
                  </label>
                  <input
                    id="unit"
                    v-model="itemUnit"
                    type="text"
                    name="unit"
                    placeholder="item, box, etc."
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div class="col-span-2">
                  <label for="expirationDate" class="block text-sm font-medium text-gray-700 mb-1">
                    Expiration Date
                  </label>
                  <input
                    id="expirationDate"
                    type="date"
                    name="expirationDate"
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div class="flex justify-end gap-2">
                <button
                  type="button"
                  class="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500"
                  @click="resetForm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  class="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  Create & Add
                </button>
              </div>
            </form>
          </div>

          <div v-if="!hasCategories" class="mt-4 p-3 bg-red-50 text-red-700 rounded-md text-sm">
            No categories found. Add a category on the Inventory page first.
          </div>
        </div>
      </div>

      <div v-else>
        <div class="mb-4">
          <button
            class="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500"
            @click="view = 'options'"
          >
            ← Back to Options
          </button>
        </div>
        <InventoryModal :items="selectedShelfItems" />
      </div>
    </div>

    <BarcodeScanner
      v-if="showScanner"
      :on-barcode-detected="handleBarcodeDetected"
      :on-close="() => (showScanner = false)"
    />
  </div>
</template>
