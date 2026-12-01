import test from "node:test";
import assert from "node:assert/strict";
import { shippingCents } from "../src/shipping.ts";

test("shipping is 499 just below the threshold", () => {
  assert.equal(shippingCents(4999), 499);
});

test("shipping is free at the threshold", () => {
  assert.equal(shippingCents(5000), 0);
});

test("shipping is 499 for an empty total", () => {
  assert.equal(shippingCents(0), 499);
});
