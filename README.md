# Chirp — Twitter Clone MVP

A polished Twitter clone built with [gstack](https://github.com/garrytan/gstack), Garry Tan's Claude Code skill toolkit.

## Built with gstack

This project was created end-to-end using gstack's development workflow:

1. **`/office-hours`** — Brainstormed the product, challenged premises, generated a design doc
2. **`/plan-eng-review`** — Reviewed architecture, identified 6 issues, ran Codex as an outside voice
3. **Implementation** — Built in parallel using the approved plan

The entire design, review, and implementation process was driven by gstack skills.

## Tech Stack

- **Next.js 16** (App Router) + TypeScript
- **Prisma 7** + SQLite (zero-config local database)
- **Auth.js v5** (Credentials provider, JWT sessions)
- **Shadcn UI** + Tailwind CSS
- **Framer Motion** for animations
- **Zod** for shared validation

## Features

- User signup and login with real authentication
- Home timeline with tweets from followed users
- Compose tweets (280 char limit with live counter)
- User profiles with follower/following stats
- Follow/unfollow with optimistic UI
- Three-column Twitter-like layout
- Cursor-based pagination
- Skeleton loading states
- Seed data (8 users, 40 tweets) for instant demo

## Getting Started

```bash
# Install dependencies
npm install

# Generate Prisma client and create database
npx prisma generate
npx prisma db push

# Seed the database
npm run seed

# Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

**Test account:** `test@test.com` / `password123`

## Project Structure

```
src/
├── app/              # Pages (login, signup, home, profile)
├── actions/          # Server Actions (auth, tweet, follow)
├── components/       # UI components (Navbar, Timeline, TweetCard, etc.)
├── lib/              # Prisma client, Auth.js config, Zod validations
└── middleware.ts      # Route protection
```
