"use strict";

const { totalQuantities } = require("./format");
const mode = process.argv[2] ?? "healthy";
const rows = mode === "exception" ? [{ quantity: "two" }] : [{ quantity: 2 }, { quantity: 3 }];
const showStep = ({ quantity, total }) => console.log(JSON.stringify({ quantity, total }));
// Intentional defect: the faulty route omits the first row.
const selected = mode === "faulty" ? rows.slice(1) : rows;
const actual = totalQuantities(selected, showStep);
console.log("actual=" + actual + " expected=5");
if (actual !== 5) process.exitCode = 1;
