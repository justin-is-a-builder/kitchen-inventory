<script setup lang="ts">
defineProps<{
  isOpen: boolean;
  color?: string;
  size?: `${number}rem`;
}>();

defineEmits<{
  click: [];
}>();
</script>

<template>
  <button
    type="button"
    class="relative focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
    :aria-label="isOpen ? 'Close menu' : 'Open menu'"
    @click="$emit('click')"
  >
    <div
      class="relative flex items-center"
      :style="{ width: size ?? '2rem', height: size ?? '2rem' }"
    >
      <span
        class="absolute block h-0.5 w-full transition-transform duration-300"
        :class="isOpen ? 'rotate-45 translate-y-0' : '-translate-y-2'"
        :style="{ backgroundColor: color ?? 'currentColor' }"
      />
      <span
        class="absolute block h-0.5 w-full translate-y-0 transition-opacity duration-300"
        :class="isOpen ? 'opacity-0' : 'opacity-100'"
        :style="{ backgroundColor: color ?? 'currentColor' }"
      />
      <span
        class="absolute block h-0.5 w-full transition-transform duration-300"
        :class="isOpen ? '-rotate-45 translate-y-0' : 'translate-y-2'"
        :style="{ backgroundColor: color ?? 'currentColor' }"
      />
    </div>
  </button>
</template>
