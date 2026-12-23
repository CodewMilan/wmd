---
id: FEAT-203
title: Add gaps --all
priority: 203
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-203.test.ts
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
`nightkit gaps --all` shows the longest quiet stretch of every shift.

## Behaviour
- One line per shift, oldest first: `<id>  <duration> (HH:MM-HH:MM)` using the same rules as `gaps`.
- No shifts: exit 1, `no shifts yet`.

## Done when
`target/acceptance/FEAT-203.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
