# Atelier Mono — Dark · Component-map

Mapping van de redesign (Atelier Mono Dark) op de bestaande Nuxt 4 site. Status: **gebouwd.** `app/assets/css/main.css` verwijst naar deze tabellen.

## Beslissing: component-library

- **Nuxt UI v4 blijft de basis.** Ontwerp is tokens- + layout-gedreven; weinig complexe widgets. Theming via `@theme` (tokens), `--ui-radius` (radius), `--font-*` (fonts, auto-geladen door `@nuxt/fonts`), en per-component `ui`-prop + `app.config.ui` / `<UTheme>`.
- **Base UI valt af: geen Vue-versie** (React-only). Vue-tegenhanger = **Reka UI** (ex-Radix Vue), waar Nuxt UI al bovenop draait → al transitieve dependency, vangnet als we ooit een kalere primitive nodig hebben.

## Vastgelegde keuzes

- **Hairlines:** subtiele hairlines **behouden**, gestandaardiseerd op één token (`border-outline-variant`, één vaste opacity). Niet de strikte "no-border" uit de brief.

## Token-ladder (canoniek — lost Stitch-inconsistenties op)

Stitch gebruikte dezelfde waarde op 3–4 manieren. Canoniek:

| Rol                          | Atelier token                         | hex                   | Nuxt UI alias      |
| ---------------------------- | ------------------------------------- | --------------------- | ------------------ |
| Basis-achtergrond / nav-glas | `surface` (+`/70`)                    | `#131313`             | `bg-default`       |
| Verhoogd vlak / lijst-hover  | `surface-container-low`               | `#1c1b1b`             | `bg-muted`         |
| Card / interactief           | `surface-container-high` / `-highest` | `#2a2a2a` / `#353534` | `bg-elevated`      |
| Inset / code-block           | `surface-container-lowest`            | `#0e0e0e`             | —                  |
| Heading-tekst                | `primary`                             | `#ffffff`             | `text-highlighted` |
| Body-tekst                   | `on-surface`                          | `#e5e2e1`             | `text-default`     |
| Gedempte body                | `on-surface-variant`                  | `#c6c6c6`             | `text-muted`       |
| Meta / label                 | `outline`                             | `#919191`             | `text-dimmed`      |
| Faint / hairline             | `outline-variant`                     | `#474747`             | `border-default`   |

## Type-schaal (rol-gebaseerd — encoderen in componenten)

| Rol                              | Klasse                                                                                 |
| -------------------------------- | -------------------------------------------------------------------------------------- |
| Display (page hero, 1×/pagina)   | `font-headline font-bold tracking-[-0.04em] text-5xl md:text-7xl`                      |
| Title (artikel-titel)            | `font-headline font-bold tracking-[-0.04em] text-4xl md:text-5xl`                      |
| Heading (sectie H2)              | `font-headline font-bold` + `text-2xl` (/uses, /brag) of `text-3xl md:text-4xl` (home) |
| Subheading (lijst/card-titel H3) | `font-headline text-xl md:text-2xl`                                                    |
| Eyebrow (label)                  | `font-label text-[0.6875rem] uppercase tracking-[0.1em] text-outline`                  |
| Body                             | `font-body text-base leading-relaxed` (muted = `text-on-surface-variant`)              |
