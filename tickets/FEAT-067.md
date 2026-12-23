---
id: FEAT-067
title: Add nightkit busiest
priority: 67
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-067.test.ts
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
`nightkit busiest` finds the UTC hour with the most notes across all shifts.

## Behaviour
- Print `busiest hour: <HH>:00-<HH+1>:00 (<n note(s)>)`; hour 23 ends at `00:00`. On a tie the earliest hour wins.
- No notes anywhere: print `no notes yet`, exit 0.

## Done when
`target/acceptance/FEAT-067.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
