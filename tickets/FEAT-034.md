---
id: FEAT-034
title: Add nightkit dump
priority: 34
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-034.test.ts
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
`nightkit dump` prints every shift as JSON for backups.

## Behaviour
- Output is a JSON array of the stored shift objects, oldest first by id, formatted with `JSON.stringify(value, null, 2)` plus a newline.
- No shifts: `[]`.

## Done when
`target/acceptance/FEAT-034.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
