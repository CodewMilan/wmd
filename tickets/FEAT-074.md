---
id: FEAT-074
title: Add nightkit config list
priority: 74
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-074.test.ts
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
`nightkit config list` shows every configured setting.

## Behaviour
- One line per set key, `name` first then `team`: `<key> = <value>`.
- Nothing set: print `no config set`, exit 0.

## Done when
`target/acceptance/FEAT-074.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
