---
id: FEAT-139
title: Add checklist clear
priority: 139
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-139.test.ts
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
`nightkit checklist clear` removes done items from the open shift's checklist.

## Behaviour
- Prints `cleared <n> item(s)` using `plural`, including `cleared 0 items`.
- No open shift: exit 1, stderr `no open shift`.

## Done when
`target/acceptance/FEAT-139.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
