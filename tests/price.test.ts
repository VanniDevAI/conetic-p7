import test from "node:test";
import assert from "node:assert/strict";
import { formatPrice, price } from "../src/price.ts";
import { receipt } from "../src/cart.ts";

test("price formats cents", () => {
  assert.equal(price(1234), "12.34");
});

test("formatPrice shows dollars with a leading $", () => {
  assert.equal(formatPrice(1083), "$10.83");
});

test("formatPrice pads cents to two decimals", () => {
  assert.equal(formatPrice(5), "$0.05");
});

test("receipt lists lines and a total", () => {
  assert.equal(receipt([{ sku: "tea", cents: 250, qty: 2 }]), "tea x2 5.00\nTOTAL 5.00");
});
