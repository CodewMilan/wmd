---
id: FEAT-084
title: Limit tags per note
priority: 84
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-084.test.ts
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
A note carries at most five tags.

## Behaviour
- Count tags after lowercasing and de-duplication. More than five: exit 2, stderr `at most 5 tags per note`, and nothing is saved.

## Done when
`target/acceptance/FEAT-084.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
