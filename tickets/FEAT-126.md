---
id: FEAT-126
title: Add nightkit move
priority: 126
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-126.test.ts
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
`nightkit move <n> <HH:MM>` changes the time of note n in the open shift.

## Behaviour
- The time is today's UTC date at HH:MM, like `note --at`.
- Missing or malformed time: exit 2, stderr `invalid time`.
- Before shift start: exit 2, `note time before shift start`. After now: exit 2, `note time in the future`.
- Notes are re-sorted by time. Success prints `moved (<n>) to HH:MM` using the original number.
- Note number errors as for `edit`.

## Done when
`target/acceptance/FEAT-126.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
