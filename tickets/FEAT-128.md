---
id: FEAT-128
title: Add note --quiet
priority: 128
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-128.test.ts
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
`nightkit note --quiet <text...>` saves without printing.

## Behaviour
- On success stdout is empty. `--quiet` is not part of the text.
- Errors are still printed as usual.

## Done when
`target/acceptance/FEAT-128.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
