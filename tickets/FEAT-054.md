---
id: FEAT-054
title: Add report --all
priority: 54
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-054.test.ts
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
`nightkit report --all` prints every shift's report.

## Behaviour
- Markdown: each shift's report exactly as `report --id` prints it, oldest first, separated by one blank line.
- With `--json`: a single-line JSON array of the per-shift JSON reports.
- No shifts: exit 1, stderr `no shifts yet`.

## Done when
`target/acceptance/FEAT-054.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
