# Personal Webpage

Source code for my personal Webpage. This static site serves as a showcase for projects, experience and a blog.

## Tech Stack

- HTML5, JavaScript (ES6+), no framework
- Tailwind CSS v4 (prebuilt into `assets/css/style.css`)
- IBM Plex Sans and Mono (self-hosted, SIL Open Font License)
- Icons: Lucide (ISC) and Font Awesome Free brand icons (CC BY 4.0), inlined as an SVG sprite in `index.html`

## Usage

To view the site locally:

1. Clone the repository.
2. Open `index.html` in a web browser, or serve the folder (`python3 -m http.server`).

All content (profile, projects, resume, blog posts) lives in `assets/js/data.js`.
Browsers set to Spanish, or visitors who pick it with the language button, get the text in `assets/js/data.es.js`; anything missing there is shown in English.

## Editing styles

`assets/css/style.css` is generated from `assets/css/input.css`. After changing `input.css`
or using a Tailwind class that is not used anywhere yet, rebuild it:

```sh
npm install --no-save @tailwindcss/cli@4.1.17 tailwindcss@4.1.17
npx @tailwindcss/cli -i assets/css/input.css -o assets/css/style.css
```

## Author

**Guillermo Ramos Santos**
- [GitHub](https://github.com/Promete04)
