import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { formatCurrency, toCents } from "../src/money.js";
import { total, totalsByCategory, largest } from "../src/analysis.js";

test("Convert dollars to whole cents and format money", () => {
  assert.equal(toCents("12.34"), 1234);
  assert.equal(toCents(" 0.01 "), 1);
  assert.equal(toCents(2.5), 250);
  assert.equal(formatCurrency(1234), "$12.34");
  assert.equal(formatCurrency(0), "$0.00");
});

test("Reject missing, nonnumeric, nonpositive, and unsafe amounts", () => {
  for (const value of ["", " ", "abc", "0", "-5", Infinity, null, true]) {
    assert.throws(() => toCents(value), /amount greater than zero/);
  }
  assert.throws(() => toCents("0.001"), /from \$0.01/);
  assert.throws(() => toCents(Number.MAX_VALUE), /safe number range/);
});

test("Summarize totals, categories, and largest expense", () => {
  const items = [
    { description: "Lunch", cents: 1250, category: "Food" },
    { description: "Train", cents: 300, category: "Travel" },
    { description: "Snack", cents: 250, category: "Food" }
  ];
  const before = JSON.stringify(items);
  assert.equal(total(items), 1800);
  assert.deepEqual(totalsByCategory(items), { Food: 1500, Travel: 300 });
  assert.equal(largest(items), items[0]);
  assert.equal(JSON.stringify(items), before);
  assert.equal(total([]), 0);
  assert.deepEqual(totalsByCategory([]), {});
  assert.equal(largest([]), null);
});

test("Calculation modules have no page code", () => {
  for (const name of ["money", "analysis"]) {
    const source = readFileSync(new URL(`../src/${name}.js`, import.meta.url), "utf8");
    assert.doesNotMatch(source, /document|querySelector/);
  }
});
