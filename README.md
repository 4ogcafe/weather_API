# Weather-API

A small React (create-react-app) app that shows the current weather for a city using the OpenWeatherMap API.

## Setup

```powershell
npm install
npm start
```

Then open http://localhost:3000. Type a city name in the search box and press **Search**.

![Weather-API overview](docs/demo/app-overview.png)

See the [demo guide](docs/DEMO.md) for a step-by-step walkthrough.

## Scripts

- `npm start` – run the dev server
- `npm run build` – create a production build in `build/`

## Project layout

- `src/App.js`, `src/index.js` – app entry point
- `src/weather/temp.js` – search box and data fetching
- `src/weather/weathercard.js` – weather card UI
- `src/weather/style.css` – styles (loads Google Fonts and weather-icons from CDN)
- `public/` – static assets and the HTML template
- `static/`, `index.html`, `asset-manifest.json` at the root – the previously deployed build (GitHub Pages, `gh-pages` branch)

## Note

The OpenWeatherMap API key is currently hard-coded in `src/weather/temp.js`. Move it to an environment variable (e.g. `REACT_APP_OPENWEATHER_KEY`) before publishing the source.
