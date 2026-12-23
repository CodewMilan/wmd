---
id: FEAT-141
title: Add links --json
priority: 141
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-141.test.ts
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
`nightkit links --json` prints linked notes as JSON.

## Behaviour
- One-line array of `{shift, at, url, text}` objects in the same order as `links` (`[]` if none).

## Done when
`target/acceptance/FEAT-141.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
