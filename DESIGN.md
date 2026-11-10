# DESIGN.md — Personal Portfolio + Journal

> Read this file before writing ANY UI code. Every page, section and component must follow it.
> Goal: a crafted, premium, dark-first studio feel with a full light variant and a theme switch.
> The reference gives the FEELING (bold type, warm orange accent, soft rounded cards, cinematic hero). Do not copy it; make it ours.

---

## 1. Design principles

1. **Bold and quiet at once.** Huge confident type, but calm surfaces and lots of breathing room.
2. **One accent, used with intent.** Warm orange only for actions, highlights and the one "featured" element per view.
3. **Soft geometry.** Rounded pills and cards, never sharp boxes.
4. **Depth through light, not borders.** Subtle gradients, glows and layered images instead of heavy outlines.
5. **Motion explains, never blocks.** Reveals, parallax and hover feedback, always skippable and reduced-motion safe.
6. **Real content.** My photo, my projects, my words. No stock filler, no lorem ipsum in the final build.

---

## 2. Color tokens

Define as CSS variables on `:root` (light) and `[data-theme="dark"]` (dark). Dark is the default.

| Token | Dark | Light |
| --- | --- | --- |
| `--bg` | `#161616` | `#F6F3EE` |
| `--bg-elevated` | `#1E1E1E` | `#FFFFFF` |
| `--surface` (cards) | `#262626` | `#EFEAE3` |
| `--surface-hover` | `#2F2F2F` | `#E7E0D7` |
| `--border` | `rgba(255,255,255,0.08)` | `rgba(0,0,0,0.08)` |
| `--text` | `#FFFFFF` | `#141414` |
| `--text-muted` | `rgba(255,255,255,0.62)` | `rgba(20,20,20,0.62)` |
| `--text-faint` | `rgba(255,255,255,0.38)` | `rgba(20,20,20,0.40)` |
| `--accent` | `#FF6A1A` | `#F25C05` |
| `--accent-strong` | `#FF8A3D` | `#D94F00` |
| `--accent-contrast` (text on accent) | `#FFFFFF` | `#FFFFFF` |
| `--featured-bg` (highlight card) | `linear-gradient(160deg,#FF7A2E,#E8540A)` | same |
| `--hero-overlay` | `linear-gradient(180deg,rgba(22,22,22,0) 40%,#161616 100%)` | `linear-gradient(180deg,rgba(246,243,238,0) 40%,#F6F3EE 100%)` |

Rules:
- Accent covers at most ~10% of any screen.
- Text on `--surface` must keep WCAG AA contrast in both themes.
- Never pure `#000` backgrounds.

---

## 3. Typography

- **Display and headings:** a geometric sans such as Poppins or Plus Jakarta Sans (self-host, subset, `font-display: swap`).
- **Body:** same family, regular weight. **Labels, tags, numbers:** a mono such as JetBrains Mono.
- **Bangla text (if used):** Hind Siliguri or Noto Sans Bengali as fallback.

| Role | Size (desktop / mobile) | Weight | Line height | Letter spacing |
| --- | --- | --- | --- | --- |
| Hero name | `clamp(96px, 18vw, 280px)` | 500 | 0.9 | -0.04em |
| H1 | 64 / 40 px | 500 | 1.05 | -0.03em |
| H2 | 44 / 30 px | 500 | 1.1 | -0.02em |
| H3 | 24 / 20 px | 500 | 1.25 | -0.01em |
| Body | 17 / 16 px | 400 | 1.65 | 0 |
| Small / meta | 13 px | 400 | 1.5 | 0.01em |
| Label (mono) | 12 px, uppercase | 500 | 1.2 | 0.08em |

Body text width: max 68ch. Muted text uses `--text-muted`.

---

## 4. Layout, spacing, shape

- 12-column grid, max content width 1240 px, side padding 24 px (mobile) to 48 px (desktop).
- Spacing scale (px): 4, 8, 12, 16, 24, 32, 48, 64, 96, 140. Sections are separated by 96 to 140 px.
- Radius: pills `999px`, cards `24px`, images `20px`, small chips `12px`.
- Shadows (dark): `0 20px 60px rgba(0,0,0,0.45)`. Shadows (light): `0 20px 50px rgba(20,20,20,0.10)`.
- Glow for accent elements: `0 0 40px rgba(255,106,26,0.35)` (dark only, subtle).

---

## 5. Components

**Navigation (floating pill)**
- Small rounded pill pinned top-left: logo mark + name + menu icon. On click it opens a full-screen menu with big links (Work, About, Journal, Contact) and the theme switch.
- Blurred glass background (`backdrop-filter: blur(14px)`), `--surface` at 70% opacity.

**Buttons**
- Primary: orange pill with a white circular arrow icon on the left, label on the right. Hover: arrow circle slides, pill lifts 2 px, soft glow.
- Secondary: transparent pill with `--border`, same arrow circle in `--surface`.
- Minimum height 48 px, label 14 to 15 px, weight 500.

**Availability badge**
- Tiny pill with a pulsing orange dot and text like "Available for work". Controlled from a single config value.

