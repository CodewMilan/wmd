---
id: FEAT-168
title: Add status --notes
priority: 168
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-168.test.ts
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
`nightkit status --notes` also lists the open shift's notes.

## Behaviour
- Prints the normal status line, then one line per note: `HH:MM  <text>`.
- Without an open shift output is unchanged (`no open shift`).

## Done when
`target/acceptance/FEAT-168.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
