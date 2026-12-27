# Love the Spices storefront demo

This Next.js demo has a catalog, cart, accounts and wishlists. Checkout is disabled by default. Only the server setting `CHECKOUT_MODE=demo` enables the simulated flow in both the drawer and API. It returns a temporary reference without taking payment, saving an order or arranging delivery. Production SMS is unavailable. Use fictional account data.

## Local setup

Use Node 24 and a fresh disposable PostgreSQL database. Run `npm ci`, copy `.env.example` to `.env` and supply the local `DATABASE_URL` and a fresh random `JWT_SECRET`. Keep the file private. Run `npx prisma db push` only on the empty test database, then `npm run dev`. The first catalog request seeds products. Register a fictional account if needed.

## Checks

Run `npm run build`, `npm run lint`, `npx tsc --noEmit`, `node --test tests/cart.mjs tests/content.mjs tests/registration.mjs`, `npm audit` and `npm audit --omit=dev`. Review the audit output before any release.

Use the production build with the disposable database for both API test runs. Start each server from the repository root. Run the corresponding test in another terminal, then stop that server.

1. Start the server with `npm start -- -H 127.0.0.1 -p 51679`. With `CHECKOUT_MODE` missing, `off` or unrecognised, run `node --test tests/disabled.mjs` in another terminal. POST returns HTTP 503.
2. Restart with `CHECKOUT_MODE=demo npm start -- -H 127.0.0.1 -p 51679` (PowerShell `cmd.exe /c "set CHECKOUT_MODE=demo&& npm start -- -H 127.0.0.1 -p 51679"`). Run `node --env-file=.env --test tests/checkout.mjs` against the same disposable database with zero orders. The test checks pricing, all three payment choices and the order count.

## Existing databases

The app omits legacy rating and popularity fields even before cleanup. It uses catalog titles for seeded product IDs, including in order responses. The old stored copy and order snapshots are unchanged. After backup, review and separate approval, a database owner can apply `prisma/cleanup-legacy-product.sql` to retire the three obsolete columns. This drops data. Retire older application versions first. Do not run schema push against an existing store.

## Limitations

- Only `demo` enables checkout. Shipping fields contain read-only fictional samples. The server ignores submitted contact details and returns a temporary `DEMO-` reference. Nothing is paid, saved to order history or delivered. There is no live mode or inventory management.
- The server uses one database price per product regardless of pack size. It applies eligible discounts, then adds ₹49 shipping below ₹499. Cart amounts are estimates.
- No review records are available. The catalog displays an empty state.
- Production rejects SMS login. There is no SMS transport. Outside production the optional demo OTP flow requires an existing registered phone and both `DEMO_OTP=true` and `NEXT_PUBLIC_DEMO_OTP=true`. Never use real accounts for that flow.
