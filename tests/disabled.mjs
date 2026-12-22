import { orderFixture } from "./orderFixture.mjs";
import test from "node:test";
import assert from "node:assert/strict";

const origin = "http://127.0.0.1:51679";

test("order creation is disabled by default before request validation", async () => {
  const response = await fetch(origin + "/api/orders", {
    method: "POST", headers: { origin, "Content-Type": "application/json" }, body: "{}",
  });
  assert.equal(response.status, 503);
  assert.match((await response.json()).error, /unavailable/i);
});

test("catalog omits legacy aggregates and promotion fields", async () => {
  const response = await fetch(origin + "/api/products");
  assert.equal(response.status, 200);
  const { products } = await response.json();
  assert.ok(products.length > 0);
  for (const product of products) {
    for (const key of ["rating", "reviewCount", "isBestseller"]) {
      assert.equal(Object.hasOwn(product, key), false, key);
    }
  }
});

test("even a complete order is rejected while disabled", async () => {
  const response = await fetch(origin + "/api/orders", {
    method: "POST", headers: { origin, "Content-Type": "application/json" },
    body: JSON.stringify(orderFixture()),
  });
  assert.equal(response.status, 503);
  assert.equal((await response.json()).order, undefined);
});
