# Cally Howell · The Scholium

My portfolio: one page that scrolls from the Cosmic Cliffs, through a galaxy of my projects, down to a gas giant whose moons are my skills, and out the far side on a rocket that draws my flight log.

Live at **https://thescholium.github.io/callyhowell/**

## What is here

| Path | What it is |
|---|---|
| `index.html` | The page and all of its text |
| `css/style.css` | Layout and type (Istari colours: EB Garamond, Cormorant Garamond, Silkscreen) |
| `js/app.js` | The drawing: cosmic cliffs, galaxy, gas giant, moons, rocket and the timeline trail |
| `img/` | Project screenshots and the favicon |

There is no build step and no dependency. Every scene is drawn live on a `<canvas>` at a low resolution, so the pixels stay crisp.

## Edit the content

All the content is data at the top of `js/app.js`:

- `PROJECTS`: the novae and star clusters in the galaxy (name, description, links, image)
- `MOONS`: the skills, one moon each (`type` picks the surface: `io`, `europa`, `ganymede`, `callisto`, `titan`, `enceladus`, `mars`, `triton`)
- `EVENTS`: the flight log, oldest first

The headings, honours and contact details are in `index.html`.

## Run it on your computer

```sh
python3 -m http.server
```

Then open http://localhost:8000.

## Publish with GitHub Pages

Settings → Pages → Source: **Deploy from a branch**, Branch: **main**, folder **/ (root)**. Every push to `main` then updates the site within a minute or two.

## Accessibility

Every project and skill also has a button, so keyboard and touch users get the same cards as people who point at the canvas. If the system asks for reduced motion, the scenes stop moving.
