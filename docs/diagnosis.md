# Diagnosis: the export stops after 198 orders

## Report

> The sync says "Done", but the file has 198 orders. The shop has 248.

## Agreed failing case

Run `npm run sync`. The result must be 248 orders, each one once, ending with order 250.

## Cause

`fetchOrders` guessed which page was the last one: it stopped at the first page with fewer than 100 orders.

The shop API takes 100 rows and then hides the cancelled ones. The second page had two cancelled orders, so it came back with 98. The tool took it for the last page and never asked for the third.

Nothing failed, so there was no error to see.

## Fix

The API already says where the next page starts, in the `next` field, and sends `null` after the last page. The tool now follows that field. The change is in `src/sync.ts` only: 4 lines added, 7 removed.

## Check

| Step | Result |
|---|---|
| New test on the old code | Fails: `198 !== 248` |
| New test on the fixed code | Passes |
| `npm run sync` | `Saved 248 orders` |

## Also found, not changed

These are outside the agreed problem. Each needs its own decision.

- `fetchOrders` does not look at the HTTP status. An error page from the shop gives an unclear message about JSON.
- A customer name with a comma would break the CSV columns.
- The file is written in place, so a crash during the write leaves half a file.
