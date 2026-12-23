---
id: FEAT-197
title: Add mentions --shift
priority: 197
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-197.test.ts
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
`nightkit mentions --shift <id>` counts mentions within one shift.

## Behaviour
- Same output format as `mentions`. Unknown id: exit 1, `unknown shift: <id>`. Missing value: exit 2, `id value required`.

## Done when
`target/acceptance/FEAT-197.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
