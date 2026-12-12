# PantryWise: connected Supabase setup

The connected PantryWise Supabase project has already received the `public.user_state` table and user-scoped RLS policies. Its **publishable** (browser-safe) key and project URL are configured in `src/publicSupabaseConfig.js`. Do not add a service-role key, secret key or database password to GitHub.

## One remaining dashboard setting: authentication URLs

Open the Supabase dashboard for your PantryWise project → Authentication → URL Configuration.

Set **Site URL** to:
`https://takhir471.github.io/pantrywise_1/`

In **Redirect URLs**, allow:
`https://takhir471.github.io/pantrywise_1/**`

Save. These settings are necessary for emailed signup confirmation to return to PantryWise rather than a default localhost URL.

Verify that the **Email** authentication provider is enabled. If email confirmations are required, create an account, check the confirmation email, and then sign in.

## What works
- Email/password registration and login (subject to the authentication settings above).
- Row-level-security-protected personal data storage.
- Explicit **Back up to cloud**, **Restore from cloud**, **Delete cloud backup**, and sign-out.
- Local-only usage without signing in.

Cloud saves are **manual**, not background sync. Saving replaces the cloud copy; restoring replaces the current browser copy. Before testing cross-device restore, download a JSON backup for safety.

## Security status
The `public.user_state` table has RLS enabled and policies tied to `auth.uid()`. Public access to the database table is revoked. Project security warnings about public EXECUTE on `rls_auto_enable()` were remediated by revoking function execution from untrusted roles. This does not replace end-to-end two-account security testing.

## Local configuration (optional)
The public project configuration is already bundled for local development and GitHub Pages. You can optionally override it using `.env.local` with `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`; these are for **public/publishable** credentials only.

## Cost
The free-first app uses GitHub Pages and Supabase free allowances. Free-plan quotas or policies can change; monitor usage in Supabase. No paid LLM API is connected.

## Password recovery
The Account screen supports **Send password reset link** and **Update password** after following the email recovery link. The reset link must redirect to a URL allowed under **Authentication → URL Configuration**. The website uses `window.location.origin + window.location.pathname` as the redirect target. Test recovery on the deployed GitHub Pages URL after updating the allow-list.

## Verification checklist before inviting users
- Create a test account and verify its email confirmation returns to PantryWise.
- Save and restore a test pantry in another browser while signed in.
- Confirm another account cannot read, change, or delete the first account's backup.
- Test password reset and sign out.
- Enable leaked-password protection in Authentication settings if available on the selected plan; the security advisor currently reports it disabled.

These verification steps involve user-facing email links and browser interaction and have **not yet been fully exercised** through this connector.
