# Full MVP Implementation Plan

## Overview
Build a new web app in `C:\Projects\VR-project` that includes:
- Apartment search + listings
- Listing detail page
- Embedded 3D walkthrough (basic room navigation and controls)

We will use React + Vite + Three.js (via React Three Fiber) for fast setup and good WebGL support.

## Architecture (MVP)
```mermaid
flowchart LR
  user[User] --> webApp[ReactApp]
  webApp --> listings[MockListingsData]
  webApp --> threeViewer[ThreeViewer]
  threeViewer --> roomState[RoomState]
```

## Steps
1) Scaffold a new Vite React app at repo root  
   - Create `package.json`, `vite.config.ts`, `index.html`, `src/` files.
   - Install dependencies: `react`, `react-dom`, `react-router-dom`,
     `three`, `@react-three/fiber`, `@react-three/drei`.

2) Create the data layer (mock listings)  
   - Add `[C:\Projects\VR-project\src\data\listings.ts](C:\Projects\VR-project\src\data\listings.ts)` with 3–5 sample apartments.  
   - Include fields: `id`, `title`, `location`, `price`, `beds`, `baths`,
     `sqft`, `images`, `description`.
   - Add simple placeholder images under
     `[C:\Projects\VR-project\public\images](C:\Projects\VR-project\public\images)`.

3) Build UI pages and routing  
   - Add `[C:\Projects\VR-project\src\main.tsx](C:\Projects\VR-project\src\main.tsx)` to wire `react-router-dom`.  
   - Create page components:
     - `[C:\Projects\VR-project\src\pages\HomePage.tsx](C:\Projects\VR-project\src\pages\HomePage.tsx)` (search + listings)
     - `[C:\Projects\VR-project\src\pages\ListingPage.tsx](C:\Projects\VR-project\src\pages\ListingPage.tsx)` (detail + 3D viewer)
   - Add shared UI components in `src/components`:
     - `SearchFilters`, `ListingCard`, `ListingGallery`.

4) Implement the 3D walkthrough  
   - Add `[C:\Projects\VR-project\src\components\ApartmentViewer.tsx](C:\Projects\VR-project\src\components\ApartmentViewer.tsx)`.  
   - Use R3F + Drei to render simple room geometry (floor, walls, furniture
     blocks) so the app works without external model files.  
   - Add room navigation:
     - Clickable hotspots to switch between 2–3 rooms.  
     - State stored in a `useState` hook.  
   - Controls:
     - Desktop: `OrbitControls` + simple WASD camera translate.  
     - Mobile: touch drag via `OrbitControls`, pinch to zoom.

5) Styling and UX polish  
   - Add `[C:\Projects\VR-project\src\styles.css](C:\Projects\VR-project\src\styles.css)` for layout, cards, and 3D viewer container.  
   - Provide a “Back to listings” link and a “Enter 3D Tour” button.  
   - Add a lightweight loading state in the 3D viewer.

6) Documentation  
   - Add `[C:\Projects\VR-project\README.md](C:\Projects\VR-project\README.md)` with setup steps:
     - `npm install`
     - `npm run dev`

## Acceptance Criteria
- User can search/filter listings and open a listing detail page.
- Listing detail shows photos + a working 3D walkthrough panel.
- 3D viewer allows basic camera control and room switching.
- App runs on desktop and mobile browsers.

## Notes
- Start with primitives for the 3D scene to avoid external assets.
