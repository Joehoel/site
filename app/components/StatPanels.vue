<script setup lang="ts">
defineProps<{
  /** `word` shrinks a text value on small screens so it fits. */
  stats: { label: string; value: string; note: string; word?: boolean }[];
}>();
</script>

<template>
  <dl class="grid grid-cols-2 gap-px lg:grid-cols-4">
    <div
      v-for="stat in stats"
      :key="stat.label"
      class="flex min-w-0 flex-col bg-surface-container-low p-6 md:p-8"
    >
      <dt
        class="mb-3 font-label text-[0.6875rem] uppercase tracking-[0.2em] text-on-surface-variant"
      >
        {{ stat.label }}
      </dt>
      <dd
        class="truncate font-headline font-bold tracking-tight text-highlighted md:text-4xl"
        :class="stat.word ? 'text-xl sm:text-3xl' : 'text-3xl'"
      >
        {{ stat.value }}
      </dd>
      <dd class="mt-1 font-label text-xs text-outline">{{ stat.note }}</dd>
    </div>
  </dl>
</template>
