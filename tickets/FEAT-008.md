---
id: FEAT-008
title: Add nightkit status
priority: 8
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-008.test.ts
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
`nightkit status` shows the open shift at a glance.

## Behaviour
- No open shift: print `no open shift`, exit 0.
- Open shift: print `shift <id> · open · <n note(s)> · <duration>`, where duration runs from `startedAt` to now. Example: `shift shift-20261223-1700 · open · 1 note · 2h 05m`.

## Done when
`target/acceptance/FEAT-008.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
