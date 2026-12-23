---
id: FEAT-077
title: Add start --note
priority: 77
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-077.test.ts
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
`nightkit start --note <text...>` opens a shift with a first note.

## Behaviour
- Everything after `--note` is the note text. The note's `at` is the start time, with no tags. Output stays `started <id>`.
- Missing text: exit 2, stderr `note text required`, and no shift is created.

## Done when
`target/acceptance/FEAT-077.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
