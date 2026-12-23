---
id: FEAT-136
title: Add incidents --open
priority: 136
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-136.test.ts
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
`nightkit incidents --open` lists open incidents from every shift.

## Behaviour
- Same line format as `incidents --all` (shift id prefix, per-shift numbering), only open incidents.
- None: stdout `no open incidents`, exit 0.

## Done when
`target/acceptance/FEAT-136.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
