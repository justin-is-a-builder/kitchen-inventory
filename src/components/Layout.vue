<script setup lang="ts">
import { RouterLink } from "vue-router";
import HamburgerMenu from "@/components/HamburgerMenu.vue";
import Title from "@/components/ui/Title.vue";

defineProps<{
  title?: string;
}>();

const navItems = [
  { label: "Home", href: "/" },
  { label: "Inventory", href: "/inventory" },
  { label: "Closet", href: "/closet" },
];
</script>

<template>
  <div class="min-h-screen bg-gray-100 flex flex-col">
    <nav class="bg-white shadow-md">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="w-full h-16">
          <div class="w-full h-full flex items-center justify-between">
            <RouterLink to="/">
              <Title title="Kitchen Inventory" class-name="h-full flex items-center" />
            </RouterLink>
            <HamburgerMenu
              :items="navItems"
              color="#000000"
              class-name="h-full flex items-center"
            />
          </div>
        </div>
      </div>
    </nav>

    <main class="flex-grow py-8">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <slot />
      </div>
    </main>

    <footer class="bg-white shadow-inner py-4">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p class="text-center text-gray-500 text-sm">
          &copy; {{ new Date().getFullYear() }} Kitchen Inventory App
        </p>
      </div>
    </footer>
  </div>
</template>
