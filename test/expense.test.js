import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { formatCurrency, toCents } from "../src/money.js";
import { total, totalsByCategory, largest } from "../src/analysis.js";

test("Convert dollar amounts to whole cents and format them", () => {
  assert.equal(toCents("12.50"), 1250);
  assert.equal(toCents(" 0.01 "), 1);
  assert.equal(toCents(2.5), 250);
  assert.equal(formatCurrency(1250), "$12.50");
  assert.equal(formatCurrency(0), "$0.00");
});

test("Reject missing, invalid, nonpositive, and unsupported amounts", () => {
  for (const amount of ["", " ", "abc", "0", "-5", Infinity, null, true]) {
    assert.throws(() => toCents(amount), /amount greater than zero/);
  }
  assert.throws(() => toCents("0.001"), /at least \$0.01/);
  assert.throws(() => toCents(Number.MAX_VALUE), /supported range/);
});

test("Calculate totals, category totals, and the largest expense", () => {
  const expenses = [
    { description: "Lunch", cents: 1250, category: "Food" },
    { description: "Train", cents: 300, category: "Transport" },
    { description: "Snack", cents: 250, category: "Food" }
  ];
  const before = JSON.stringify(expenses);
  assert.equal(total(expenses), 1800);
  assert.deepEqual(totalsByCategory(expenses), { Food: 1500, Transport: 300 });
  assert.equal(largest(expenses), expenses[0]);
  assert.equal(JSON.stringify(expenses), before);
  assert.equal(total([]), 0);
  assert.deepEqual(totalsByCategory([]), {});
  assert.equal(largest([]), null);
});

test("Keep the calculation and money modules independent of the page", () => {
  for (const name of ["money", "analysis"]) {
    const source = readFileSync(new URL(`../src/${name}.js`, import.meta.url), "utf8");
    assert.doesNotMatch(source, /document|querySelector/);
  }
});
