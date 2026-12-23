---
id: FEAT-108
title: Add tags --limit
priority: 108
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-108.test.ts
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
`nightkit tags --limit N` shows only the top N tags.

## Behaviour
- Same order and format as `tags`, cut to N lines.
- N missing, zero, negative or not a whole number: exit 2, stderr `limit must be a positive integer`.

## Done when
`target/acceptance/FEAT-108.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
