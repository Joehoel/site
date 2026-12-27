<script setup lang="ts">
const route = useRoute();
const canSeeDrafts = useCanSeeDrafts();

const { data: post } = await useAsyncData(route.path, () =>
  queryCollection("posts").path(route.path).first(),
);

// 404 if post not found or is a draft (unless in dev mode or logged in)
if (!post.value || (post.value.draft && !canSeeDrafts.value)) {
  throw createError({ statusCode: 404, message: "Log entry not found", fatal: true });
}

usePageSeo(() => ({
  title: post.value!.title,
  description: post.value!.description,
  image: post.value!.ogImage,
  article: { published: post.value!.publishDate, modified: post.value!.updatedDate },
}));

// Table of contents derived from the document headings (Nuxt Content v3).
const toc = computed(() => post.value?.body.toc?.links ?? []);

// Reading time — walk the minimark body AST for text, ~200 wpm.
const readingMinutes = computed(() => {
  const root = post.value?.body.value;
  if (!root) return 0;

  let words = 0;
  const countNode = (node: unknown) => {
    if (typeof node === "string") {
      words += node.split(/\s+/).filter(Boolean).length;
      return;
    }
    // minimark element: [tag, props, ...children] — skip tag + props, walk children.
    // Posts with code end in a <style> element with the highlighting colours; that isn't text.
    if (Array.isArray(node) && node[0] !== "style") node.slice(2).forEach(countNode);
  };
  root.forEach(countNode);

  return words ? Math.max(1, Math.round(words / 200)) : 0;
});

const hero = useTemplateRef("hero");
const showToTop = ref(false);
const scrollToTop = () => document.documentElement.scrollTo({ top: 0 });

onMounted(() => {
  const observer = new IntersectionObserver(([entry]) => {
    showToTop.value = !entry!.isIntersecting;
  });
  observer.observe(hero.value!);
  onUnmounted(() => observer.disconnect());
});
</script>

<template>
  <article v-if="post" class="break-words">
    <div ref="hero">
      <BlogMasthead :post="post" />
    </div>

    <div class="mt-20 grid grid-cols-1 gap-12 lg:grid-cols-12">
      <!-- Left rail: reading time + table of contents -->
      <aside class="lg:col-span-3">
        <div class="flex flex-col gap-y-10 lg:sticky lg:top-28">
          <div v-if="readingMinutes">
            <Eyebrow label="Reading Time" class="mb-3" />
            <p class="font-headline font-medium text-highlighted">{{ readingMinutes }} min</p>
          </div>

          <nav v-if="toc.length" aria-label="Table of contents">
            <Eyebrow label="Contents" class="mb-4" />
            <ul class="flex flex-col gap-y-2.5 border-l border-outline-variant">
              <li v-for="link in toc" :key="link.id">
                <a
                  :href="`#${link.id}`"
                  class="-ml-px block border-l border-transparent pl-4 font-body text-sm leading-snug text-muted transition-colors hover:border-inverted hover:text-highlighted"
                >
                  {{ link.text }}
                </a>
                <ul v-if="link.children?.length" class="mt-2 flex flex-col gap-y-2">
                  <li v-for="child in link.children" :key="child.id">
                    <a
                      :href="`#${child.id}`"
                      class="-ml-px block border-l border-transparent pl-8 font-body text-[0.8125rem] leading-snug text-outline transition-colors hover:border-inverted hover:text-muted"
                    >
                      {{ child.text }}
                    </a>
                  </li>
                </ul>
              </li>
            </ul>
          </nav>
        </div>
      </aside>

      <div class="prose-atelier lg:col-span-9">
        <ContentRenderer :value="post" />
      </div>
    </div>

    <button
      aria-label="Back to top"
      :inert="!showToTop"
      class="z-90 fixed bottom-8 end-4 flex h-10 w-10 translate-y-28 items-center justify-center border border-outline-variant bg-surface-container-high text-on-surface opacity-0 transition-all duration-300 hover:border-outline hover:text-highlighted sm:end-8 sm:h-12 sm:w-12"
      :class="{ '!translate-y-0 !opacity-100': showToTop }"
      type="button"
      @click="scrollToTop"
    >
      <UIcon name="i-lucide-chevron-up" class="size-6" />
    </button>
  </article>
</template>
