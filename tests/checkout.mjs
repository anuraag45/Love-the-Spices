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
  const order = {items:[{product:{id:'combo-1',title:'fixture',price:1},quantity:1,selectedWeight:'3 x 250g Jars'}],
    shippingName:'Test Fixture',shippingEmail:'fixture@example.test',shippingPhone:'0000000000',shippingAddress:'Test Address',shippingCity:'Test City',shippingPincode:'000000',paymentMethod:'COD'};
  for (const promoCode of [null,'JOY10']) {
    const response = await post('orders',{...order,promoCode});
    assert.ok(response.ok, String(response.status));
    const {subtotal,totalAmount,shippingFee,discount} = (await response.json()).order;
    assert.deepEqual([subtotal,totalAmount,shippingFee,discount],promoCode?[499,498,49,50]:[499,499,0,0]);
  }
  order.items[0].quantity=0;
  assert.equal((await post('orders',order)).status,400);
});
