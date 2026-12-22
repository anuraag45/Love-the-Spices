// Only for the disposable local database.
export function orderFixture() {
  return {items:[{product:{id:'combo-1',title:'fixture',price:1},quantity:1,selectedWeight:'3 x 250g Jars'}],
    shippingName:'Test Fixture',shippingEmail:'fixture@example.test',shippingPhone:'0000000000',shippingAddress:'Test Address',shippingCity:'Test City',shippingPincode:'000000',paymentMethod:'COD'};
}
