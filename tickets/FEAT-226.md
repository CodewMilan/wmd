---
id: FEAT-226
title: Add owner to status --json
priority: 226
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-226.test.ts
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
`nightkit status --json` includes the open shift's owner.

## Behaviour
- When the open shift has an owner, add `"owner":<name>` to the JSON object. Shifts without an owner and the closed case are unchanged.

## Done when
`target/acceptance/FEAT-226.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
