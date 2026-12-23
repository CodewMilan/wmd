---
id: FEAT-135
title: Add incident reopen
priority: 135
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-135.test.ts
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
`nightkit incident reopen <n>` reopens a closed incident in the open shift.

## Behaviour
- Sets `closedAt` back to null and prints `incident <n> reopened`.
- Incident not closed: exit 1, stderr `incident <n> is open`.
- Number errors as for `incident close`. Keep the existing usage message unchanged.

## Done when
`target/acceptance/FEAT-135.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
