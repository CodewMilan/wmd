---
id: FEAT-175
title: Add list --today
priority: 175
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-175.test.ts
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
`nightkit list --today` keeps shifts that started on today's UTC date.

## Behaviour
- Same line format as `list`; none left: `no shifts match`.

## Done when
`target/acceptance/FEAT-175.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
