---
id: FEAT-035
title: Add nightkit import
priority: 35
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-035.test.ts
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
`nightkit import <file>` loads shifts from a file written by `dump`.

## Behaviour
- The file must be a JSON array. Each item needs an `id` matching `shift-YYYYMMDD-HHMM`, a string `startedAt`, `endedAt` that is a string or null, and a `notes` array.
- Shifts whose id already exists are skipped; the rest are saved as-is. Output: `imported <n>, skipped <m>`.
- Missing argument: exit 2, stderr `import file required`.
- Unreadable file, bad JSON, not an array, or any invalid item: exit 2, stderr `invalid import file`, and nothing is written.

## Done when
`target/acceptance/FEAT-035.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
