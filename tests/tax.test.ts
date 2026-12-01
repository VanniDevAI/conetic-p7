import test from "node:test";
import assert from "node:assert/strict";
import { addTax } from "../src/tax.ts";

test("addTax with a zero rate returns the same cents", () => {
  assert.equal(addTax(1000, 0), 1000);
});

test("addTax rounds a half cent up", () => {
  assert.equal(addTax(1000, 8.25), 1083);
});

test("addTax rounds a fractional cent", () => {
  assert.equal(addTax(999, 10), 1099);
});
