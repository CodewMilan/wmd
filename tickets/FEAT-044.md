---
id: FEAT-044
title: Add nightkit archive
priority: 44
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-044.test.ts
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
`nightkit archive <id>` moves an ended shift out of the active list.

## Behaviour
- Moves `<home>/shifts/<id>.json` to `<home>/archive/<id>.json` unchanged and prints `archived <id>`. Archived shifts no longer appear in `list`, `report` and friends.
- Open shift: exit 1, stderr `cannot archive an open shift`. Unknown id: exit 1, stderr `unknown shift: <id>`. Missing id: exit 2, stderr `id required`.

## Done when
`target/acceptance/FEAT-044.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
