---
id: FEAT-082
title: Add nightkit idle
priority: 82
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-082.test.ts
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
`nightkit idle` says how long the open shift has been quiet.

## Behaviour
- With notes: `last note <duration> ago`, measured from the latest note to now.
- Without notes: `no notes yet, shift open <duration>`. No open shift: exit 1, stderr `no open shift`.

## Done when
`target/acceptance/FEAT-082.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
