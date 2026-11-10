# INFO.md — Owner info and website features

> Read together with DESIGN.md. DESIGN.md = how it looks. INFO.md = who it is for and what it does.
> Replace every [BRACKETED] value with real content. If something is missing, use a clear placeholder and tell me.

---

## 1. About the owner

- **Name:** Rihal Ahmed
- **Age:** 23
- **Profession:** Web designer and developer
- **Specialty:** Custom, highly branded websites (never generic templates)
- **Career start:** 2019, learning HTML. Later added Python (working level, not expert).
- **Experience:**
  - Founded and ran **DevGrids Web Agency** (own clients, end to end projects).
  - Worked full-time, remotely, at a web agency, hired through the agency connection.
- **Main tool:** Antigravity (turns ideas into working builds quickly).
- **Working style:** Fast, result-driven, ships quickly, direct communication.
- **Brand angle:** "The designer who ships."
- **Tone of voice:** Confident, direct, a little restless, human. Never corporate, never salesy.
- **Location / timezone:** Sylhet, Bangladesh, UTC+6. Works with international clients (mainly US and UK).
- **Contact:** hello@rihal.design / rihal@devgrids.com, LinkedIn: linkedin.com/in/rihalahmed, GitHub: github.com/rihalahmed, X/Twitter: @rihalahmed
- **Availability status:** "Available for work" (single config value, can be switched off)

### Short bio (use and refine)
> I design and build custom websites that make brands stand out. Self-taught since 2019, I have run my own agency and worked inside another, so I understand both the craft and the business. I move fast, care about details, and ship.

---

## 2. Purpose of the website

The site is an **opportunity-ready home base**: when a client, agency, partner or investor looks me up, everything they need to trust me is already there, organized and polished.

Primary goal: turn a visitor into a conversation (email or booking) within two minutes.

Secondary goals:
- Keep a living archive of everything I have built and learned (projects, results, process).
- Build authority through a journal (blog).
- Create a base for future ventures (see section 6).

### Audiences
| Audience | What they need | Landing pages |
| --- | --- | --- |
| Businesses wanting a branded website | Taste, results, easy way to hire | Home, Work, Contact |
| Agencies and studios | Range, speed, experience | About, Case studies |
| Developers and designers | Depth, how I think | Journal |
| Partners and investors | Credibility, momentum | About, Journal, Ventures |

---

## 3. Pages

1. **Home:** hero with my portrait and giant name, availability badge, short intro, "See my work" button, tools/clients marquee, intro statement, work preview, arched image carousel with contact CTA, services, testimonials, journal preview, footer CTA.
2. **Work:** grid or horizontal gallery of 6 to 8 projects, filters by type, hover preview.
3. **Case study (template):** brief, goals, design decisions, build notes, results with numbers, before/after slider, live site link or frame.
4. **About:** story, interactive timeline from 2019 to now, skills, tools, values, downloadable CV.
5. **Journal (blog):** posts in MDX, tag filter, search, reading time, table of contents, reading progress bar, related posts, RSS.
6. **Services:** brand website, custom web app, ongoing partnership (middle card highlighted). Prices or "Let's talk" configurable.
7. **Contact:** conversational one-question-at-a-time form, budget slider, success state, direct email and social links.
8. **Ventures (optional, can be hidden):** a short page about what I am building next (see section 6).

---

## 4. Features (agreed)

**Design and experience**
- Dark theme (default) and a full white/light theme with a **theme switch** (menu and footer), remembers choice, no flash on load.
- Hero with my own photo, nice background, giant name layered with the portrait, parallax on scroll and mouse move.
- Floating pill navigation opening a full-screen menu.
- Smooth scrolling, scroll-triggered reveals, shared-element page transitions, custom cursor with context labels (desktop only).
- Looping marquee strip, arched image carousel, 3-up testimonials.

**Functional**
- Command palette (press K) to search pages, projects and journal posts.
- Interactive "live playground" where visitors change color, type and spacing on a mock site.
- Journal with MDX posts, embeddable interactive demos inside posts, copy-code buttons, image zoom.
- Contact form that emails me (free form endpoint or serverless function).
- SEO: metadata, Open Graph images, sitemap, robots, JSON-LD (Person, Article).
- Optional ambient sound, OFF by default.

**Quality**
- Lighthouse performance 90+ on mobile, LCP under 2.5 s.
- Reduced-motion support and static fallbacks for heavy visuals.
- WCAG AA contrast, keyboard navigation, visible focus.
- All content editable from the `/content` folder (JSON and MDX), no code changes needed.
- No database, no paid services. Free static hosting (Vercel, Netlify or Cloudflare Pages).

---

## 5. Content to prepare (placeholders until real content exists)

- [ ] Hero portrait (cut-out preferred) in dark and light versions: `hero-dark.webp`, `hero-light.webp`
- [ ] 3 to 6 case studies: client type, problem, what I built, results (numbers), screenshots
- [ ] Client logos or tool logos for the marquee
- [ ] 3 testimonials (name, role, quote, optional avatar)
- [ ] Services copy and prices (or "Let's talk")
- [ ] CV (PDF)
- [ ] First 3 journal posts (topics below)
- [ ] Domain name: rihal.design

### Starter journal topics
1. How I build custom sites faster with Antigravity
2. What running a small web agency taught me at 22
3. My design process: from blank page to launch

---

## 6. Ventures (what I am building next)

I plan to start, step by step over time:
- an **online software business**,
- a **service business**,
- a **physical business**.

Use this only as a short, optional "Ventures" section or page: a calm, honest line about what I am exploring, with a "Follow along" link to the journal. Do not invent products, names or numbers.

---

## 7. Rules for the build

- Follow **DESIGN.md** strictly for every visual decision.
- Use realistic placeholder content (3 projects, 3 posts) that I can replace.
- Build one section at a time, run the app, fix errors, then summarize what you chose.
- Do not ask questions unless truly blocked; make a sensible choice and tell me.
- Never hard-code content inside components; read it from `/content`.

