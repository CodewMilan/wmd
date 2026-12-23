---
id: FEAT-029
title: Add nightkit tags
priority: 29
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-029.test.ts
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
`nightkit tags` shows how often each tag is used across all shifts.

## Behaviour
- One line per tag: `<tag>  <count>`, sorted by count descending, then tag name ascending.
- No tags anywhere: print `no tags yet`, exit 0.

## Done when
`target/acceptance/FEAT-029.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
