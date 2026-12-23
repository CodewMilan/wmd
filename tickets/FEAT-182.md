---
id: FEAT-182
title: Add incidents --closed
priority: 182
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-182.test.ts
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
`nightkit incidents --closed` lists closed incidents from every shift.

## Behaviour
- Same line format as `incidents --all` (shift id prefix, per-shift numbering), only closed incidents.
- None: `no closed incidents`, exit 0.

## Done when
`target/acceptance/FEAT-182.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
