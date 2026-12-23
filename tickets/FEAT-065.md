---
id: FEAT-065
title: Add nightkit weekly
priority: 65
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-065.test.ts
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
`nightkit weekly` rolls shifts up by ISO week.

## Behaviour
- Group by the ISO 8601 week of the UTC `startedAt` date (weeks start Monday; the week belongs to the year of its Thursday). Label `<YYYY>-W<ww>`.
- Line format: `<label>  <n shift(s)>  <n note(s)>  <total duration>`, oldest week first. Open shifts count up to now.
- No shifts: print `no shifts yet`, exit 0.

## Done when
`target/acceptance/FEAT-065.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
