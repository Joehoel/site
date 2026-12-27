<script setup lang="ts">
defineProps<{ title: string }>();
</script>

<template>
  <header class="mb-16 grid grid-cols-1 gap-8 md:grid-cols-12">
    <div class="md:col-span-8">
      <slot name="before" />
      <h1
        class="font-headline text-5xl font-bold leading-[1.05] tracking-[-0.04em] text-highlighted md:text-6xl"
      >
        {{ title }}
      </h1>
    </div>
    <div class="flex items-start md:col-span-4 md:items-end md:justify-end">
      <p class="max-w-xs font-body text-sm leading-relaxed text-muted md:text-right">
        <slot />
      </p>
    </div>
  </header>
</template>
