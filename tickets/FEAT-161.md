---
id: FEAT-161
title: Add gaps --json
priority: 161
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-161.test.ts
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
`nightkit gaps --json` prints the longest quiet stretch as JSON.

## Behaviour
- `{minutes, from, to}` with whole minutes and ISO timestamps. No shifts: exit 1, `no shifts yet`.

## Done when
`target/acceptance/FEAT-161.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
