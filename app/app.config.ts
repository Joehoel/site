export default defineAppConfig({
  ui: {
    // These names only stop Nuxt UI from using its default green and slate scales.
    // They have no shades: main.css sets the semantic aliases (--ui-primary,
    // --ui-text, …) directly, so use those instead of classes like text-primary-500.
    colors: {
      primary: "primary",
      neutral: "neutral",
    },
  },

  site: {
    title: "Joël Kuijper",
    author: "Joël Kuijper",
    description: "I write about what I build and learn.",
    lang: "en",
    ogLocale: "en_GB",
  },

  navigation: [
    { label: "Home", url: "/" },
    { label: "Log", url: "/log" },
    { label: "Uses", url: "/uses" },
    { label: "Brag", url: "/brag" },
  ],

  socials: [
    { label: "GitHub", url: "https://github.com/joehoel", icon: "mdi:github" },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/jo%C3%ABl-kuijper/",
      icon: "mdi:linkedin",
    },
  ],

  date: {
    locale: "en-GB",
    options: {
      day: "numeric",
      month: "short",
      year: "numeric",
    } satisfies Intl.DateTimeFormatOptions,
  },
});
