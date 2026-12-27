<script setup lang="ts">
import { NuxtLink } from "#components";

defineProps<{
  label: string;
  to?: string;
  title?: string;
}>();
</script>

<template>
  <component :is="to ? NuxtLink : 'span'" :to="to" :title="title" class="inline-flex">
    <UBadge
      :label="label"
      color="neutral"
      variant="outline"
      size="sm"
      :ui="{
        base: `rounded-none font-label text-[0.6875rem] uppercase tracking-[0.1em] text-on-surface-variant bg-surface-container-lowest ring-outline-variant px-2 py-1 ${to ? 'transition-colors hover:text-highlighted' : ''}`,
      }"
    />
  </component>
</template>
