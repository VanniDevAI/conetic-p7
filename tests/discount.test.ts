import test from "node:test";
import assert from "node:assert/strict";
import { discountCents } from "../src/discount.ts";

test("discountCents takes a percentage of cents", () => {
  assert.equal(discountCents(1000, 10), 100);
});

test("discountCents clamps percent above 100", () => {
  assert.equal(discountCents(1000, 150), 1000);
});

test("discountCents clamps percent below 0", () => {
  assert.equal(discountCents(1000, -5), 0);
});
