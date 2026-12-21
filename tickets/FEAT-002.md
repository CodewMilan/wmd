---
id: FEAT-002
title: Add a --shout flag that uppercases the greeting
priority: 2
maxFilesTouched: 3
scope:
  - target/src/cli.ts
  - target/src/greet.ts
  - target/test/greet.test.ts
acceptanceTests:
  - test/greet.test.ts
doNotTouch:
  - src/**
---

## Goal
`nightkit --shout` prints `HELLO NIGHT`.

## Behaviour
- `--shout` uppercases the greeting.
- Default output is unchanged.

## Acceptance tests
- shout mode uppercases
- default greeting stays lowercase
