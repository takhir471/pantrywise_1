# PantryWise

**Cook smarter. Waste less.**

PantryWise is a responsive React + Vite smart-kitchen application. The current release is a **local-first prototype** — it is not yet a secure multi-user production service.

## Features
- Editable pantry inventory with quantities, units and optional expiry dates
- Expiry reminders for dates in the next seven days and expired-food flags
- Recipe matching, recipe details and clear cooking instructions
- Seven-day editable meal plan and shopping-list generation
- Deduplicated shopping list with purchased checkboxes
- Keyword-driven cooking suggestions (not a connected AI model)
- Inventory counts and basic insights

## Run locally
Install Node.js 22+, then run:
```sh
npm install
npm run dev
```
Open the URL printed by Vite, usually http://localhost:5173.

## Check changes
```sh
npm test
npm run build
```

## Deploy static preview
```sh
npm run build
```
Upload the generated `dist` directory to a static host (e.g. Vercel or Netlify). The hosted prototype is usable on each browser but does **not** sync across devices.

## Important limitations
- User information is stored only in browser localStorage; there is no authenticated backend, database or shared account.
- The AI Chef is rule-based. Live LLM calls require server-side credentials and deterministic food-safety checks before release.
- Recipe ingredient matches are name-based and do not check precise amounts, allergies, storage or freshness.
- No claims of measured food savings or nutrition accuracy are made.

## Roadmap
Secure auth + database, inventory APIs, account-scoped shopping and meal plans, verified recipe/nutrition sources, food-allergen guardrails, AI API integration, accessibility and end-to-end tests, hosted deployment. See PROJECT_PLAN.md.

## Optional cloud accounts (Supabase)
The app remains fully usable without cloud configuration. For cross-device backup, create a Supabase Free project and follow [CLOUD_SETUP.md](CLOUD_SETUP.md), including the owner-only RLS policies in [supabase/schema.sql](supabase/schema.sql).

Account features (once configured): email/password registration and login, explicit cloud backup and restore, sign-out, and deletion of the cloud backup. Sync is **manual** and restoring can overwrite local data. No service-role key is shipped to the browser. **Cloud support cannot be tested end-to-end until a Supabase project exists.**

## Key decisions
- Free-first static GitHub Pages deployment
- Private per-user cloud backup as an optional integration
- No direct AI API calls from the browser: the recipe helper is rule-based until a secure, budget-controlled server endpoint is configured
- Inventory categories (produce, dairy, protein, grains, etc.) and storage locations (pantry, fridge, freezer)

## Learning notes
See `src/logic.js` for pure recommendation logic, `src/main.jsx` for React UI, `src/cloud.js` for Supabase access, and `.github/workflows` for CI/deployment.
