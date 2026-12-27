# Love-the-Spices interview practice

1. Why does changing the server environment affect both UI and API?

   Read `src/app/layout.tsx`, `src/lib/ordering.ts`, `src/app/api/orders/route.ts`.

2. Which values are recalculated on the server?

   Read `src/lib/pricing.ts`, `src/app/api/orders/route.ts`, `tests/checkout.mjs`.

3. What happens to the cart after a disabled submission?

   Read `src/lib/submitOrder.ts`, `tests/cart.mjs`, `tests/disabled.mjs`.

4. Can the SMS route authenticate a customer in production?

   Read `src/app/api/auth/otp/route.ts`, `tests/checkout.mjs`.

5. What can two instances enforce without shared rate-limit storage?

   Read `src/lib/rateLimit.ts`, `src/lib/security.ts`.
