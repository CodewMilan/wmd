---
id: FEAT-107
title: Add status --short
priority: 107
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-107.test.ts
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
`nightkit status --short` prints a terse status.

## Behaviour
- Open shift: `open <elapsed duration>`. Otherwise: `closed`. Exit 0 either way.

## Done when
`target/acceptance/FEAT-107.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
