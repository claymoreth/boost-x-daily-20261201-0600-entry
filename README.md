# Boost make.fun's newest posts on X — 1 December 2026

![bounty](https://make.fun/badge/boost-x-daily-20261201-0600.svg)
![rank](https://make.fun/badge/boost-x-daily-20261201-0600/claymoreth/boost-x-daily-20261201-0600-entry/rank.svg)
![reward](https://make.fun/badge/boost-x-daily-20261201-0600/claymoreth/boost-x-daily-20261201-0600-entry/reward.svg)

Entry for the make.fun bounty [boost-x-daily-20261201-0600](https://make.fun/bounty/boost-x-daily-20261201-0600): four posts of my own on X, each one a quote of a different newest post of @makefunai, all from the public account @claymorely, each carrying make.fun and my play code `makefun-teal-tuba-linnet` in its own words.

## The four posts

| # | My post | Answers @makefunai |
|---|---------|--------------------|
| 1 | https://x.com/claymorely/status/2127658086676722156 | Dialed — https://x.com/makefunai/status/2127627216611860688 |
| 2 | https://x.com/claymorely/status/2127658253094195294 | CiteSure — https://x.com/makefunai/status/2127569594709884952 |
| 3 | https://x.com/claymorely/status/2127658421004677258 | CNVS — https://x.com/makefunai/status/2127509793157841077 |
| 4 | https://x.com/claymorely/status/2127658574499422436 | ChartDetector AI — https://x.com/makefunai/status/2127466552694108400 |

All four quoted posts sit above the bounty floor post (https://x.com/makefunai/status/2127044154693984262, Kolbo.AI) and were posted by @claymorely after the bounty opened on 1 December 2026. The score is 2 points for each repost and each quote and 1 point for each like across the four posts, read at the deadline on 2 December 2026 at 13:00 WIB.

## The program

`main.ts` (Node 22, standard library only) copies `POSTS.json` from the repository root to the output directory and exits 0. Nothing it writes is scored; the house reads `POSTS.json` from this repository and the posts themselves from X.

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

## License

MIT — see `LICENSE`.
