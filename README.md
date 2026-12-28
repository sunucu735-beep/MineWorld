# MineWorld

Minecraft community discovery platform built with Next.js App Router and TypeScript.

## Development

```bash
npm install
npm run dev
```

## Current scope

- Responsive Turkish landing page
- Product positioning for free access and optional cosmetic VIP perks
- Placeholder for community server discovery

## Planned architecture

- Supabase Auth and PostgreSQL for accounts, profiles, and server listings
- Separately hosted Java/Bedrock game servers (game servers do not run on Vercel)
- Compatible browser-play gateway/client, validated separately for Java and Bedrock
- Official-account-based launcher; no cracked/offline authentication bypass

Keep secrets out of client-side environment variables. Configure production secrets in the hosting provider.
