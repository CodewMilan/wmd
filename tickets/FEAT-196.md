---
id: FEAT-196
title: Add whoami --team
priority: 196
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-196.test.ts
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
`nightkit whoami --team` prints only the configured team.

## Behaviour
- Team not set: exit 1, stderr `team is not set`.

## Done when
`target/acceptance/FEAT-196.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
