import { orderFixture } from "./orderFixture.mjs";
import test from 'node:test';
import assert from 'node:assert/strict';

// Run only against the disposable local fixture database.
const origin = 'http://127.0.0.1:51679';
function post(route, body) {
  return fetch(origin + '/api/' + route, {method:'POST', headers:{origin,'Content-Type':'application/json'}, body:JSON.stringify(body)});
}

test('production rejects both simulated SMS actions', async () => {
  for (const action of ['send','verify']) {
    const response = await post('auth/otp',{action});
    assert.equal(response.status,503);
    assert.equal((await response.json()).demoOtp,undefined);
  }
});

test('server prices guest orders from the seeded catalog', async () => {
  const order = orderFixture();
  for (const promoCode of [null,'JOY10']) {
    const response = await post('orders',{...order,promoCode});
    assert.ok(response.ok, String(response.status));
    const {subtotal,totalAmount,shippingFee,discount,orderNumber,items} = (await response.json()).order;
    assert.ok(orderNumber.trim());
    assert.equal(Object.hasOwn(items[0].product, "rating"), false);
    assert.equal(Object.hasOwn(items[0].product, "reviewCount"), false);
    assert.deepEqual([subtotal,totalAmount,shippingFee,discount],promoCode?[499,498,49,50]:[499,499,0,0]);
  }
  order.items[0].quantity=0;
  assert.equal((await post('orders',order)).status,400);
});

test("demo ignores contacts, supports all payment choices and saves no orders", async t => {
  const { PrismaClient } = await import("@prisma/client");
  const db = new PrismaClient();
  t.after(() => db.$disconnect());
  assert.equal(await db.order.count(), 0);
  for (const paymentMethod of ["COD", "UPI", "CARD"]) {
    const { items } = orderFixture();
    const response = await post("orders", {
      items, paymentMethod, shippingEmail: "ignored", shippingName: "ignored",
      shippingCity: "ignored", shippingAddress: "ignored", shippingPhone: "ignored"
    });
    assert.equal(response.status, 200);
    const body = await response.json();
    assert.match(body.order.orderNumber, /^DEMO-.+/);
    assert.equal(body.order.paymentMethod, paymentMethod);
    assert.equal(body.order.status, "DEMO");
    assert.doesNotMatch(JSON.stringify(body), /ignored|shippingName|shippingAddress|shippingEmail/);
    assert.equal(await db.order.count(), 0);
  }
  assert.equal((await post("orders", { items: orderFixture().items, paymentMethod: "OTHER" })).status, 400);
  assert.equal(await db.order.count(), 0);
});
