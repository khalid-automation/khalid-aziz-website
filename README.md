# Khalid Aziz: AI automation for clinics and dental practices

Astro, TypeScript, Tailwind CSS 4, GSAP. Static output.

```
npm install
npm run dev
npm run build     # writes dist/
npm run check     # type check
```

## Before launch

1. Set `SITE_URL` to the live domain. Canonicals, sitemap and robots.txt use it.
2. Set `PUBLIC_FORM_ENDPOINT` to a URL that accepts a JSON POST. Until then the contact form tells visitors the request was not sent.
3. Add email, phone and social links in `src/config/site.ts`. Empty ones are not shown.
4. Add the portrait as `src/assets/images/khalid-aziz.jpg` (4:5, at least 1000px wide). It replaces the placeholder on its own.
5. Read the FAQ, process and insights copy and confirm it matches how you work.

## Where things are

- `src/styles/tokens.css`: design tokens
- `src/styles/global.css`: type styles and shared components from the design system
- `src/content/`: service details and insights articles (Markdown)
- `src/config/`: contact details, navigation, FAQ, showcase scenarios
- `src/scripts/interactions.ts`: behaviour that works without motion
- `src/scripts/animations.ts`: all GSAP work

## Design sources

- Hero, header and type follow the Hygraph hero section from 21st.dev (Manrope, Space Grotesk). Colours are the Dark Sky blue theme (`#0a75b3`, night `#043250`, cream `#f4ede4`); the hero film is recoloured to match. Hygraph's logo, copy and customer logos are not used.
- `public/hero.webm`, `public/hero.mp4` and `src/assets/images/hero-poster.jpg` are Hygraph's background film and a still from it. Get permission or replace them before launch.
- The names under the hero are tools used in `src/config/projects.ts`, not customers.
- Card shapes and section layout follow the Task GrowthX design system.
- The earlier blue version with the mountain photo is in `../khalid-aziz-blue-version.zip`.

## Services page

Each service has its own demo in `src/components/services/`. The example texts are at the top of each file. Tasks picked on the opening desk are carried into the closing question on the page.

## Voice agent call (home page)

The words, timings and steps of the example call are in `src/config/call.ts`. The wave, captions and calendar in `VoiceAgentService.astro` follow them.

## Header

Five links live in `nav` in `src/config/site.ts`. Services and Work open panels (`MegaMenu.astro`, `WorkMenu.astro`).

## Contact page

The choices and their examples are `needs` in `src/pages/contact.astro`. The confirmation shows only after `PUBLIC_FORM_ENDPOINT` has accepted the message.

## Workflow pages

`/work` lists every workflow and `/work/<id>` is its page. Words and screenshot come from `src/config/projects.ts`; the live map, its routes and the menu groups come from `src/config/flows.ts`. To add one, add an entry with the same id to both files and put the id in a group.

## Copy rules

- The assistants never give medical advice. Urgent and clinical questions go to staff. Keep this in any new copy.
- Do not name clinics as clients, or claim results or privacy certifications, unless there is proof.
- In `src/config/projects.ts`, `body` says what the workflow does and `clinic` says how a clinic could use it.

## Projects and photos

- Projects: `src/config/projects.ts`, with screenshots in `src/assets/images/projects/<id>.png`. Larger screenshots (1600px or wider) will look sharper.
- Before adding a screenshot, crop out email addresses, phone numbers and workspace URLs.
- Projects photo: Paul Pastourmatzis, Unsplash (unsplash.com/photos/mqO0Rf-PUMs), recoloured to the site's blue.
