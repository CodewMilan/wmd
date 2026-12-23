---
id: FEAT-101
title: Add nightkit merge
priority: 101
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-101.test.ts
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
`nightkit merge <target> <source>` folds one ended shift into another.

## Behaviour
- The target keeps its id, takes the earlier start and the later end of the two, and gets all notes sorted by time. The source file is deleted.
- Prints `merged <source> into <target> (<n note(s)>)` with the merged note count.
- Checks in this order: fewer than two ids, exit 2 `usage: nightkit merge <target> <source>`; same id twice, exit 2 `cannot merge a shift into itself`; unknown id, exit 1 `unknown shift: <id>`; either shift open, exit 1 `cannot merge an open shift`.

## Done when
`target/acceptance/FEAT-101.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
