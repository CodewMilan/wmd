---
id: FEAT-202
title: Add busiest --top
priority: 202
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-202.test.ts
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
`nightkit busiest --top <N>` lists the N busiest UTC hours.

## Behaviour
- Lines `HH:00  <n>`, by count descending then earlier hour first. No notes: `no notes yet`.
- Missing or invalid N: exit 2, `top must be a positive integer`.

## Done when
`target/acceptance/FEAT-202.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
