<script setup lang="ts">
const route = useRoute();
const tag = computed(() => route.params.tag as string);

const { data: allPosts } = await usePublishedPosts();

const posts = computed(() => allPosts.value.filter((post) => post.tags?.includes(tag.value)));

if (posts.value.length === 0) {
  throw createError({
    statusCode: 404,
    message: `No Log entries found with tag: ${tag.value}`,
    fatal: true,
  });
}

const total = computed(() => posts.value.length);

usePageSeo(() => ({
  title: `Tag: ${tag.value}`,
  description: `View all Log entries with the tag - ${tag.value}`,
}));
</script>

<template>
  <div>
    <PageHeader :title="`#${tag}`">
      <template #before>
        <NuxtLink
          to="/tags/"
          class="mb-4 inline-flex items-center gap-x-2 font-label text-[0.6875rem] font-medium uppercase tracking-[0.1em] text-outline transition-colors hover:text-highlighted"
        >
          <UIcon name="i-lucide-arrow-left" class="size-3.5" />
          All tags
        </NuxtLink>
      </template>
      {{ total }} entr{{ total === 1 ? "y" : "ies" }} tagged
      <span class="text-highlighted">{{ tag }}</span
      >, newest first.
    </PageHeader>

    <section aria-label="Log entry list">
      <h2 class="sr-only">Entries</h2>
      <div class="flex flex-col divide-y divide-outline-variant">
        <BlogPostListItem
          v-for="(post, i) in posts"
          :key="post.path"
          :post="post"
          :index="total - i"
        />
      </div>
    </section>
  </div>
</template>
