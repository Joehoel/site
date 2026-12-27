<script setup lang="ts">
defineProps<{
  label: string;
  active?: boolean;
}>();

defineEmits<{ select: [] }>();
</script>

<template>
  <UButton
    color="neutral"
    variant="ghost"
    size="xs"
    :aria-pressed="active"
    :ui="{
      base: `rounded-none font-label text-[0.6875rem] uppercase tracking-[0.1em] px-3 py-1 ${active ? 'bg-surface-container-highest text-highlighted hover:bg-surface-container-highest' : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'}`,
    }"
    @click="$emit('select')"
  >
    {{ label }}
  </UButton>
</template>
