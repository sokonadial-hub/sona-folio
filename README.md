# sona-folio

Sona Diallo's portfolio and consulting site — a static HTML/CSS build, no framework or build step required.

## What this is

Built from the newer portfolio (sokonadesign.figma.site) as the base — its light editorial layout, stats, and "how I work" structure — with two additions:

1. **Three case studies restored to full depth**: Bathily Business Group, The Rally Cat, and ROOTS Week 2020 existed on the older portfolio (film-poster-71384378.figma.site) as full narrative chapters with artifact photos, but were reduced to one-line entries on the newer site. They're rebuilt here as full case study pages, matching the depth of the other six.
2. **A new practice page**: `language-service-design.html`, a language service design offer for African languages, built on the Chiwara interpreter app case study as its proof point.

**Ocho Supper Club** is intentionally excluded, per instruction. **"Appleseed Impact"** was also named for exclusion, but does not appear under that name on either source site — nothing was found to exclude.

## Structure

```
index.html                      Home: hero, stats, practices, work grid, how-I-work, language teaser, more work, contact
about.html                      Bio and career timeline
contact.html                    Contact page
language-service-design.html    African language service design offer
work/
  cradle-cincinnati.html
  npbea-equity-toolkit.html
  chiwara-interpreter-app.html
  mke-boss.html
  aamc-strengthening-pathways.html
  fd-grill.html
  bathily-business-group.html   (restored to full case study depth)
  the-rally-cat.html            (restored to full case study depth)
  roots-week-2020.html          (restored to full case study depth)
css/site.css                    Shared design system
```

## Artifact treatment

Every case study carries a captioned figure block — a merge of the old site's framed-photo-with-caption pattern and the new site's problem-first narrative. Figures are placeholder blocks labeled with what real artifact should go there (a research wall photo, a service blueprint, a screenshot); swap in actual images before publishing.

## Running locally

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.
