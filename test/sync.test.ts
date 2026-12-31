import assert from "node:assert/strict";
import { test } from "node:test";
import { toCsv } from "../src/sync.ts";

test("writes one CSV line for each order", () => {
  assert.equal(toCsv([{ id: 1, customer: "Customer 1", cents: 1005 }]), "id,customer,amount\n1,Customer 1,10.05\n");
});
