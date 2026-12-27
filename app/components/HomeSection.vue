<script setup lang="ts">
defineProps<{ id: string; title: string }>();
</script>

<template>
  <section :aria-labelledby="id">
    <div class="grid grid-cols-1 gap-12 lg:grid-cols-12">
      <div class="lg:col-span-4">
        <div class="lg:sticky lg:top-28">
          <h2
            :id="id"
            class="mb-6 font-headline text-3xl font-bold tracking-tight text-highlighted md:text-4xl"
          >
            {{ title }}
          </h2>
          <slot name="aside" />
        </div>
      </div>
      <slot />
    </div>
  </section>
</template>
