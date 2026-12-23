---
id: FEAT-056
title: Add export --csv --all
priority: 56
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-056.test.ts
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
`nightkit export --csv --all` exports notes from every shift.

## Behaviour
- Header `shift,at,text,tags`, then one row per note, shifts oldest first. Same quoting and tag joining as `export --csv`.
- Flags may come in any order. Without `--csv` the existing `export format required: --csv` error still applies.
- No shifts: exit 1, stderr `no shifts yet`.

## Done when
`target/acceptance/FEAT-056.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
