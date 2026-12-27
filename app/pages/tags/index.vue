<script setup lang="ts">
const { data: posts } = await usePublishedPosts();

// Unique tags with post counts, sorted alphabetically.
const tagsWithCount = computed(() => {
  const tagMap = new Map<string, number>();
  posts.value.forEach((post) => {
    post.tags?.forEach((tag: string) => {
      tagMap.set(tag, (tagMap.get(tag) || 0) + 1);
    });
  });
  return Array.from(tagMap.entries()).sort((a, b) => a[0].localeCompare(b[0]));
});

usePageSeo({
  title: "Tags",
  description: "Browse Log entries by tag.",
});
</script>

<template>
  <div>
    <PageHeader title="Tags">Browse Log entries by tag.</PageHeader>

    <section
      v-if="tagsWithCount.length"
      aria-label="All tags"
      class="flex flex-wrap items-center gap-3 bg-surface-container-lowest p-6"
    >
      <span
        v-for="[tag, count] in tagsWithCount"
        :key="tag"
        class="inline-flex items-center gap-x-1.5"
      >
        <Tag
          :label="tag"
          :to="`/tags/${encodeURIComponent(tag)}/`"
          :title="`View Log entries with the tag: ${tag}`"
        />
        <span class="font-label text-[0.625rem] tabular-nums tracking-[0.1em] text-outline">
          {{ String(count).padStart(2, "0") }}
        </span>
      </span>
    </section>

    <p v-else class="py-16 text-center font-body text-sm text-muted">No tags yet.</p>
  </div>
</template>
