# Dishaara

**A travel guide and trip planner for India's 8 Union Territories, with safety information built in.**

[**Visit the live site →**](https://sih-main-six.vercel.app)

Built for Smart India Hackathon (SIH) 2026.

![The Destinations page, showing a card for each Union Territory](docs/screenshots/destinations.jpg)

Dishaara covers Andaman & Nicobar Islands, Chandigarh, Dadra & Nagar Haveli and Daman & Diu, Delhi, Jammu & Kashmir, Ladakh, Lakshadweep and Puducherry.

## What you can do

- **Explore** 48 places across all 8 territories. Each territory has its own hand-drawn, animated scene and a local greeting.
- **Plan a trip** with a day-by-day itinerary builder that checks whether the plan is realistic.
- **See it on a map** with attractions, hospitals and routes between stops.
- **Check festivals** in a calendar of 21 events. Dates that aren't final are marked that way.
- **Stay safe** with national helplines, travel advisories and nearby emergency facilities.
- **Ask Yatra AI** about places, seasons, permits and safety. Answers cite their sources.
- **Share stories** from your own trips in the travellers' journal.
- **Book elsewhere, faster.** Dishaara sends you to Skyscanner, Airbnb, IRCTC, Uber or official tourism portals, with your trip details filled in where the site allows it.

| | |
|---|---|
| ![Puducherry page with its animated street scene](docs/screenshots/puducherry.jpg) | ![Itinerary page for choosing a territory](docs/screenshots/itinerary.jpg) |
| **Territory pages** | **Itinerary planner** |
| ![Map of Delhi with numbered stops and a route](docs/screenshots/map.jpg) | ![Festival calendar with event cards](docs/screenshots/festivals.jpg) |
| **Map** | **Festival calendar** |
| ![Safety page with national helpline numbers](docs/screenshots/safety.jpg) | ![Booking page with six travel services](docs/screenshots/booking.jpg) |
| **Safety centre** | **Booking** |

## Run it on your computer

You need [Node.js](https://nodejs.org) 20.9 or newer.

```bash
git clone https://github.com/TashStack-18/SIH-main.git
cd SIH-main
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). **No API keys are needed**: anything without a key uses a free service or the data in this repo.

### Optional API keys

To turn on more live data, copy the example file and fill in only the keys you have:

```bash
cp .env.example .env.local
```

| Feature | Key | Without a key |
|---|---|---|
| Yatra AI | `OPENAI_API_KEY` or `GEMINI_API_KEY` | Rule-based answers from the project's own data |
| Mapbox map | `NEXT_PUBLIC_MAPBOX_TOKEN` | A simpler backup map |
| Routes | `MAPBOX_SECRET_TOKEN`, `TOMTOM_API_KEY` or `GOOGLE_MAPS_API_KEY` | OSRM, then a distance estimate |
| Weather | `OPENWEATHER_API_KEY`, `WEATHERAPI_KEY` | Open-Meteo |
| Flights and hotels | `AMADEUS_CLIENT_ID`, `AMADEUS_CLIENT_SECRET` | Sample schedules and government stays |
| Currency | `EXCHANGERATE_API_KEY` | Free exchange-rate feed |
| Sign-in | `JWT_SECRET` | Set your own before any public deployment |

Never commit `.env.local`.

### Checks

```bash
npx jest
npm run build
```

## How it's built

Next.js 16 (App Router), React 18, TypeScript, Tailwind CSS, Mapbox GL and Zustand, hosted on Vercel. The pages and the API are one Next.js app.

```
src/app/                       Pages and shared components
src/app/api/v1/                API routes
src/app/components/doodles/    Hand-drawn scenes
src/css/                       Design tokens and styles
src/lib/ai/                    Yatra AI: search, tools and safety checks
src/lib/itinerary/             Trip building and feasibility checks
src/lib/providers/             Weather, maps, flights, hotels, currency
src/js/data/                   Territory, place, festival and safety data
tests/                         Jest tests
docs/                          Design and architecture notes
```

`frontend/` and `backend/` hold a separate split version with an Express server. The live site doesn't use them.

### API

Everything is under `/api/v1`. A few to try on the live site:

- [`/territories`](https://sih-main-six.vercel.app/api/v1/territories)
- [`/destinations`](https://sih-main-six.vercel.app/api/v1/destinations)
- [`/festivals`](https://sih-main-six.vercel.app/api/v1/festivals)
- [`/safety/contacts`](https://sih-main-six.vercel.app/api/v1/safety/contacts)
- [`/weather?lat=34.15&lng=77.57`](https://sih-main-six.vercel.app/api/v1/weather?lat=34.15&lng=77.57)

## Good to know

This is a hackathon prototype:

- There is no database yet. Accounts, server-saved itineraries and new stories are held in memory and can disappear when the server restarts.
- Flight and hotel results are samples unless Amadeus keys are set. Check prices with the provider.
- **Dishaara does not contact emergency services for you.** In an emergency in India, call **112**.

## Team

- [Tashvi Adhlakha](https://github.com/TashStack-18)
- [Subham Das](https://github.com/subham-OPS08)
- [Bhavesh Lakhmani](https://github.com/bhaveshlakhmani25-ui)
- [Aariyan Kumar](https://github.com/aariyan-kumar21)
- [Reuben Raju](https://github.com/Reuben-06)

## Credits

The booking page photographs are from Wikimedia Commons. Photographers and licences are listed under [Photo credits](https://sih-main-six.vercel.app/privacy#photo-credits).
