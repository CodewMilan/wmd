---
id: FEAT-071
title: Add tags --json
priority: 71
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-071.test.ts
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
`nightkit tags --json` prints tag counts as JSON.

## Behaviour
- One line: an array of `{ tag, count }` in the same order as the text output. Nothing tagged: `[]`.

## Done when
`target/acceptance/FEAT-071.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
