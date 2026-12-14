# sona-folio

Sona Diallo's portfolio and consulting site: a static HTML/CSS site with a little vanilla JavaScript. No framework, no build step, no tracking.

## Structure

```
index.html        Home: hero (photo collage), clients, results, designing for the common good
                  (four principles), five audience paths, four practices, selected work
                  (filterable by path), how I work with communities, ways to work together,
                  field notes
about.html        Why this work, career timeline, where I stand in a system, photos from the
                  work, how-I-work diagram
notes.html        Field notes: three short essays, each tied to a case study
contact.html      Project inquiry (opens the visitor's email app; nothing is stored)
404.html          Not-found page
work/             Nine case studies, one template:
                  at-a-glance summary, diagram, section rail, "what a client gets", next case
css/site.css      Design system: tokens, components, pages, responsive, reduced motion
js/site.js        Mobile menu, scroll reveals, work filter, case progress rail, inquiry form
assets/fonts/     Self-hosted Newsreader, Inter, IBM Plex Mono (SIL Open Font License)
assets/diagrams/  SVG source for the diagrams (inlined into the pages)
assets/photos/    Photos and screenshots from the work (WebP)
assets/           favicon.svg, og-image.png (link-preview image)
```

## Adding photos

Photos from the earlier Figma sites and recent uploads are in `assets/photos/` and placed on the homepage, About page, and seven case studies. Remaining slots are marked with HTML comments (search for `Photo slot` and `To add`), including the headshot on the homepage and the portrait on the About page. Stock photos from the old site were not carried over.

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

The two Chiwara figures are labeled as estimates on the page: task completion on tested flows (about 85%) and time from a request to a confirmed interpreter (a few hours). Confirm them with real results, or change the wording to match what was measured, before publishing:

- `work/chiwara-interpreter-app.html`, Testing with interpreters: task completion
- `work/chiwara-interpreter-app.html`, The outcome: time from a request to a confirmed interpreter

Check that no placeholder is left with `grep -rn 'class="tbc"' .`, which should return nothing.
