<script setup lang="ts">
import type { ProjectsCollectionItem } from "@nuxt/content";
import { NuxtLink } from "#components";

const props = defineProps<{
  project: Pick<ProjectsCollectionItem, "title" | "link" | "techStack">;
  /** Sequential entry number (e.g. 1 → rendered as `01`). */
  index: number;
}>();

const isExternal = computed(() => Boolean(props.project.link?.startsWith("http")));

const entryNo = computed(() => String(props.index).padStart(2, "0"));
</script>

<template>
  <!-- Projects have no page of their own, so without a `link` the row is plain text. -->
  <component
    :is="project.link ? NuxtLink : 'div'"
    :to="project.link"
    :target="isExternal ? '_blank' : undefined"
    class="-mx-4 grid grid-cols-1 items-center gap-y-4 px-4 py-10 sm:px-6 md:grid-cols-12 md:gap-x-8 md:py-12"
    :class="{
      'group transition-colors duration-300 hover:bg-surface-container-low': project.link,
    }"
  >
    <span
      class="hidden font-label text-[0.6875rem] uppercase tracking-[0.1em] text-outline md:col-span-1 md:block"
    >
      {{ entryNo }}
    </span>

    <h3
      class="font-headline text-2xl text-highlighted transition-transform duration-300 group-hover:translate-x-2 md:col-span-5 md:text-3xl"
    >
      {{ project.title }}
    </h3>

    <div class="flex flex-wrap gap-2 md:col-span-4">
      <Tag v-for="tech in project.techStack" :key="tech" :label="tech" />
    </div>

    <!-- Affordance arrow -->
    <div v-if="project.link" class="hidden text-right md:col-span-2 md:block">
      <UIcon
        name="i-lucide-arrow-up-right"
        class="inline-block size-5 text-outline-variant transition-colors group-hover:text-highlighted"
      />
    </div>
  </component>
</template>
