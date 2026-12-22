import test from "node:test";
import assert from "node:assert/strict";
import { registrationBody } from "../src/lib/registration.ts";

test("registration request omits an empty or whitespace-only phone", () => {
  for (const phone of [undefined, "", "   "]) {
    const body = JSON.parse(registrationBody("Sample Shopper", "sample@example.invalid", "Sample123", phone));
    assert.equal(Object.hasOwn(body, "phone"), false);
  }
});

test("registration request keeps a supplied phone", () => {
  const body = JSON.parse(registrationBody("Sample Shopper", "sample@example.invalid", "Sample123", " 00000 00000 "));
  assert.equal(body.phone, "00000 00000");
});
