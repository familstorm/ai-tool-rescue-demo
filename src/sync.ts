import type { Order, Page } from "./shop-api.ts";

/** Downloads every order from the shop. */
export async function fetchOrders(url: string): Promise<Order[]> {
  const all: Order[] = [];
  let after: number | null = 0;
  while (after !== null) {
    const res: Response = await fetch(`${url}?after=${after}`);
    const page = (await res.json()) as Page;
    all.push(...page.orders);
    after = page.next; // a short page is not always the last one
  }
  return all;
}

export function toCsv(orders: Order[]): string {
  const lines = orders.map((o) => `${o.id},${o.customer},${(o.cents / 100).toFixed(2)}`);
  return ["id,customer,amount", ...lines].join("\n") + "\n";
}
