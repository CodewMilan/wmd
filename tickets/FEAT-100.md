---
id: FEAT-100
title: Add nightkit compare
priority: 100
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-100.test.ts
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
`nightkit compare <a> <b>` compares two shifts.

## Behaviour
- Prints `<a>: <duration>, <n note(s)>`, the same for b, then `difference: <±duration>, <±n note(s)>` computed as b minus a. Zero uses `+`.
- Open shifts count up to now. Unknown id: exit 1, stderr `unknown shift: <id>`. Fewer than two ids: exit 2, stderr `usage: nightkit compare <id> <id>`.

## Done when
`target/acceptance/FEAT-100.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
