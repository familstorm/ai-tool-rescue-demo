// A stand-in for the shop's API, with invented orders. It behaves like many real ones:
// it takes 100 rows at a time and then hides the cancelled orders, so a page can be short.
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";

export type Order = { id: number; customer: string; cents: number };
export type Page = { orders: Order[]; next: number | null };

const PAGE = 100;
const rows = Array.from({ length: 250 }, (_, i) => ({
  id: i + 1,
  customer: `Customer ${(i % 17) + 1}`,
  cents: 1000 + ((i * 37) % 900),
  cancelled: i + 1 === 142 || i + 1 === 177,
}));

export async function startShop() {
  const server = createServer((req, res) => {
    const after = Number(new URL(req.url ?? "/", "http://shop").searchParams.get("after") ?? 0);
    const page = rows.slice(after, after + PAGE);
    const body: Page = {
      orders: page.filter((r) => !r.cancelled).map(({ id, customer, cents }) => ({ id, customer, cents })),
      next: after + PAGE < rows.length ? after + PAGE : null,
    };
    res.setHeader("content-type", "application/json").end(JSON.stringify(body));
  });
  await new Promise<void>((done) => server.listen(0, "127.0.0.1", done));
  return {
    url: `http://127.0.0.1:${(server.address() as AddressInfo).port}/orders`,
    close: () => server.close(),
  };
}
