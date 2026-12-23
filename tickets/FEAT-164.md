---
id: FEAT-164
title: Add now --json
priority: 164
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-164.test.ts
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
`nightkit now --json` prints the current time as JSON.

## Behaviour
- `{"iso":<now ISO>,"open":<open shift id or null>}`.

## Done when
`target/acceptance/FEAT-164.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
