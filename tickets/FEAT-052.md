---
id: FEAT-052
title: Add nightkit doctor
priority: 52
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-052.test.ts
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
`nightkit doctor` checks the data directory.

## Behaviour
- Prints `home: <path>`, `shifts: <valid shift files>`, `open: <open shifts>`, `corrupt: <unparseable .json files>`, then `ok` or `problems found`.
- Exit 0 when there are no corrupt files and at most one open shift; otherwise exit 1. A missing home directory is healthy with zeros.

## Done when
`target/acceptance/FEAT-052.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
