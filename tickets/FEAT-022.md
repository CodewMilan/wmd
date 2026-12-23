---
id: FEAT-022
title: Add nightkit version
priority: 22
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-022.test.ts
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
`nightkit version` and `nightkit --version` print the version.

## Behaviour
- Print `nightkit <version>` where the version is read from `target/package.json` at runtime. Do not hard-code it.
- Exit 0.

## Done when
`target/acceptance/FEAT-022.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
