---
id: FEAT-045
title: Add nightkit restore
priority: 45
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-045.test.ts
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
`nightkit restore <id>` brings an archived shift back.

## Behaviour
- Moves `<home>/archive/<id>.json` back to `<home>/shifts/` and prints `restored <id>`.
- Not in the archive: exit 1, stderr `not archived: <id>`. A shift with that id already exists: exit 1, stderr `shift already exists: <id>`, and the archive copy stays.
- Missing id: exit 2, stderr `id required`.

## Done when
`target/acceptance/FEAT-045.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
