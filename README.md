<p align="center">
  <img src="public/icon.svg" alt="joelkuijper.me" width="120" />
</p>

<h1 align="center">joelkuijper.me</h1>

<p align="center">
  <a href="https://oxc.rs"><img src="https://img.shields.io/badge/Linted_with-OXC-60a5fa?logo=oxc" alt="OXC" /></a>
  <img src="https://img.shields.io/badge/Nuxt-4-00DC82?logo=nuxt.js" alt="Nuxt" />
  <img src="https://img.shields.io/badge/Vue-3-4FC08D?logo=vue.js" alt="Vue" />
</p>

<p align="center">
  Personal website and blog built with Nuxt 4 — featuring posts, dark mode, an RSS feed, and instant search.
</p>

---

## Features

- Blog posts with Markdown
- Instant search with Nuxt UI ContentSearch
- Dark by default, with a light theme
- RSS feed for posts
- View transitions for smooth navigation
- Fully static, SEO-friendly output

## Tech Stack

- **Framework**: Nuxt 4, Vue 3
- **Language**: TypeScript
- **Content**: Nuxt Content v3
- **Styling**: Tailwind CSS v4 with hand-written prose styles
- **Search**: Nuxt Content search sections
- **Deployment**: Vercel (SSG)
- **Linting**: OxLint, OxFmt

## Development

```bash
# Install dependencies
bun install

# Start dev server
bun dev

# Build for production
bun run build

# Lint and format
bun run fix
```

Career data fields and date semantics are described in [Career data reference](CAREER.md).

The retained content stack and deferred Comark migration are documented in [Content renderer decision](CONTENT-DECISION.md).

## License

[MIT](LICENSE)
