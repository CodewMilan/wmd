---
id: FEAT-092
title: List the checklist
priority: 92
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-092.test.ts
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
`nightkit checklist` with no subcommand shows the latest shift's checklist.

## Behaviour
- One line per item: `[x] <n> <text>` when done, `[ ] <n> <text>` otherwise.
- No items: print `no checklist items`. No shifts: exit 1, stderr `no shifts yet`.

## Done when
`target/acceptance/FEAT-092.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
