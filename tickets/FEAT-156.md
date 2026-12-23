---
id: FEAT-156
title: Add tail --json
priority: 156
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-156.test.ts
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
`nightkit tail [n] --json` prints the latest shift's last notes as JSON.

## Behaviour
- Array of `{at, text}`; `n` defaults to 5 and `--json` may come before or after it.
- Same errors as `tail` (`no shifts yet`, `n must be a positive integer`).

## Done when
`target/acceptance/FEAT-156.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
