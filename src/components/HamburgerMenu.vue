<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import Hamburger from "@/components/ui/Hamburger.vue";
import Title from "@/components/ui/Title.vue";

export interface NavItem {
  label: string;
  href: string;
  onClick?: () => void;
}

const props = defineProps<{
  items: NavItem[];
  className?: string;
  color?: string;
  size?: `${number}rem`;
}>();

const isOpen = ref(false);
const router = useRouter();

function handleClick(item: NavItem) {
  if (item.onClick) {
    item.onClick();
  } else {
    router.push(item.href);
  }
  isOpen.value = false;
}
</script>

<template>
  <div :class="`relative ${props.className ?? ''}`">
    <Hamburger :is-open="false" :color="color" :size="size" @click="isOpen = true" />

    <div v-if="isOpen" class="fixed inset-0 bg-black opacity-50 z-40" @click="isOpen = false" />

    <div
      class="fixed top-0 right-0 h-full w-64 bg-white shadow-md transform transition-transform duration-300 ease-in-out z-50"
      :class="isOpen ? 'translate-x-0' : 'translate-x-full'"
    >
      <div class="flex flex-col h-full">
        <div class="flex h-16 items-center justify-between p-2 border-b">
          <Title title="" />
          <Hamburger :is-open="true" :color="color" :size="size" @click="isOpen = false" />
        </div>

        <nav class="flex-1 overflow-y-auto">
          <ul class="py-1">
            <li v-for="(item, index) in items" :key="index">
              <a
                :href="item.href"
                class="flex items-center px-4 py-3 text-gray-700 hover:bg-gray-100 transition-colors duration-150"
                @click.prevent="handleClick(item)"
              >
                <span>{{ item.label }}</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  </div>
</template>
