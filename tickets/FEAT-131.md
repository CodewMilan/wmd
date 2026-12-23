---
id: FEAT-131
title: Add nightkit heatmap
priority: 131
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-131.test.ts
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
`nightkit heatmap` counts notes per UTC weekday.

## Behaviour
- Always 7 lines, Monday first: `Mon  <n>`, `Tue  <n>`, ... `Sun  <n>`.
- Counts notes from all shifts by the UTC weekday of the note time.

## Done when
`target/acceptance/FEAT-131.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
