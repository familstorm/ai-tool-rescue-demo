import type { Order, Page } from "./shop-api.ts";

const PAGE_SIZE = 100;

/** Downloads every order from the shop. */
export async function fetchOrders(url: string): Promise<Order[]> {
  const all: Order[] = [];
  let after = 0;
  while (true) {
    const res = await fetch(`${url}?after=${after}`);
    const page = (await res.json()) as Page;
    all.push(...page.orders);
    if (page.orders.length < PAGE_SIZE) break; // last page
    after += PAGE_SIZE;
  }
  return all;
}

export function toCsv(orders: Order[]): string {
  const lines = orders.map((o) => `${o.id},${o.customer},${(o.cents / 100).toFixed(2)}`);
  return ["id,customer,amount", ...lines].join("\n") + "\n";
}
