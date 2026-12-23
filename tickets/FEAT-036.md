---
id: FEAT-036
title: Add list --open and list --limit
priority: 36
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-036.test.ts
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
`nightkit list` can show only the open shift or only the newest few.

## Behaviour
- `list --open` prints only open shifts in the usual list format, or `no open shift` (exit 0) if none.
- `list --limit N` prints the newest N shifts, still oldest first.
- N missing, zero, negative or not a whole number: exit 2, stderr `limit must be a positive integer`.

## Done when
`target/acceptance/FEAT-036.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
