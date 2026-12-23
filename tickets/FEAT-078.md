---
id: FEAT-078
title: Add nightkit tail
priority: 78
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-078.test.ts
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
`nightkit tail [n]` shows the latest shift's last notes.

## Behaviour
- Prints the last n notes (default 5), oldest first: `<HH:MM>  <text>`.
- n not a positive whole number: exit 2, stderr `n must be a positive integer`.
- No notes: print `no notes`. No shifts: exit 1, stderr `no shifts yet`.

## Done when
`target/acceptance/FEAT-078.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
