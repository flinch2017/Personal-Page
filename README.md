# Personal Portfolio (Node.js + Express + EJS)

Simple personal/portfolio site using Node.js, Express, and EJS templates.

## Prerequisites
- Node.js 18+ and npm

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start in dev (auto-reload):
   ```bash
   npm run dev
   ```
3. Or start normally:
   ```bash
   npm start
   ```

Then open `http://localhost:3000`.

## Customize
- Edit site name/tagline in `src/server.js` under `app.locals.site`.
- Update navigation in `app.locals.site.nav`.
- Update pages in `views/*.ejs` and styles in `public/css/styles.css`.

### Donations
- Edit donation options in `src/server.js` under `app.locals.donate.links`.
- Replace each `href` with your live PayPal/Ko-fi/BMC link.
- Page lives at `/donate` and is linked in the header.

## Structure
```
src/
  server.js        # Express server
views/
  index.ejs
  about.ejs
  projects.ejs
  partials/
    header.ejs
    footer.ejs
public/
  css/styles.css
  js/main.js
```

## License
MIT