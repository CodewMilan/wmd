---
id: FEAT-021
title: Add nightkit help
priority: 21
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-021.test.ts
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
`nightkit help` and `nightkit --help` print usage.

## Behaviour
- The first line is exactly `usage: nightkit <command> [options]`.
- Then one line per command, each starting with `nightkit <command>` and a short description, covering at least: start, note, status, end, report, list, undo, stats, export.
- Exit 0.

## Done when
`target/acceptance/FEAT-021.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
