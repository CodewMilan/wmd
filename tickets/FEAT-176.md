---
id: FEAT-176
title: Add list --min-notes
priority: 176
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-176.test.ts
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
`nightkit list --min-notes <N>` keeps shifts with at least N notes.

## Behaviour
- Same line format as `list`; none left: `no shifts match`.
- Missing or invalid N: exit 2, stderr `min-notes must be a positive integer`.

## Done when
`target/acceptance/FEAT-176.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
