---
id: FEAT-007
title: Add nightkit note
priority: 7
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-007.test.ts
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
`nightkit note <text...>` adds a timestamped note to the open shift.

## Behaviour
- The text is every remaining argument joined with single spaces.
- Appends `{ at: now, text, tags: [] }` and prints `noted (<note count>)`.
- No open shift: exit 1, stderr `no open shift`.
- No text: exit 2, stderr `note text required`.

## Done when
`target/acceptance/FEAT-007.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
