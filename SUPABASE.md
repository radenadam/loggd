# Supabase Setup (Personal Free-Tier Sync)

This app is now wired to the Supabase project at `https://ridgdirgetcyklmkxztb.supabase.co` and keeps `localStorage` as a local fallback.

Already done:

- `public.app_state` exists and has row-level security enabled.
- A per-user policy limits reads and writes to `auth.uid() = user_id`.
- `index.html` is configured with the project's publishable key.

Still required in the Supabase dashboard:

1. Go to `Authentication -> URL Configuration`.
2. Set the Site URL to the final deployed app URL.
3. Add any extra redirect URLs you want to use while testing, for example:
   - `http://127.0.0.1:5500/`
   - `http://localhost:5500/`
   - your GitHub Pages URL
4. Make sure `Authentication -> Providers -> Email` is enabled.

Important:

- Email sign-in will not work from a raw `file://` open. Serve the app over `http(s)` or use the deployed URL.
- Offline mode still works locally from the browser.
- The first successful signed-in save will create that user's `app_state` row automatically.
