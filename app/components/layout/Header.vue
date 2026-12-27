<script setup lang="ts">
const appConfig = useAppConfig();
const colorMode = useColorMode();
const route = useRoute();
const error = useError();
const menuOpen = ref(false);

const toggleTheme = () => {
  colorMode.preference = colorMode.value === "dark" ? "light" : "dark";
};

const isActive = (url: string) => route.path === url || route.path.startsWith(`${url}/`);

// Close the mobile menu on navigation.
watch(
  () => route.path,
  () => {
    menuOpen.value = false;
  },
);
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 border-b border-outline-variant bg-surface/70 backdrop-blur-xl"
  >
    <div
      class="mx-auto flex h-16 max-w-[1800px] items-center justify-between px-6 sm:px-8 lg:px-12"
    >
      <NuxtLink
        to="/"
        class="font-headline text-lg font-bold tracking-tight text-highlighted transition-opacity hover:opacity-80"
      >
        JK<span class="text-outline">//</span>DEV
      </NuxtLink>

      <nav
        aria-label="Main menu"
        class="hidden items-center gap-x-8 font-label text-[0.8125rem] uppercase tracking-[0.1em] sm:flex"
      >
        <NuxtLink
          v-for="link in appConfig.navigation"
          :key="link.url"
          :to="link.url"
          :aria-current="isActive(link.url) ? 'page' : undefined"
          class="border-b pb-1 transition-colors"
          :class="
            isActive(link.url)
              ? 'border-on-surface text-highlighted'
              : 'border-transparent text-outline hover:text-on-surface'
          "
        >
          {{ link.label }}
        </NuxtLink>
      </nav>

      <div class="flex items-center gap-x-1">
        <!-- error.vue renders without the search modal (app.vue), so the button would do nothing. -->
        <UContentSearchButton
          v-if="!error"
          class="h-9 w-9 text-outline transition-colors hover:text-highlighted"
        />

        <ColorScheme>
          <template #placeholder><span class="h-9 w-9" /></template>
          <button
            class="relative flex h-9 w-9 items-center justify-center text-outline transition-colors hover:text-highlighted"
            type="button"
            role="switch"
            :aria-checked="colorMode.value === 'dark'"
            aria-label="Dark mode"
            @click="toggleTheme"
          >
            <UIcon
              :name="colorMode.value === 'dark' ? 'i-lucide-moon' : 'i-lucide-sun'"
              class="size-5"
            />
          </button>
        </ColorScheme>

        <button
          :aria-expanded="menuOpen"
          :aria-label="menuOpen ? 'Close main menu' : 'Open main menu'"
          aria-controls="mobile-menu"
          class="flex h-9 w-9 items-center justify-center text-outline transition-colors hover:text-highlighted sm:hidden"
          type="button"
          @click="menuOpen = !menuOpen"
        >
          <UIcon :name="menuOpen ? 'i-lucide-x' : 'i-lucide-menu'" class="size-5" />
        </button>
      </div>
    </div>

    <nav
      id="mobile-menu"
      v-show="menuOpen"
      aria-label="Mobile menu"
      class="border-t border-outline-variant bg-surface/95 backdrop-blur-xl sm:hidden"
    >
      <div class="mx-auto flex max-w-[1800px] flex-col px-6 py-2 sm:px-8 lg:px-12">
        <NuxtLink
          v-for="link in appConfig.navigation"
          :key="link.url"
          :to="link.url"
          :aria-current="isActive(link.url) ? 'page' : undefined"
          class="py-3 font-label text-sm uppercase tracking-[0.1em] transition-colors"
          :class="isActive(link.url) ? 'text-highlighted' : 'text-outline hover:text-on-surface'"
          @click="menuOpen = false"
        >
          {{ link.label }}
        </NuxtLink>
      </div>
    </nav>
  </header>
</template>

<style scoped>
header {
  view-transition-name: header;
}
</style>
