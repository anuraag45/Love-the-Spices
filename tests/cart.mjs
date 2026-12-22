import test from "node:test";
import assert from "node:assert/strict";
import { submitOrder } from "../src/lib/submitOrder.ts";

for (const [label, send] of [
  ["HTTP 400", async () => Response.json({ order: { orderNumber: "invalid" } }, { status: 400 })],
  ["mismatched total", async () => Response.json({ order: { orderNumber: "DEMO-1", status: "DEMO", totalAmount: 99 } })],
  ["non-demo confirmation", async () => Response.json({ order: { orderNumber: "RAM-123" } })],
  ["HTTP 500", async () => Response.json({}, { status: 500 })],
  ["network failure", async () => { throw new Error("offline"); }],
  ["200 without order number", async () => Response.json({ order: {} })],
  ["200 with blank order number", async () => Response.json({ order: { orderNumber: " " } })],
]) {
  test(label + " keeps cart and reports error", async () => {
    const cart = ["item"];
    let error = "";
    await submitOrder(send, () => cart.pop(), message => { error = message; }, 234);
    assert.deepEqual(cart, ["item"]);
    assert.match(error, /could not confirm/i);
  });
}

test("confirmed order clears cart once", async () => {
  const confirmations = [];
  await submitOrder(
    async () => Response.json({ order: { orderNumber: "DEMO-test-order", status: "DEMO", totalAmount: 234 } }),
    number => confirmations.push(number),
    assert.fail,
    234,
  );
  assert.deepEqual(confirmations, ["DEMO-test-order"]);
});

test("only exact demo mode enables checkout", async () => {
  const { checkoutMode } = await import("../src/lib/ordering.ts");
  for (const value of [undefined, "", "off", "live", "true", "DEMO"]) {
    assert.equal(checkoutMode(value), "off");
  }
  assert.equal(checkoutMode("demo"), "demo");
});

test("shipping and rounded discount are included in cart totals", async () => {
  const { priceCart } = await import("../src/lib/pricing.ts");
  assert.equal(priceCart(185).totalAmount, 234);
  assert.equal(priceCart(185, "JOY10").totalAmount, 215);
  assert.equal(priceCart(499).totalAmount, 499);
  assert.equal(priceCart(499, " joy10 ").totalAmount, 498);
});
