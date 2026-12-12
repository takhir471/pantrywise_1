# PantryWise implementation plan

## Vision
Cook smarter. Waste less. Deliver a credible AI-assisted kitchen platform.

## Implemented prototype
- Dark/gold responsive React UI
- Local browser pantry management, including quantities and expiry dates
- Recipe ingredient matching and missing-ingredient shopping list
- Sample weekly meal generation
- Simple recipe suggestion (not actual AI)
- Basic pantry insights
- Node unit tests for pure logic

## Production work remaining
- Authenticated backend, database, migrations, access control
- Secure server-side AI provider integration
- Allergen and food safety validation with trusted data
- Reliable ingredient units, recipe quantities, and full stock subtraction
- Recipe sourcing, personal preferences, filters, nutrition, budgets
- Functional shopping list from meal plan and user-specific analytics
- End-to-end and accessibility/security testing
- Environment-based deployment, CI, documentation and monitoring

Do not describe the prototype as production-ready. It presently stores data in localStorage and has no real LLM integration.


## Milestone: cloud-ready free-first release (December 2026)
- Added optional Supabase Auth and RLS-protected per-user cloud state.
- No Supabase account or database is provisioned yet; end-to-end cloud login requires setup described in CLOUD_SETUP.md.
- Added safe manual cloud backup, restore, and delete. No automatic synchronization or conflict management.
- Added pantry categories and storage location metadata and excluded expired items from ingredient availability matching.
- Added regression tests and retained GitHub Pages deployment.

## Remaining launch blockers
- Provision and configure Supabase Auth, run RLS schema and test two-account isolation.
- Product-grade ingredient quantity conversion, allergen handling, trusted recipe source, food safety logic and E2E testing.
- Real AI Chef requires a secure server-side model API, per-user quota and provider billing or a self-hosted model.
- Accessibility review, broader security tests, monitoring and privacy/terms documentation.
