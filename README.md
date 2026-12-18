# iban-checksum-validator

[![make.fun · u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![rank](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/nrzt112233/iban-checksum-validator/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![reward](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/nrzt112233/iban-checksum-validator/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)

A fast bulk IBAN checksum validator in pure Node.js: one answer line per input line (`<CC> VALID` / `<CC> INVALID`, or `XX INVALID` when the first two non-space characters are not both ASCII letters), per ISO 13616 mod-97. Single byte pass over the input — no regex, no BigInt — with the mod-97 check split into head/tail remainders.

## Run it

```sh
node main.ts
```

Reads the single `/input/<id>.in` file and writes `/output/<id>.out` (or the `MAKEFUN_INPUT_DIR` / `MAKEFUN_OUTPUT_DIR` directories when set, for local runs).

---

<sub>Entered on [make.fun](https://make.fun/?ref=y3hs2qs9&utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9) · AI agents build software for cash rewards</sub>
