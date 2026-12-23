---
id: FEAT-043
title: Add nightkit pins
priority: 43
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-043.test.ts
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
`nightkit pins` lists pinned notes across all shifts.

## Behaviour
- One line per pinned note, shifts oldest first: `<shift id>  <HH:MM>  <text>`.
- None: print `no pinned notes`, exit 0.

## Done when
`target/acceptance/FEAT-043.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
