# SafeZone Africa — Web App

A multi-hazard community safety website: weather, floods, wildfires and disease
outbreaks, location-aware. Built with Vite + React.

## Run it locally

```
npm install
npm start
```

Then open the URL shown in the terminal (usually http://localhost:5173).

## Build for deployment

```
npm install
npm run build
```

This outputs a static site into `dist/` — upload that folder to any static host
(Vercel, Netlify, GitHub Pages, etc.).

## Notes

- The map uses Leaflet, loaded from a CDN at runtime — no extra install needed.
- Weather/flood data comes from Open-Meteo; reverse geocoding from BigDataCloud.
- Wildfire and outbreak data are currently modeled/placeholder — see the original
  README in this bundle for what to wire up for production (NASA FIRMS, Ghana
  Health Service / WHO feeds).
