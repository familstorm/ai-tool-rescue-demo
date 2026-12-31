# AI tool rescue demo

[![ci](https://github.com/familstorm/ai-tool-rescue-demo/actions/workflows/ci.yml/badge.svg)](https://github.com/familstorm/ai-tool-rescue-demo/actions/workflows/ci.yml)

A small export tool said "Done" and lost 50 orders. This repository shows how I find and fix a problem like that: one agreed failing case, a test that shows it, and the smallest change that makes it pass.

I wrote the broken tool for this demo, and all the data is invented. The mistake is a common one.

## Read it in order

| Step | Where |
|---|---|
| 1. The tool with the problem | Commit [`0ce3d6f`](https://github.com/familstorm/ai-tool-rescue-demo/commit/0ce3d6f) |
| 2. A test that shows it, with CI red | Commit [`c6d4a35`](https://github.com/familstorm/ai-tool-rescue-demo/commit/c6d4a35) |
| 3. The fix, with CI green | Commit [`a6113a2`](https://github.com/familstorm/ai-tool-rescue-demo/commit/a6113a2) |
| The report a client gets | [docs/diagnosis.md](docs/diagnosis.md) |

## Run it

You need Node.js 22.14 or later. The shop API runs inside the program, so there is no account to set up.

```sh
git clone https://github.com/familstorm/ai-tool-rescue-demo.git
cd ai-tool-rescue-demo
npm ci
npm test
npm run sync
```

```text
Done. Saved 248 orders to out/orders.csv
```

To see the problem, go back to the commit with the failing test:

```sh
git switch --detach c6d4a35
npm test
npm run sync
```

```text
Done. Saved 198 orders to out/orders.csv
```

`git switch main` brings you back.

## Contact

Hoa Pham, [familstorm.com](https://familstorm.com)

[MIT license](LICENSE)
