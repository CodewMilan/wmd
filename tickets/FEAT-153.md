---
id: FEAT-153
title: Cover the fifth wave in help
priority: 153
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-153.test.ts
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
- Add a line starting with `nightkit <command>` for each of: tag, untag, move, dedupe, heatmap, overlaps, words, backup, backups.
- Keep every existing help line.

## Done when
`target/acceptance/FEAT-153.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
