---
id: FEAT-210
title: Add list --first and --last
priority: 210
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-210.test.ts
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
`nightkit list --first` / `--last` print only the oldest / newest shift.

## Behaviour
- Same line format as `list`. With no shifts the usual `no shifts yet`.

## Done when
`target/acceptance/FEAT-210.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
