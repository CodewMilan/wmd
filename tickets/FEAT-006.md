---
id: FEAT-006
title: Add nightkit start
priority: 6
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-006.test.ts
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
`nightkit start` opens a new shift. This is the first command, so add command routing to `cli.ts`: when the first argument is a known command, run it; otherwise keep the greeting behaviour.

## Behaviour
- Creates `{ id, startedAt: now, endedAt: null, notes: [] }` with `id = shiftIdFor(now)`, saves it, and prints `started <id>`.
- If a shift is already open, exit 1 with stderr `shift already open: <open id>` and create nothing.
- `nightkit` with no arguments still prints `hello night`.
- Use `store.ts` and `format.ts` if they exist; create what is missing.

## Done when
`target/acceptance/FEAT-006.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
