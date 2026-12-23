---
id: FEAT-069
title: Add list --json
priority: 69
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-069.test.ts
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
`nightkit list --json` prints the shift list as JSON.

## Behaviour
- One line: an array of `{ id, startedAt, endedAt, notes, open }` where `notes` is the note count and `open` is a boolean, oldest first.
- No shifts: `[]`.

## Done when
`target/acceptance/FEAT-069.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
