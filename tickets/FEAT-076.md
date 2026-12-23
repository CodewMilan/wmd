---
id: FEAT-076
title: Add end --note
priority: 76
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-076.test.ts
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
`nightkit end --note <text...>` adds a closing note and ends the shift.

## Behaviour
- Everything after `--note` is the note text. The note is added at the end time with no tags, then the shift ends; the summary line counts it.
- Missing text: exit 2, stderr `note text required`, and the shift stays open. No open shift: exit 1, stderr `no open shift`.

## Done when
`target/acceptance/FEAT-076.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
