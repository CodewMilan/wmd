---
id: FEAT-049
title: Backdate a shift with start --at
priority: 49
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-049.test.ts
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
`nightkit start --at HH:MM` opens a shift that began earlier today.

## Behaviour
- Same `HH:MM` rules as `note --at`. The shift id and `startedAt` use the given time.
- Malformed or missing value: exit 2, stderr `invalid --at value`. Later than now: exit 2, stderr `start time in the future`.
- The existing open-shift check still applies.

## Done when
`target/acceptance/FEAT-049.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
