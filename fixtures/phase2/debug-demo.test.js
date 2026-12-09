"use strict";

const { spawnSync } = require("node:child_process");
const { resolve } = require("node:path");
const assert = require("node:assert/strict");
const { test } = require("node:test");
const { totalQuantities } = require("./format");

const demo = resolve(__dirname, "debug-demo.js");
const run = (mode) => spawnSync(process.execPath, [demo, mode], { encoding: "utf8" });

test("empty input and valid quantity totals", () => {
  assert.equal(totalQuantities([]), 0);
  assert.equal(totalQuantities([{ quantity: 0 }, { quantity: 5 }]), 5);
});
test("healthy route returns both quantities", () => {
  const result = run("healthy");
  assert.equal(result.status, 0);
  assert.match(result.stdout, /actual=5 expected=5/);
});
test("faulty route exposes the skipped row", () => {
  const result = run("faulty");
  assert.equal(result.status, 1);
  assert.match(result.stdout, /actual=3 expected=5/);
});
test("invalid data produces a TypeError", () => {
  const result = run("exception");
  assert.equal(result.status, 1);
  assert.match(result.stderr, /TypeError: quantity must be a non-negative safe integer/);
});
