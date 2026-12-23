---
id: FEAT-059
title: Show the handoff in the report
priority: 59
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-059.test.ts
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
Reports say who the shift was handed to.

## Behaviour
- Markdown report: when the shift has `handoffTo`, add `Handed to: <name>` directly after the `Ended:` line.
- `report --json` includes `handoffTo` when it is set. Shifts without a handoff report exactly as before.

## Done when
`target/acceptance/FEAT-059.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
