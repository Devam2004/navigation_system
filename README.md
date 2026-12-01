# PDEU Campus Navigation System

A web app that shows the PDEU campus on an interactive map and gives turn-by-turn routes from your current location to campus buildings: academic blocks, the library, and the mess.

## Features

- Interactive campus map built on OpenStreetMap tiles
- Custom markers for each building type (academic block, library, mess)
- Live routing from your current GPS location to any building (Leaflet Routing Machine)
- A details page for each block: description, floors, features, and amenities
- Building data stored in MongoDB and served through a REST API

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontend | React, React Router, Leaflet, React-Leaflet, Leaflet Routing Machine, Axios |
| Backend | Node.js, Express, Mongoose |
| Database | MongoDB (Atlas) |
| Maps | OpenStreetMap |

## How it works

```mermaid
flowchart LR
    User[Browser\ncurrent location] --> UI[React app\nLeaflet map]
    UI -->|GET /api/locations| API[Express API]
    API --> DB[(MongoDB\nPdeuCampus.locations)]
    UI --> OSM[OpenStreetMap tiles]
    UI --> Route[Leaflet Routing Machine\nroute to selected block]
```

## API

| Method | Endpoint | Returns |
| --- | --- | --- |
| GET | `/api/locations` | All campus locations |
| GET | `/api/locations/:name` | One location by name, e.g. `F Block` |

## Project layout

```
backend/    Express API (server.js, models/, routes/)
frontend/   React app (src/Components: CampusMap, Routing, BlockDetailsPage, ...)
location.json   Seed data for campus buildings
```

## Run locally

**Prerequisites:** Node.js 18+ and a MongoDB database (local or Atlas).

### 1. Load the building data

Import `location.json` into a database named `PdeuCampus`, collection `locations`:

```bash
mongoimport --uri "<your-mongodb-uri>" --db PdeuCampus --collection locations --jsonArray --file location.json
```

### 2. Start the API

```bash
cd backend
cp .env.example .env      # then put your MongoDB connection string in MONGO_URI
npm install
npm run dev               # http://localhost:5000
```

### 3. Start the frontend

```bash
cd frontend
npm install
npm start                 # http://localhost:3000
```

Allow location access in the browser so the app can route from where you are.

## Deployment

The frontend works on its own: building data is bundled in `frontend/src/data/locations.json`, so the deployed site needs no backend. To serve data from the API instead, deploy the backend and set `REACT_APP_API_URL` (e.g. `https://your-api.example.com`) in the frontend's environment. If the API is unreachable, the app falls back to the bundled data.

`frontend/vercel.json` rewrites every path to `index.html`, so links like `/block-details/F%20Block` work when opened directly or refreshed.
