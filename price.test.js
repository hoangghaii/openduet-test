import assert from "node:assert/strict";
import { test } from "node:test";

import { formatPrice, formatPriceWithCurrency } from "./price.js";

test("formats cents", () => {
  assert.equal(formatPrice(1250), "12.50");
});

test("formats cents with currency", () => {
  assert.equal(formatPriceWithCurrency(1250, "USD"), "12.50 USD");
});

test("formats edge amounts with currency", () => {
  assert.equal(formatPriceWithCurrency(0, "USD"), "0.00 USD");
  assert.equal(formatPriceWithCurrency(5, "EUR"), "0.05 EUR");
  assert.equal(formatPriceWithCurrency(100, "VND"), "1.00 VND");
});

test("upper-cases the currency code", () => {
  assert.equal(formatPriceWithCurrency(1250, "usd"), "12.50 USD");
  assert.equal(formatPriceWithCurrency(1250, "Eur"), "12.50 EUR");
  assert.equal(formatPriceWithCurrency(1250, "vNd"), "12.50 VND");
});

test("fails on purpose", () => { throw new Error("trial"); });
