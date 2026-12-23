---
id: FEAT-002
title: Add a --shout flag that uppercases the greeting
priority: 2
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-002.test.ts
doNotTouch:
  - src/**
  - target/acceptance/**
  - target/package.json
  - target/package-lock.json
  - target/vitest.config.ts
  - target/vitest.acceptance.config.ts
  - target/CONVENTIONS.md
---

## Goal
`nightkit --shout` prints the greeting in uppercase.

## Behaviour
- `nightkit --shout` prints `HELLO NIGHT`.
- `nightkit --shout milan` prints `HELLO MILAN`.
- `nightkit --shout --json` prints `{"greeting":"HELLO NIGHT"}`.
- Without `--shout`, output is unchanged (`hello night`).

## Done when
`target/acceptance/FEAT-002.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
