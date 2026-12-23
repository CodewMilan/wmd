---
id: FEAT-209
title: Add whoami --name
priority: 209
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-209.test.ts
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
`nightkit whoami --name` prints only the configured name.

## Behaviour
- Name not set: exit 1, stderr `name is not set`. Share code with `whoami --team`.

## Done when
`target/acceptance/FEAT-209.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
