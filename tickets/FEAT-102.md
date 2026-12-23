---
id: FEAT-102
title: Add nightkit incident ack
priority: 102
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-102.test.ts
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
`nightkit incident ack <n>` acknowledges an incident in the open shift.

## Behaviour
- Sets `ackedAt` to now and prints `incident <n> acknowledged`.
- Already acknowledged: exit 1, stderr `incident <n> already acknowledged`. Closed: exit 1, stderr `incident <n> already closed`. Number errors as for `incident close`.
- `incidents` shows an acknowledged open incident as `#<n> open since <HH:MM> (acked <HH:MM>) · <title>`. Keep the existing usage message.

## Done when
`target/acceptance/FEAT-102.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
