---
id: FEAT-179
title: Add search --shift
priority: 179
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-179.test.ts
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
`nightkit search <query> --shift <id>` searches one shift only.

## Behaviour
- Unknown id: exit 1, `unknown shift: <id>`. Missing value: exit 2, `id value required` (reuse the id-flag parser).
- `--shift <id>` is not part of the query.

## Done when
`target/acceptance/FEAT-179.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
