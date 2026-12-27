<script setup lang="ts">
const { data: posts } = await usePublishedPosts();

// Topic filter — `null` means "ALL".
const activeTag = ref<string | null>(null);

// Unique topics across all posts, in first-seen order.
const topics = computed(() => [...new Set(posts.value.flatMap((post) => post.tags ?? []))]);

const filteredPosts = computed(() => {
  const tag = activeTag.value;
  return tag ? posts.value.filter((post) => post.tags?.includes(tag)) : posts.value;
});

// Entry № counts down from the newest filtered post.
const total = computed(() => filteredPosts.value.length);

// Load-more: reveal posts in batches.
const PAGE_SIZE = 8;
const visibleCount = ref(PAGE_SIZE);

const visiblePosts = computed(() => filteredPosts.value.slice(0, visibleCount.value));
const hasMore = computed(() => visibleCount.value < total.value);

const loadMore = () => {
  visibleCount.value += PAGE_SIZE;
};

const selectTag = (tag: string | null) => {
  activeTag.value = tag;
  visibleCount.value = PAGE_SIZE;
};

usePageSeo({
  title: "Log",
  description: "Articles about what I've built and learned.",
});
</script>

<template>
  <div>
    <PageHeader title="Log">
      Articles about what I've built and learned.
      <a
        class="ml-1 inline-flex align-middle text-outline transition-colors hover:text-highlighted"
        href="/rss.xml"
        target="_blank"
      >
        <span class="sr-only">Log RSS feed</span>
        <UIcon class="size-4" name="i-mdi-rss" />
      </a>
    </PageHeader>

    <section
      v-if="topics.length"
      aria-label="Filter Log entries by topic"
      class="mb-12 flex flex-wrap gap-2 bg-surface-container-lowest p-4"
    >
      <FilterChip label="All tags" :active="activeTag === null" @select="selectTag(null)" />
      <FilterChip
        v-for="topic in topics"
        :key="topic"
        :label="topic"
        :active="activeTag === topic"
        @select="selectTag(topic)"
      />
    </section>

    <h2 class="sr-only">Entries</h2>
    <div class="flex flex-col divide-y divide-outline-variant">
      <BlogPostListItem
        v-for="(post, i) in visiblePosts"
        :key="post.path"
        :post="post"
        :index="total - i"
      />
    </div>

    <div v-if="hasMore" class="mt-16 flex justify-center">
      <UButton
        size="lg"
        :ui="{
          base: 'rounded-none font-label text-[0.6875rem] uppercase tracking-[0.2em] font-bold px-12 py-4',
        }"
        @click="loadMore"
      >
        Load more entries
      </UButton>
    </div>
  </div>
</template>
