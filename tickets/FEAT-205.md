---
id: FEAT-205
title: Cover the sixth wave in help
priority: 205
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-205.test.ts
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
`nightkit help` documents the newest commands.

## Behaviour
- Add a line starting with `nightkit <command>` for each of: count, first, last, longest, quiet, hours.
- Keep every existing help line.

## Done when
`target/acceptance/FEAT-205.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
