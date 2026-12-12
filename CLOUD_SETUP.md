# PantryWise Cloud Setup (Supabase Free)

PantryWise works without any cloud service. This optional integration enables email/password accounts and manual cross-device backup.

## 1. Create a Supabase project
- Sign up at https://supabase.com and create a project on the Free plan if available.
- In the Supabase SQL Editor, run the content of `supabase/schema.sql`. It creates `user_state` with owner-only row-level security policies.
- Under Authentication settings, confirm your email/password provider and email confirmation behavior.
- Under Authentication → URL Configuration, add your deployed GitHub Pages URL and redirect URL as appropriate.

## 2. Configure the frontend
Find your Supabase Project URL and **publishable/anon key** in the project API settings.
Never use the service_role key, any secret API key, or your database password in the browser.

For local development create `.env.local`:
```sh
VITE_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR-PUBLIC-ANON-KEY
```
The `VITE_` environment variables are intentionally embedded into the public bundle. Only use the public/publishable client key.

For GitHub Pages open your repository **Settings → Secrets and variables → Actions → Variables** and add:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

The GitHub Pages workflow forwards these values into the Vite build. Run the workflow again to publish updated settings.

## 3. How data works
- Each logged-in account has one row in `public.user_state`.
- RLS restricts access by `auth.uid()` to the user's own row.
- **Back up to cloud** overwrites the user's cloud row.
- **Restore from cloud** overwrites this browser's local state.
- There is **no automatic background syncing** or conflict resolution. Keep a downloaded JSON backup before switching devices.

## 4. Testing and security
- Create two test accounts, save different data and verify neither account can read the other's row.
- Verify expired sessions and offline failures show errors.
- Supabase free-tier capacity, inactivity and email quotas may change.
- Restrict account creation if you are not ready for arbitrary users. Consider abuse prevention, security reviews, data export/deletion workflows and monitoring before a production launch.

## 5. Cost
Frontend hosting on GitHub Pages for a public repository is free within its limits. Supabase offers a quota-limited free option but may change its availability and quotas. No AI provider is currently required or charged. Real hosted LLM calls would need a private server endpoint and may cost money per usage.
