import assert from "node:assert/strict";
import { test } from "node:test";
import { startShop } from "../src/shop-api.ts";
import { fetchOrders, toCsv } from "../src/sync.ts";

test("writes one CSV line for each order", () => {
  assert.equal(toCsv([{ id: 1, customer: "Customer 1", cents: 1005 }]), "id,customer,amount\n1,Customer 1,10.05\n");
});

test("downloads all 248 orders when a page in the middle is short", async () => {
  const shop = await startShop();
  try {
    const orders = await fetchOrders(shop.url);
    assert.equal(orders.length, 248);
    assert.equal(new Set(orders.map((o) => o.id)).size, 248, "an order is repeated");
    assert.equal(orders.at(-1)?.id, 250);
  } finally {
    shop.close();
  }
});
