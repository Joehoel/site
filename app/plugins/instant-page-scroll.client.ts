/**
 * CSS smooth scrolling is meant for anchors and back to top. Without this, opening another page
 * also scrolls up visibly from the old position.
 */
export default defineNuxtPlugin((nuxtApp) => {
  const { options } = useRouter();
  // Nuxt sets its own scrollBehavior again on "app:created", so wrap it after that.
  nuxtApp.hook("app:mounted", () => {
    const scrollBehavior = options.scrollBehavior!;
    options.scrollBehavior = async (to, from, saved) => {
      const position = await scrollBehavior(to, from, saved);
      return position && to.path !== from.path ? { ...position, behavior: "instant" } : position;
    };
  });
});
