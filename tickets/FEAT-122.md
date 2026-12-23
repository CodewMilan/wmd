---
id: FEAT-122
title: Add list --count
priority: 122
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-122.test.ts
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
`nightkit list --count` prints how many shifts would be listed.

## Behaviour
- Prints `<n> shift` / `<n> shifts` (use `plural`).
- Applied after `--open` and `--ended`, so `list --open --count` counts open shifts.
- With no shifts prints `0 shifts`, exit 0.

## Done when
`target/acceptance/FEAT-122.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
