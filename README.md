# Auth Dashboard (Next.js)

This project is a small full-stack dashboard app built for practice with authentication, protected routes, and server-side table operations.

I built it with:

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- TanStack Table

## What this app does

- Login page at `/login`
- Verifies credentials through `POST /api/login`
- Stores auth token in an HTTP-only cookie
- Protects `/dashboard` and `/profile` with middleware
- Logout endpoint clears the cookie
- Dashboard table loads users from `GET /api/users`
- Users API supports:
  - pagination
  - sorting
  - search (name/email)

## Demo login

Use these credentials:

- Email: `admin@example.com`
- Password: `password123`

## Routes

- `/login` -> public login page
- `/dashboard` -> protected page with users table
- `/profile` -> protected static page

## API

### `POST /api/login`

Validates credentials and sets the auth cookie.

Example body:

```json
{
  "email": "admin@example.com",
  "password": "password123"
}
```

### `POST /api/logout`

Clears auth cookie.

### `GET /api/users`

Protected endpoint. Returns `401` if token is missing/invalid.

Query params:

- `page`
- `limit`
- `sortBy` (`id | name | email`)
- `order` (`asc | desc`)
- `search`

Example:

```text
/api/users?page=1&limit=10&sortBy=name&order=asc&search=ava
```

## Quick setup

1. Install dependencies

```bash
npm install
```

2. Start dev server

```bash
npm run dev
```

3. Open `http://localhost:3000`

## Scripts

- `npm run dev` - run locally
- `npm run lint` - lint check
- `npm run build` - production build
- `npm run start` - run built app

## Project structure

```text
app/
  api/
    login/route.ts
    logout/route.ts
    users/route.ts
  dashboard/page.tsx
  login/page.tsx
  profile/page.tsx
components/
  UserTable.tsx
lib/
  auth.ts
  users.ts
types/
  auth.ts
  user.ts
middleware.ts
```

## Note on rendering

The dashboard page itself is client-rendered, but table operations are server-side.

That means pagination/sorting/filter values are sent to `/api/users`, and the server returns only the needed rows.
