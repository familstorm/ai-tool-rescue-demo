import { mkdir, writeFile } from "node:fs/promises";
import { startShop } from "./shop-api.ts";
import { fetchOrders, toCsv } from "./sync.ts";

const shop = await startShop();
const orders = await fetchOrders(shop.url);
shop.close();
await mkdir("out", { recursive: true });
await writeFile("out/orders.csv", toCsv(orders));
console.log(`Done. Saved ${orders.length} orders to out/orders.csv`);
