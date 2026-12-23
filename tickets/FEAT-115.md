---
id: FEAT-115
title: Add pins --json
priority: 115
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-115.test.ts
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
`nightkit pins --json` prints pinned notes as JSON.

## Behaviour
- One line: an array of `{ shift, at, text }` in the normal pins order. None: `[]`.

## Done when
`target/acceptance/FEAT-115.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
