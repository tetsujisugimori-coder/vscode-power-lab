"use strict";

function totalQuantities(rows, step = () => {}) {
  if (!Array.isArray(rows) || rows.some((row) => !Number.isSafeInteger(row?.quantity) || row.quantity < 0)) {
    throw new TypeError("quantity must be a non-negative safe integer");
  }
  let total = 0;
  for (const row of rows) {
    total += row.quantity;
    step({ quantity: row.quantity, total });
  }
  return total;
}

module.exports = { totalQuantities };
