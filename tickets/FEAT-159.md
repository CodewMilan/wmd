---
id: FEAT-159
title: Add mttr --json
priority: 159
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-159.test.ts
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
`nightkit mttr --json` prints mean time to resolve as JSON.

## Behaviour
- `{"closed":n,"meanMinutes":m}` with floored minutes; none closed: `{"closed":0,"meanMinutes":null}`.

## Done when
`target/acceptance/FEAT-159.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
