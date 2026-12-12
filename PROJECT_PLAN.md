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
