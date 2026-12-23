---
id: FEAT-070
title: Add stats --json
priority: 70
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-070.test.ts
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
`nightkit stats --json` prints the stats as JSON.

## Behaviour
- One line: `{ shifts, notes, open, longest }` where `longest` is `{ id, minutes }` for the same shift the text output names, or `null` with no shifts.

## Done when
`target/acceptance/FEAT-070.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
