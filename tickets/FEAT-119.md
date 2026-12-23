---
id: FEAT-119
title: Add list --since
priority: 119
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-119.test.ts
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
`nightkit list --since <ISO timestamp>` keeps shifts that started at or after the timestamp.

## Behaviour
- Same line format as `nightkit list`.
- No shifts left: stdout `no shifts match`, exit 0.
- Missing or unparseable value: exit 2, stderr `invalid --since value` (reuse the existing since-flag parser).

## Done when
`target/acceptance/FEAT-119.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
