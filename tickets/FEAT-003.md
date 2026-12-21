---
id: FEAT-003
title: Reject an empty name with exit code 2
priority: 3
maxFilesTouched: 3
scope:
  - target/src/cli.ts
  - target/test/cli.empty.test.ts
acceptanceTests:
  - test/cli.empty.test.ts
doNotTouch:
  - src/**
  - target/src/greet.ts
---

## Goal
If the name argument is empty, nightkit exits 2 and writes `name required` to stderr.

## Behaviour
- `nightkit ""` exits 2
- stderr is exactly `name required`
- a normal name still greets

## Acceptance tests
- empty name exits 2
- stderr is `name required`
