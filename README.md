# Go Business — Referral Dashboard

A referral management dashboard built with React, React Router and cookie-based
JWT auth. Users log in, see an overview of their referral metrics, service
summary, and referral link/code, then search, sort and page through their
list of referrals.

## Tech stack

- React 19 + Vite
- react-router-dom (client-side routing)
- js-cookie (jwt_token cookie storage)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:5173 and sign in with:

- Email: `admin@example.com`
- Password: `admin123`

## Build

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  api/
    auth.js         # POST /api/auth/signin
    referrals.js    # GET /api/referrals (search, sort, id)
  components/
    Navbar.jsx
    Footer.jsx
    ProtectedRoute.jsx
  pages/
    Login.jsx
    Dashboard.jsx
    ReferralDetail.jsx
    NotFound.jsx
  utils/
    format.js        # date + currency formatting
  App.jsx             # <BrowserRouter> + <Routes>
  main.jsx            # renders <App /> only, no router here
```

## How auth works

1. `Login.jsx` posts email/password to the sign-in endpoint.
2. On success the JWT at `data.token` is stored in the `jwt_token` cookie.
3. Every referrals request reads that cookie and sends it as
   `Authorization: Bearer <token>`.
4. `ProtectedRoute` checks for the cookie before rendering `/` and
   `/referral/:id`; if it's missing, it redirects to `/login`.
5. "Log out" clears the cookie and returns to `/login`.

## Referrals data flow

- The dashboard fetches `/api/referrals` with `search` and `sort` query
  params whenever the user types in the search box or changes the sort
  order (debounced by 300ms).
- The API always returns the *full* matching list — pagination (10 rows per
  page) is done entirely client-side by slicing that array.
- The referral detail page fetches `/api/referrals?id=<id>` and accepts
  either a bare row object or a `referrals` array containing the row.

## Routes

| Route                  | Access    | Notes                              |
|--------------------------|-----------|-------------------------------------|
| `/login`                | Public    | Redirects to `/` if already signed in |
| `/`                      | Protected | Referral Dashboard                  |
| `/dashboard/referrals`  | Protected | Alias for the dashboard             |
| `/referral/:id`         | Protected | Referral detail view                |
| `*`                      | Public    | 404 Not Found                       |
