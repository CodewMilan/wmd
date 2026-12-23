---
id: FEAT-173
title: Add nightkit quiet
priority: 173
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-173.test.ts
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
`nightkit quiet --min <N>` lists quiet stretches in the latest shift.

## Behaviour
- Entries are the shift start, each note, and the end (or now if open). Print every gap between consecutive entries of at least N minutes as `HH:MM-HH:MM  <duration>`.
- None: `no quiet stretches`. Missing or invalid N: exit 2, `min must be a positive integer`.

## Done when
`target/acceptance/FEAT-173.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
