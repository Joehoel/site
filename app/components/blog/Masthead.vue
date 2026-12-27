<script setup lang="ts">
import type { PostsCollectionItem } from "@nuxt/content";

const props = defineProps<{ post: PostsCollectionItem }>();

const slug = computed(() => props.post.path.split("/").pop());
const formatDay = useDayFormat();
</script>

<template>
  <header class="flex flex-col gap-y-12">
    <!-- Cover image: full-width, grayscale, tonal fade into the page (no border). -->
    <div
      v-if="post.coverImage?.src"
      class="relative aspect-[21/9] overflow-hidden bg-surface-container-low"
    >
      <NuxtImg
        class="size-full object-cover opacity-60 grayscale"
        fetchpriority="high"
        loading="eager"
        :src="post.coverImage.src"
        :alt="post.coverImage.alt ?? ''"
        width="1200"
        height="515"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-surface to-transparent" />
    </div>

    <div class="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
      <div class="flex flex-col gap-y-3 lg:col-span-3">
        <Eyebrow :label="post.draft ? 'Log // Draft' : 'Log'" />
        <div
          class="flex flex-wrap items-center gap-x-3 gap-y-1 font-label text-[0.6875rem] uppercase tracking-[0.1em] text-on-surface-variant"
        >
          <time :datetime="post.publishDate">{{ formatDay(post.publishDate) }}</time>
          <template v-if="post.updatedDate">
            <span aria-hidden="true" class="h-px w-6 bg-outline-variant" />
            <span>
              Updated
              <time :datetime="post.updatedDate">{{ formatDay(post.updatedDate) }}</time>
            </span>
          </template>
        </div>
      </div>

      <div class="lg:col-span-9">
        <h1
          class="max-w-4xl font-headline text-4xl font-bold leading-[1.1] tracking-[-0.04em] text-highlighted md:text-5xl"
          :style="{ viewTransitionName: `post-${slug}` }"
        >
          {{ post.title }}
        </h1>

        <div v-if="post.tags?.length" class="mt-6 flex flex-wrap gap-2">
          <Tag
            v-for="tag in post.tags"
            :key="tag"
            :label="tag"
            :to="`/tags/${encodeURIComponent(tag)}/`"
          />
        </div>
      </div>
    </div>
  </header>
</template>
