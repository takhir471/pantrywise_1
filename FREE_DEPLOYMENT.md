# Free deployment and cost guide

## Publish to GitHub Pages ($0 for public repositories)
1. Merge pull request #1 into `main` **after reviewing checks**.
2. Open repository Settings → Pages → Build and deployment → Source → select **GitHub Actions**.
3. Open Actions → **Deploy free static preview to GitHub Pages** → Run workflow (or push to main).
4. When the workflow passes, open https://takhir471.github.io/pantrywise_1/.

This is a browser-only React app, so a static host is sufficient. PantryWise stores pantry, shopping and plans locally in each browser. Use the **Download backup** and **Restore backup** controls to move data. Backups contain your food inventory, so keep them private. Restoring will replace the current browser's data.

## Costs
- GitHub Pages on your public repository: $0 within GitHub's service limits. Custom domains are optional; purchasing a domain costs extra.
- Local-first pantry, recipes, shopping, meal plans, rule-based chef: $0; no API keys needed.
- Cloud database or account synchronization: not implemented. Supabase Free can be considered later, with quotas and possible inactivity pauses. No payment required for this offline version.
- Real generative AI: not implemented. Third-party AI APIs may incur usage charges and require a private server-side integration. Never expose secret keys in frontend code.

## Required before claiming a production release
Server-side accounts and authorization; trusted ingredient amounts and allergy/food safety data; database backup strategy; accessibility, integration, browser E2E and security tests; deployment monitoring. Existing recipes and recommendations are demonstrative and do not verify allergens.
