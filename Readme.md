# 3D Product Viewer

A MERN + Three.js app to view 3D models and save viewer settings.

**Live demo:** https://3d-product-viewer-peach.vercel.app
**API:** https://threed-product-viewer-wann.onrender.com

## Features
- Load GLB/GLTF models with rotate, zoom and pan
- Ambient and directional lighting
- Background color picker and wireframe toggle
- Model upload API
- Save and restore viewer settings

## Tech Stack
- Frontend: React, Vite, Three.js (React Three Fiber, drei), Axios
- Backend: Node.js, Express, Multer
- Database: MongoDB with Mongoose

## Architecture
```mermaid
flowchart LR
  UI[React viewer] -->|Axios| API[Express API]
  API -->|settings| DB[(MongoDB Atlas)]
  API -->|model files| FS[uploads folder]
```

## API
| Method | Route | Purpose |
|---|---|---|
| POST | /api/models | Upload a model (field: `model`) |
| POST | /api/settings | Save settings |
| GET | /api/settings | Get the latest 20 settings |

## Folder Structure
- `client/src/components`: viewer, model and toolbar
- `client/src/api`: API requests
- `server`: config, models, controllers, routes, middleware

## Run Locally
1. In `server`, add `.env` with `PORT`, `MONGO_URI`, `CLIENT_URL`
2. In `server`: `npm install`, then `npm run dev`
3. In `client`: `npm install`, then `npm run dev`

## Deployment
- Database: MongoDB Atlas
- Backend (Render): root `server`, build `npm install`, start `npm start`, set `MONGO_URI` and `CLIENT_URL`
- Frontend (Vercel): root `client`, set `VITE_API_URL`

## Important Decisions
- React Three Fiber keeps the 3D scene in sync with React state
- Local object URLs show a model instantly, before the upload finishes
- Files are limited to .glb/.gltf and 50 MB

## Limitations and Improvements
- Render's free disk is temporary: move uploads to cloud storage
- GLTF files with separate assets are not supported: use GLB
- The last model is not restored after refresh
- Settings are shared by all visitors: add user accounts