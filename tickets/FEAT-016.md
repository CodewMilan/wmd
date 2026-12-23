---
id: FEAT-016
title: Report a specific shift with --id
priority: 16
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-016.test.ts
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
`nightkit report --id <id>` reports that shift instead of the latest one.

## Behaviour
- Works for the markdown report and `--json`.
- Unknown id: exit 1, stderr `unknown shift: <id>`.
- `--id` with no value: exit 2, stderr `id value required`.

## Done when
`target/acceptance/FEAT-016.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
