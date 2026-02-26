# FXcalibur Productions Website

## Overview
A cinematic, luxury production company website for FXcalibur Productions — a global event production company that fuses Hollywood-grade production with advanced technology and storytelling.

## Architecture
- **Frontend:** React + TypeScript + Tailwind CSS + shadcn/ui + framer-motion
- **Backend:** Express.js with in-memory storage for contact form submissions
- **Routing:** wouter for client-side routing
- **State Management:** @tanstack/react-query

## Theme
- Dark cinematic theme with gold accent colors (hue 42)
- Fonts: Montserrat (sans), Playfair Display (serif), JetBrains Mono (mono)
- Generated hero and background images for visual impact

## Pages & Sections
Single-page landing site with sections:
1. **Hero** — Full-screen hero with tagline "WE ARE YOUR GLOBAL ORCHESTRATOR"
2. **About Us** — Company overview with 8 core capabilities
3. **Services** — 7 service categories (Event Production, Production & Tech, Content & Sound, Talent Management, Consulting, VIP & Concierge, Sponsorships)
4. **Events** — Tabbed interface for Everyone / Corporate / Affiliate events
5. **Memberships** — Three portals: Vendor, Celebrity & Talent, VIP
6. **Team** — Team member showcase
7. **Contact** — Dynamic contact form with inquiry type selection
8. **Footer** — Company info and quick links

## API Endpoints
- `POST /api/inquiries` — Submit a contact form inquiry
- `GET /api/inquiries` — Retrieve all inquiries

## Key Files
- `client/src/pages/home.tsx` — Main landing page with all sections
- `client/src/App.tsx` — App router setup
- `shared/schema.ts` — Data models (users, inquiries)
- `server/routes.ts` — API routes
- `server/storage.ts` — In-memory storage layer