**Cards (project / journal / testimonial)**
- `--surface` background, 24 px radius, 24 px padding, no hard border (1 px `--border` is allowed).
- Hover: image scales 1.04, card lifts 4 px, cursor label appears ("View" or "Read").

**Featured card**
- Uses `--featured-bg`, white text, white-filled primary button inverted to dark. Only one per row.

**Marquee strip**
- Looping, slow, faded edges (mask gradient). Used for clients, tools or tags. Pauses on hover.

**Testimonials**
- 3-up grid of small cards: avatar, 5 orange stars, short quote (max 2 lines), name and role. Collapses to a swipe carousel on mobile.

**Tags and chips**
- Mono label, 12 px radius, `--surface` background, orange text when active.

---

## 6. Hero section (signature)

Concept: my portrait is the background; my name is huge and sits in front of or behind the subject for depth.

- Full viewport height. Background: my photo, cut-out or cropped, placed right of center, with a dark-to-bg gradient at the bottom (`--hero-overlay`) so it melts into the page.
- Layer order (back to front): ambient gradient and grain, giant name text, portrait cut-out (the head and shoulders slightly overlap the name for depth), small UI elements.
- Giant name across the full width, white to 60% white vertical gradient fill (dark theme) or near-black (light theme).
- Top-left under the nav: availability badge, then a 3-line intro: "Web Designer & Developer building custom, high-branded websites."
- Right side: 2-line short pitch and the primary button "See my work".
- Bottom: marquee strip of tools or past clients.
- Photo treatment: slight warm color grade, subtle orange rim light or glow behind the subject, soft film grain. Provide `hero-dark.webp` and `hero-light.webp` (light version uses a lighter, warmer backdrop).
- On scroll: name scales down and slides up, portrait moves slower (parallax), hero fades into the next section.
- On mouse move (desktop): portrait and name shift by 6 to 10 px in opposite directions.
- Mobile: portrait full width on top, name below it at `18vw`, content stacked.
- Fallback if no cut-out exists yet: use a rectangular photo with a rounded mask and the gradient overlay; keep the same layout.

---

## 7. Page sections (reuse patterns)

1. **Hero** (above).
2. **Intro statement:** large 3 to 4 line sentence about what I do, short paragraph, button.
3. **Work grid:** big image cards with category chip and title; first card spans two columns.
4. **Arched image carousel (CTA):** project images fanned along an arc above the line "Let's create something exceptional" and a contact button. Images rotate slightly, scale on hover, slow drift animation.
5. **Services / plans:** 3 cards (Brand site, Custom web app, Ongoing partner). Middle card is the featured orange card. Prices or "Let's talk" configurable in content.
6. **Testimonials.**
7. **Journal preview:** 3 latest posts as cards.
8. **Footer:** large contact CTA, email, socials, theme switch, "back to top".

---

## 8. Theme switch (dark / light)

- Default: dark. On first visit respect `prefers-color-scheme`, then remember the choice in `localStorage` (wrap in try/catch).
- Toggle: a pill with sun and moon icons placed in the full-screen menu AND the footer. 300 ms smooth color transition using CSS variables only.
- Set `data-theme` on `<html>` before first paint (inline script) to avoid a flash.
- Both themes must be designed and checked for every component: images, shadows, glows, overlays, focus rings.
- Hero swaps `hero-dark` and `hero-light` images with a cross-fade.

---

## 9. Motion

- Easing: `cubic-bezier(0.22, 1, 0.36, 1)`. Durations: hover 200 to 300 ms, reveals 600 to 900 ms.
- Section reveal: fade and rise 24 px, stagger 80 ms between children.
- Smooth scrolling (Lenis) and scroll effects (GSAP ScrollTrigger). Custom cursor on desktop only.
- Page transitions: soft cross-fade with a slight upward slide.
- `prefers-reduced-motion`: disable parallax, marquee speed to zero, reveals become simple fades.

---

## 10. Imagery and texture

- Photos: warm, high-contrast, soft shadows, consistent color grade across all project images.
- Add a very subtle film grain overlay (opacity 0.04 to 0.06) on dark theme only.
- Use AVIF/WebP, responsive `srcset`, blur-up placeholders. All images have alt text.

---

## 11. Accessibility and quality

- WCAG AA contrast in both themes, visible focus rings (2 px accent outline), full keyboard navigation.
- Tap targets at least 44 px. Semantic HTML landmarks.
- Lighthouse performance 90+ on mobile; lazy-load below-the-fold images and any 3D.

---

## 12. Do and don't

**Do**
- Keep generous whitespace and oversized type.
- Keep every element on the token scale (colors, spacing, radius).
- Build one section at a time and compare to this file.

**Don't**
- No default framework look (plain cards, default blue links, system fonts).
- No more than one accent color; no gradients other than the ones defined here.
- No stock photos in the final site; no centered-everything layouts.
- No hard-coded colors or sizes outside the tokens.

---

## 13. How to use this file with Antigravity

1. Put this file in the project root as `DESIGN.md`.
2. Start each prompt with: "Follow DESIGN.md strictly."
3. Build in order: tokens and theme switch, nav and layout shell, hero, then each section.
4. After each step, review the screenshot against this file and ask for specific fixes (type size, spacing, radius, colors).

