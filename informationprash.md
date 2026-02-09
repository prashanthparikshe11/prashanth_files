MITRA Project Log (informationprash)
====================================

Purpose
-------
Single source of truth for what's implemented across:
- admin_backend
- admin_frontend
- apps/mobile
- prashanth_files (docs, logs, packages)

Last Updated
------------
- 2026-02-09

Repository Structure
--------------------
- admin_backend/ (Node.js + Express + MongoDB)
- admin_frontend/ (Admin web UI skeleton)
- apps/mobile/ (Expo React Native app, new structure)
- prashanth_files/packages/core/ (shared core package)
- prashanth_files/docs/ (PRD, API contract, events, data model)
- prashanth_files/logs/mitra.log (server logs)
- prashanth_files/informationprash.md (project log)

admin_backend Status
--------------------
Completed:
- Express app with middleware, rate limiting, and health route
- MongoDB connection using Mongoose
- Core models: User, Product, ContentItem, Test, Question, LiveClass, Purchase, Coupon, Doubt
- API routes and controller stubs
- Seed script with sample data (products, content, tests, live, coupons)
- Mongo migration file for indexes
- OpenAPI draft in docs/openapi.yaml

Next Steps (Backend)
--------------------
- Replace OTP flow (currently stubbed)
- Add auth middleware once needed
- Implement real Razorpay integration
- Implement access control checks (free vs paid)
- Expand tests engine (attempts + scoring)

admin_frontend Status
---------------------
Completed:
- Admin UI skeleton with SideNav + TopBar
- Dashboard page and placeholders for Products/Content/Live/Tests/Coupons/Users/Reports/Settings

Next Steps (Admin UI)
---------------------
- Set up routing per page
- Connect to backend APIs
- Add tables/forms for CRUD

mobile_app_mitra Status
-----------------------
Removed. The app now lives in apps/mobile (Expo).

apps/mobile Status
------------------
Completed:
- App.tsx bootstrapped
- Bottom tabs + stack navigation via React Navigation
- Placeholder screens for Home/Classes/Tests/Store/Profile
- Basic auth gating (logged-in vs logged-out)
- On-screen OTP generation for dev flow
- Centralized API client scaffolding (packages/core + app service)
- Added Expo app config (app.json), index.js, babel config, tsconfig
- Installed React Navigation required deps and TypeScript types
- Added reanimated Babel plugin and gesture/safe-area root wrappers
- Pinned workspace React version to 19.1.0 via root overrides
- Added white/yellow/black theme and banner carousel on Home
- Applied theme to Auth and Loading screens
- Hid Home header to avoid duplicate title

Next Steps (apps/mobile)
------------------------
- TODO: Set API_BASE_URL in prashanth_files/packages/core/api.ts
- TODO: Replace dev OTP with SMS provider for production
- Add data fetching + loading states
- TODO: Replace banner images with MITRA assets
- TODO: Add proper icons/logos for tabs
- TODO: Replace placeholder yellow/black with exact Parikshe colors (from site CSS or logo)

Run Instructions
----------------
Backend:
- cd admin_backend
- npm install express mongoose cors dotenv morgan helmet express-rate-limit
- node src/server.js
- node seed/seed.js

Logging
-------
- File: prashanth_files/logs/mitra.log
- Server requests are appended via morgan stream

Recent Updates
--------------
- Added MongoDB backend scaffolding and seed data
- Added admin panel UI skeleton
- Added mobile app screen scaffolds
- Created informationprash.md and logs/mitra.log
- Wired mobile screens to backend for live data
- Added simple tab navigation and Buy Now actions
- Added apps/mobile structure and placeholder navigation
- Installed React Navigation + secure storage dependencies
- Added secure storage + OTP dev auth flow
- Added API client scaffolding and app service wrapper
