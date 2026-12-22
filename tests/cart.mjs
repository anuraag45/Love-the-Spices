import test from "node:test";
import assert from "node:assert/strict";
import { submitOrder } from "../src/lib/submitOrder.ts";

for (const [label, send] of [
  ["HTTP 400", async () => Response.json({ order: { orderNumber: "invalid" } }, { status: 400 })],
  ["HTTP 500", async () => Response.json({}, { status: 500 })],
  ["network failure", async () => { throw new Error("offline"); }],
  ["200 without order number", async () => Response.json({ order: {} })],
  ["200 with blank order number", async () => Response.json({ order: { orderNumber: " " } })],
]) {
  test(label + " keeps cart and reports error", async () => {
    const cart = ["item"];
    let error = "";
    await submitOrder(send, () => cart.pop(), message => { error = message; });
    assert.deepEqual(cart, ["item"]);
    assert.match(error, /could not confirm/i);
  });
}

test("confirmed order clears cart once", async () => {
  const confirmations = [];
  await submitOrder(
    async () => Response.json({ order: { orderNumber: "test-order" } }),
    number => confirmations.push(number),
    assert.fail,
  );
  assert.deepEqual(confirmations, ["test-order"]);
});
