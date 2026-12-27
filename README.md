# AI TrendBlog

A community-driven blog for trending AI-generated videos. Users submit videos
through a web form (no account needed), posts go live instantly, and the site
earns revenue through Google AdSense.

**Live site:** https://ai-trending-blog.vercel.app

## Tech Stack

- **Next.js 16** (App Router, TypeScript) — hosted on **Vercel**
- **Supabase** (PostgreSQL) — stores blog posts, accessed with RLS policies
- **Google AdSense** — display ads & auto ads (`ca-pub-4696723275448772`)

## Features

- Homepage with hero, latest AI video posts grid, category chips and ad slots
- Individual post pages with automatic YouTube embeds (or external links),
  tags, related posts and ads
- Submit form (`/submit`) — anyone can publish a video in seconds
- Categories page (`/categories`) and per-tag pages (`/tag/[tag]`)
- About + Privacy Policy pages (required for AdSense approval)
- `ads.txt` for AdSense verification
- Fully responsive, clean professional/tech design

## Environment Variables

Copy `.env.example` to `.env.local` and fill in:

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase Project URL (Settings → API) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon / publishable key |
| `NEXT_PUBLIC_ADSENSE_CLIENT` | AdSense publisher ID (`ca-pub-...`) |
| `NEXT_PUBLIC_ADSENSE_SLOT` | Optional display ad unit slot ID |

## Database Setup

Run this SQL in the Supabase SQL Editor:

```sql
create table public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  video_url text not null,
  tags text[] not null default '{}',
  slug text not null unique,
  author text,
  created_at timestamptz not null default now()
);

alter table public.blog_posts enable row level security;

create policy "Public can read posts" on public.blog_posts for select using (true);
create policy "Public can submit posts" on public.blog_posts for insert with check (true);

create index blog_posts_tags_idx on public.blog_posts using gin (tags);
create index blog_posts_created_at_idx on public.blog_posts (created_at desc);
```

## Local Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Deployment

Pushed to GitHub and connected to Vercel — every push to `main` deploys
automatically. Environment variables are set in the Vercel project settings.

## AdSense

1. Add your site in the AdSense dashboard and verify ownership (the meta tag
   `google-adsense-account` and AdSense script are already in `layout.tsx`).
2. Once approved, create a Display ad unit and set `NEXT_PUBLIC_ADSENSE_SLOT`
   in Vercel (and locally) to serve manual ad units.
3. `public/ads.txt` is already configured for publisher `pub-4696723275448772`.
