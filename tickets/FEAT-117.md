---
id: FEAT-117
title: Add streak --best
priority: 117
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-117.test.ts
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
`nightkit streak --best` finds the longest streak ever.

## Behaviour
- The longest run of consecutive UTC dates with at least one shift started, anywhere in history.
- Print `best streak: <n> day(s)`; no shifts gives `best streak: 0 days`.

## Done when
`target/acceptance/FEAT-117.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
