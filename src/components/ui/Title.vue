<script setup lang="ts">
defineProps<{
  title: string;
  className?: string;
}>();
</script>

<template>
  <span :class="`text-xl font-bold text-blue-600 ${className ?? ''}`">
    {{ title }}
  </span>
</template>
