# MineWorld

MineWorld is a Minecraft community discovery platform built with Next.js App Router, TypeScript, and Supabase.

## Local development

1. Install Node.js 20 or newer.
2. Copy `.env.example` to `.env.local` and fill in the MineWorld Supabase project URL and publishable key.
3. Run `npm install` and `npm run dev`.

## Implemented

- Responsive Turkish landing page.
- Supabase email/password sign-up and sign-in with cookie-based SSR sessions.
- Email confirmation callback and password reset flow.
- Player profile editing with row-level security.
- Public directory for approved community servers.
- Authenticated server submissions, held in a pending moderation state.
- Admin moderation queue protected by the Supabase `app_metadata.role = admin` claim.

## Database

The MineWorld Supabase project contains `profiles` and `community_servers`. Both tables have RLS enabled. User submissions cannot set their own approval status; approval must be performed through a trusted moderation process.

## Planned next

- Admin moderation interface and audit history.
- Official server status integration and separate game-server hosting.
- Validated Java and Bedrock connectivity, then browser-play and launcher prototypes.
- Optional VIP cosmetics that do not gate core gameplay.

Game servers do not run on Vercel. Do not put Supabase service-role or secret keys in browser-visible environment variables or source control.

## Admin access

To grant moderation access, use the Supabase Dashboard to set `app_metadata` for the intended Auth user to `{ "role": "admin" }`. Do not set this in user-editable `user_metadata`. The admin page is `/admin/servers`.

## Deployment

Vercel should be connected to the GitHub repository `sunucu735-beep/MineWorld`. Add the two public Supabase variables from `.env.example` to Production, Preview, and Development. Configure the Supabase Auth redirect allow-list for the deployed domain's `/auth/callback` route and the local development callback.
