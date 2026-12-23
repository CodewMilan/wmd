---
id: FEAT-194
title: Add nightkit hours
priority: 194
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-194.test.ts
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
`nightkit hours` counts notes per UTC hour.

## Behaviour
- One line per hour that has notes, ascending: `HH:00  <n>`.
- No notes: `no notes yet`, exit 0.

## Done when
`target/acceptance/FEAT-194.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
