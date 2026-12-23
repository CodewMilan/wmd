---
id: FEAT-089
title: Retry FEAT-037: Add nightkit daily
priority: 89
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

Retry of FEAT-037. Every earlier attempt passed its tests but the Sonar PR gate rejected it, mainly for duplicated code. Follow the duplication rules in `target/CONVENTIONS.md` this time: reuse existing helpers and keep any unit test short.

## Goal
`nightkit daily` rolls shifts up by day.

## Behaviour
- Group shifts by the UTC date of `startedAt`, oldest date first.
- Line format: `<YYYY-MM-DD>  <n shift(s)>  <n note(s)>  <total duration>`. Open shifts count up to now.
- No shifts: print `no shifts yet`, exit 0.

## Done when
`target/acceptance/FEAT-037.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
