# Love the Spices

Next.js storefront with Prisma and PostgreSQL. Use Node 24, a disposable empty PostgreSQL database and a fresh random JWT_SECRET. Run `npm ci`, copy .env.example to .env, set DATABASE_URL and JWT_SECRET, then run `npx prisma db push` against that empty database and `npm run dev`. Run `npm run lint` and `npm run build` separately.

The order route reads product prices from PostgreSQL, multiplies by validated quantities, applies eligible discounts and adds 49 shipping below a discounted subtotal of 499. Client totals are estimates. There is one price per product. Package choices have no separate pricing or inventory model. Passwords use bcrypt hashing. Session tokens depend on the configured secret.

SMS delivery and verification are absent. Production rejects OTP requests even if a gateway variable exists. DEMO_OTP=true and NEXT_PUBLIC_DEMO_OTP=true enable a fixed test code only outside production. Use only fictional accounts in an isolated development database. No payment settlement or delivery guarantee is implied.

For the regression test, use a fresh disposable database and the default seeded catalog. After building, run `npm start -- -H 127.0.0.1 -p 51679` and then `node --test tests/checkout.mjs` in another terminal. It writes two fictional guest orders. Keep JWT_SECRET and DATABASE_URL set in the server environment.
