---
id: FEAT-174
title: Add list --on
priority: 174
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-174.test.ts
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
`nightkit list --on <YYYY-MM-DD>` keeps shifts that started on that UTC date.

## Behaviour
- Same line format as `list`; none left: `no shifts match`.
- Missing value or not a real `YYYY-MM-DD` date: exit 2, stderr `invalid --on value`.

## Done when
`target/acceptance/FEAT-174.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
