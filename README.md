# Gastronomy Globe

A free, open-source culinary travel guide focused on UNESCO's Creative Cities Network and the food cultures, landscapes, producers and seasonal experiences connected to place.

**Live source repository:** https://github.com/vinaynaidu34-coder/gastronomy-globe

## Run locally

This is a static HTML/CSS/JavaScript application. From the repository root:

```bash
python -m http.server 8000
```

Open http://localhost:8000. A local server is recommended because the application loads separate JavaScript data files.

## Current release

- Responsive editorial homepage and navigation
- Interactive destination map using Leaflet and OpenStreetMap
- Searchable and region-filtered starter destination directory
- UNESCO profile links and explicit starter-data caveats
- Sixty-six source-attributed city field guides covering Parma, Jeonju, Chengdu, Tucson, Bergen, Tsuruoka, Belém, Dénia, Gaziantep, Phuket, Macao, Hyderabad, Hatay, Belo Horizonte, Shunde, Popayán, Ensenada, Zahlé, Östersund, Rasht, Alba, Burgos, Florianópolis, Buenaventura, Cochabamba, Panama City, Paraty, San Antonio, Afyonkarahisar, Arequipa, Bendigo, Bergamo, Mérida, Portoviejo, Yangzhou, Overstrand Hermanus, Bohicon, Buraidah, Huai’an, Kermanshah, Kuching, Lankaran, Phetchaburi, Rouen, Saint Petersburg, Santa Maria da Feira, Thessaloniki, Usuki, Battambang, Chaozhou, Fribourg, Gangneung City, Herakleion, Iloilo City, Nkongsamba, Al-Madinah Al-Munawwarah, Cuenca, Kelowna, Launceston, Lucknow, Manizales, Matosinhos, Quanzhou, San Javier de Loncomilla, Songkhla and Zaragoza
- Fieldwork anchors for producer visits, food workshops, living agricultural heritage and comparative tastings
- Seasonal guidance that distinguishes indicative produce windows from confirmed event dates
- Searchable field guides with source and verification notes
- Foodways, markets, producers and seasonality editorial sections
- Culinary calendar framework
- Trip planner with destination stops, cost estimates, currency selection and notes
- Browser-local persistence
- JSON itinerary and CSV budget exports
- GitHub Pages deployment workflow

## Scope and data integrity

This project is the **UNESCO-oriented culinary travel application**. It is separate from any food-health, disease-prevalence or molecular-gastronomy research archive.

The directory currently contains 66 unique cities returned by UNESCO’s official Gastronomy-filtered Creative Cities directory, with designation years. The source is the official UNESCO directory; designation status should be rechecked periodically because the network changes. Foodway notes are concise editorial descriptors, not fully researched cultural histories. Twenty-two deeper city field guides are included across five researched batches; each links to institutional, UNESCO or official destination sources and states its verification limitations. All 66 designated UNESCO Cities of Gastronomy now have source-attributed field guides. The existing guides are not exhaustive histories and should not be generalized to every community in a city. They are not exhaustive histories and should not be generalized to every community in a city. A separate Matara record is explicitly labelled as a culinary destination, not a UNESCO-designated City of Gastronomy.

Do not interpret sample seasonal descriptions as confirmed event dates. Event schedules, access, prices, opening hours, trail conditions, transport and operator availability must be checked with local organizers and providers before travel.

## Architecture

- `index.html` — application structure
- `styles.css` — responsive visual system
- `app.js` — client-side interface and planner logic
- `data.js` — structured destination records and source registry
- `profiles.js` — curated, source-attributed city field guides
- `DATA_SOURCES.md` — data standards and primary-source starting points
- `.github/workflows/deploy.yml` — GitHub Pages deployment

Data and application logic are deliberately separated to support later expansion and migration.

## GitHub Pages

The workflow in `.github/workflows/deploy.yml` deploys the repository root to GitHub Pages when changes are pushed to `main`. The deployment workflow configures Pages and runs data/profile validation before publishing. The public site is intended at https://vinaynaidu34-coder.github.io/gastronomy-globe/; check the latest Actions run if a new commit is still deploying.

## External services

The map uses OpenStreetMap tiles and Leaflet from public CDNs; fonts are loaded from Google Fonts. These require internet access and are subject to their providers' terms, usage policies and availability. This release does not provide live flight search, bookings, live event availability, user accounts, cloud sync or a backend API.

## Contributing

Please include source URLs, access dates where relevant, and a clear verification status for new factual records. Avoid copying copyrighted guidebook content or images without permission.

## License

MIT. See [LICENSE](LICENSE).
