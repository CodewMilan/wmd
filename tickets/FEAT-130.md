---
id: FEAT-130
title: Add stats --by-owner
priority: 130
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-130.test.ts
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
`nightkit stats --by-owner` groups shifts by owner.

## Behaviour
- One line per owner: `<owner>  <n shift(s)>  <total duration>` (two spaces between fields, `formatDuration`; open shifts run to now).
- Sorted by shift count descending, then owner name. Shifts without an owner are grouped as `(none)`, always listed last.
- No shifts: stdout `no shifts yet`, exit 0.

## Done when
`target/acceptance/FEAT-130.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
