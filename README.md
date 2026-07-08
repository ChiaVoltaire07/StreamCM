# StreamCM

StreamCM is a local-first video streaming starter with a React frontend and an Express backend.

## Project goals
- provide a working local MVP for browsing, auth, uploads, moderation, playback, and recommendations
- keep the implementation aligned with the documented monorepo structure
- avoid payment integration for now

## Run locally
1. Install dependencies: `npm install`
2. Start the backend: `npm run dev:server`
3. Start the frontend: `npm run dev`
4. Open http://localhost:5173

## Docker
A starter Compose file is available at [docker-compose.yml](docker-compose.yml) for Postgres, Redis, the server, and the worker.
