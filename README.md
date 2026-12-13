# sona-folio

Sona Diallo's portfolio and consulting site: a static HTML/CSS site with a little vanilla JavaScript. No framework, no build step, no tracking.

## Structure

```
index.html        Home: hero, clients, results, five audience paths, four practices,
                  selected work (filterable), how I work, ways to work together, more work
about.html        Background, career timeline, how-I-work diagram
contact.html      Project inquiry (opens the visitor's email app; nothing is stored)
404.html          Not-found page
work/             Nine case studies, one template:
                  at-a-glance summary, diagram, section rail, "what a client gets", next case
css/site.css      Design system: tokens, components, pages, responsive, reduced motion
js/site.js        Mobile menu, scroll reveals, work filter, case progress rail, inquiry form
assets/fonts/     Self-hosted Newsreader, Inter, IBM Plex Mono (SIL Open Font License)
assets/diagrams/  SVG source for the diagrams (inlined into the pages)
assets/           favicon.svg, og-image.png (link-preview image)
```

## Adding photos

Every page has HTML comments marking where a photo belongs (search for `Photo slot` and `To add`). Put images in `assets/photos/` and follow the comment, for example the headshot on the homepage and the portrait on the About page.

## Diagrams

Each case study's diagram is drawn from that case's own facts. The SVG source lives in `assets/diagrams/`; the pages contain an inlined copy between `<!--DIAGRAM:name-->` and `<!--/DIAGRAM-->` so the site fonts apply. If you edit an SVG, update the inlined copy too.

## Running locally

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Notes

- Ocho Supper Club is intentionally excluded. "Appleseed Impact" was also named for exclusion but does not appear on either source site.
- The language service design offer has been removed; Chiwara remains as a product and service design case study.

## Before publishing

Placeholder figures are marked with the `.tbc` class (gold highlight, square brackets) and an HTML comment. Replace each with the real result, or delete the sentence:

- `work/chiwara-interpreter-app.html`, Testing with interpreters: task completion **[from about 60% to about 85%]**
- `work/chiwara-interpreter-app.html`, The outcome: time from a request to a confirmed interpreter **[from about a day to a few hours]**

Find them with `grep -rn 'class="tbc"' .`
