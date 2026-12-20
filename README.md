# Rahzar Properties

Curated property. Clear direction.

A premium multi-page web app for Rahzar Properties, Karachi: a buyer-first property advisory and developer sales partner.

## Pages
Each page is a hash route on one static site, so every page has its own link:

- `#home`: hero, quick match, curated projects, Karachi zones, Rahzar Review
- `#properties`: search, filters and sorting across all projects
- `#project-<id>`: project page with overview, Rahzar Review checklist, payment and yield scenarios, location
- `#match`: the 7-question property match quiz (remembers answers on the device)
- `#compare`: compare up to 3 projects side by side
- `#builders` and `#builder-<id>`: developer profiles
- `#planner`: budget and affordability planner
- `#overseas`, `#partners`, `#about`, `#consult`

## Run it
It is plain HTML, CSS and JavaScript with no build step. Serve the folder with any static server:

```
python3 -m http.server 8000
```

Then open http://localhost:8000. It can be deployed as-is to GitHub Pages, Netlify, Vercel or any host.

## Editing content
- **Inventory:** `js/data.js` holds contact details, zones, builders and projects. Add a project by copying an entry.
- **Photos:** put images in `assets/img/` and set `image: "assets/img/<project-id>.webp"` on a project.
- **Hero image or video:** set `media.heroImage` / `media.heroVideo` in `js/data.js`.
- **Design:** `css/app.css`. Brand colours: teal `#0B5D63`, aqua `#4FB7B0`, ivory `#F5F4ED`, deep teal `#0F4449`.

Prompts for generating images and the hero video are in `docs/image-and-video-prompts.md`.

## Important
All project prices, yields, payment plans and review statuses in `js/data.js` are **sample data** and are labelled as such on the site. Verify every figure with the developer before launch.
