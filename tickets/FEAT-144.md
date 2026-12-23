---
id: FEAT-144
title: Add handoff --note
priority: 144
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-144.test.ts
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
`nightkit handoff <name...> --note <text...>` adds a parting note, then hands off.

## Behaviour
- Words before `--note` are the name; words after are the note, added at the end time (like `end --note`).
- Empty note text: exit 2, stderr `note text required`; the shift stays open.

## Done when
`target/acceptance/FEAT-144.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
