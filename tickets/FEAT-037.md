---
id: FEAT-037
title: Add nightkit daily
priority: 37
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-037.test.ts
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
`nightkit daily` rolls shifts up by day.

## Behaviour
- Group shifts by the UTC date of `startedAt`, oldest date first.
- Line format: `<YYYY-MM-DD>  <n shift(s)>  <n note(s)>  <total duration>`. Open shifts count up to now.
- No shifts: print `no shifts yet`, exit 0.

## Done when
`target/acceptance/FEAT-037.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
