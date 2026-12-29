<script setup lang="ts">
import { ref, computed } from "vue";
import type { InventoryItemWithCategoryAndShelf } from "@/lib/types";

const props = defineProps<{
  items: InventoryItemWithCategoryAndShelf[];
}>();

const selectedItem = ref<InventoryItemWithCategoryAndShelf | null>(null);
const scroller = ref<HTMLDivElement | null>(null);
const showLeftButton = ref(false);
const showRightButton = ref(true);

const hasItems = computed(() => props.items.length > 0);

function handleScroll() {
  const el = scroller.value;
  if (!el) return;
  showLeftButton.value = el.scrollLeft > 0;
  showRightButton.value = el.scrollLeft < el.scrollWidth - el.clientWidth - 10;
}

function scrollLeft() {
  scroller.value?.scrollBy({ left: -300, behavior: "smooth" });
}

function scrollRight() {
  scroller.value?.scrollBy({ left: 300, behavior: "smooth" });
}

function formatValue(value: unknown): string {
  if (value === null || value === undefined) return "-";
  return String(value);
}

function itemFields(item: InventoryItemWithCategoryAndShelf) {
  return [
    { label: "Qty", value: item.quantity },
    { label: "Category", value: item.category?.name },
    { label: "Shelf", value: item.shelf?.name },
    { label: "Expiration Date", value: item.expiration_date },
    { label: "Unit", value: item.unit },
    { label: "Minimum Quantity", value: item.minimum_quantity },
    { label: "Barcode", value: item.barcode },
  ];
}
</script>

<template>
  <div>
    <div v-if="hasItems" class="relative overflow-x-auto">
      <div
        ref="scroller"
        class="flex gap-4 snap-x snap-mandatory overflow-x-auto pb-6 px-4"
        @scroll="handleScroll"
      >
        <div
          v-for="item in items"
          :key="item.id"
          class="snap-center shrink-0 first:ml-0 cursor-pointer bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-4 border border-gray-200 w-[17rem]"
          @click="selectedItem = item"
        >
          <div
            class="aspect-square w-full bg-gray-100 rounded-md mb-2 flex items-center justify-center"
          >
            <img
              v-if="item.image"
              :src="item.image"
              :alt="item.name"
              class="object-cover w-full h-full rounded-md"
            />
            <div v-else class="text-gray-400">No Image</div>
          </div>
          <h4 class="font-medium text-gray-900">{{ item.name }}</h4>
          <p v-for="field in itemFields(item)" :key="field.label" class="text-sm text-gray-600">
            {{ field.label }}: {{ formatValue(field.value) }}
          </p>
        </div>
      </div>

      <button
        v-if="showLeftButton"
        class="absolute left-0 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-r-lg shadow-md text-gray-600 hover:text-gray-900"
        @click="scrollLeft"
      >
        ←
      </button>
      <button
        v-if="showRightButton"
        class="absolute right-0 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-l-lg shadow-md text-gray-600 hover:text-gray-900"
        @click="scrollRight"
      >
        →
      </button>
    </div>

    <div v-else class="text-gray-500">No items in this shelf.</div>

    <div
      v-if="selectedItem"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      @click.self="selectedItem = null"
    >
      <div class="bg-white rounded-lg p-6 max-w-md w-full">
        <div class="flex justify-between items-start mb-4">
          <h3 class="text-xl font-bold">{{ selectedItem.name }}</h3>
          <button class="text-gray-500 hover:text-gray-700" @click="selectedItem = null">✕</button>
        </div>
        <img
          v-if="selectedItem.image"
          :src="selectedItem.image"
          :alt="selectedItem.name"
          class="w-full h-48 object-cover rounded-lg mb-4"
        />
        <div class="space-y-2">
          <p
            v-for="field in itemFields(selectedItem)"
            :key="field.label"
            class="text-sm text-gray-600"
          >
            {{ field.label }}: {{ formatValue(field.value) }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
