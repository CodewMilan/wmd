---
id: FEAT-001
title: Add a --json flag to nightkit greet
priority: 1
maxFilesTouched: 4
scope:
  - target/src/cli.ts
  - target/src/greet.ts
  - target/test/greet.test.ts
  - target/test/cli.json.test.ts
acceptanceTests:
  - test/cli.json.test.ts
doNotTouch:
  - src/**
---

## Goal
`nightkit --json` should print the greet result as JSON.

## Behaviour
- With `--json`, stdout is `{"greeting":"hello night"}` and nothing else.
- Without `--json`, output stays `hello night`.

## Acceptance tests
- prints parseable JSON with key `greeting`
- default output is unchanged
