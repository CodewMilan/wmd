---
id: FEAT-091
title: Add nightkit checklist done
priority: 91
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-091.test.ts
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
`nightkit checklist done <n>` ticks an item off.

## Behaviour
- Sets `done: true` on item n of the open shift and prints `item <n> done`.
- Already done: exit 1, stderr `item <n> already done`. Missing n: exit 2, stderr `item number required`. Invalid n: exit 2, stderr `no item <n>`.

## Done when
`target/acceptance/FEAT-091.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
