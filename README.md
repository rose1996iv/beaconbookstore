# Beacon Bookstore

A Next.js App Router ecommerce storefront for a Christian bookstore in Myanmar, with:

- Mobile-first storefront pages
- Print + PDF product support
- Stripe Checkout scaffold
- NextAuth sign-in with Google + demo credentials
- Admin CMS for books, posts, and site content
- Versioned content APIs for future mobile apps

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Create `.env.local` from `.env.example` and fill in:

```bash
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_long_random_secret
STRIPE_SECRET_KEY=sk_test_...
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
DEMO_USER_EMAIL=demo@beaconbookstore.com
DEMO_USER_PASSWORD=beacon123
ADMIN_EMAILS=demo@beaconbookstore.com
```

3. Start the app:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Admin CMS

- Sign in at `/account`
- Open `/admin`
- Manage:
  - `/admin/books`
  - `/admin/posts`
  - `/admin/site`

Content is stored in the local `content/` folder as JSON when edited through the admin APIs.

## API Surface

Public versioned APIs:

- `/api/v1/books`
- `/api/v1/books/[slug]`
- `/api/v1/categories`
- `/api/v1/posts`
- `/api/v1/posts/[slug]`
- `/api/v1/site`

Admin APIs:

- `/api/admin/books`
- `/api/admin/books/[id]`
- `/api/admin/posts`
- `/api/admin/posts/[id]`
- `/api/admin/site`

## Architecture Notes

- `lib/cms/repository.ts` is the content access layer.
- `content/` is the current file-backed persistence layer.
- Public pages consume CMS-backed data.
- Mobile clients can consume `/api/v1/*`.
- Later, the repository can be swapped to Prisma + PostgreSQL without rewriting the public pages or admin UI contracts.
