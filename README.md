# Love the Spices

A Next.js spice catalog with a cart, accounts and wishlists. Order placement is disabled by default.

## Local setup

Use Node 24 and a fresh disposable PostgreSQL database. Run `npm ci`, copy `.env.example` to `.env` and supply the local `DATABASE_URL` and a fresh random `JWT_SECRET`. Keep the file private. Run `npx prisma db push` only on the empty test database, then `npm run dev`. The first catalog request seeds products. Register a fictional account if needed.

## Checks

Run `npm run build`, `npm run lint`, `npx tsc --noEmit`, `node --test tests/cart.mjs tests/content.mjs`, `npm audit` and `npm audit --omit=dev`. Review the audit output before any release.

Use the production build with the disposable database for both API test runs. Start each server from the repository root. Run the corresponding test in another terminal, then stop that server.

1. With `ORDERING_ENABLED` unset or false, run `npm start -- -H 127.0.0.1 -p 51679` and `node --test tests/disabled.mjs`. Creation should return HTTP 503. Order history remains available.
2. For the isolated pricing test only, run `ORDERING_ENABLED=true npm start -- -H 127.0.0.1 -p 51679` in a POSIX shell. In PowerShell use `cmd.exe /c "set ORDERING_ENABLED=true&& npm start -- -H 127.0.0.1 -p 51679"`. Run `node --test tests/checkout.mjs`. This writes two fictional guest orders with the default catalog. The setting applies only to that server process.

## Existing databases

The app omits legacy rating and popularity fields even before cleanup. It uses catalog titles for seeded product IDs, including in order responses. The old stored copy and order snapshots are unchanged. After backup, review and separate approval, a database owner can apply `prisma/cleanup-legacy-product.sql` to retire the three obsolete columns. This drops data. Retire older application versions first. Do not run schema push against an existing store.

## Limitations

- Leave ordering off until a real address form exists. The UI also requires delivery details, which it cannot currently collect. There is no payment settlement, stock tracking or dispatch integration.
- The server uses one database price per product regardless of pack size. It applies eligible discounts, then adds ₹49 shipping below ₹499. Cart amounts are estimates.
- No review records are available. The catalog displays an empty state.
- Production rejects SMS login. There is no SMS transport. Outside production the optional demo OTP flow requires an existing registered phone and both `DEMO_OTP=true` and `NEXT_PUBLIC_DEMO_OTP=true`. Never use real accounts for that flow.
