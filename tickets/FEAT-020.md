---
id: FEAT-020
title: Add nightkit export --csv
priority: 20
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-020.test.ts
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
`nightkit export --csv` prints the latest shift's notes as CSV for spreadsheets.

## Behaviour
- Header `at,text,tags`, then one row per note. Tags are joined with `;`.
- A field containing a comma, a double quote or a newline is wrapped in double quotes, with inner quotes doubled.
- No shifts: exit 1, stderr `no shifts yet`.
- `export` without a format flag: exit 2, stderr `export format required: --csv`.

## Done when
`target/acceptance/FEAT-020.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
