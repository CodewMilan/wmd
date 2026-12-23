---
id: FEAT-014
title: Filter nightkit report by --tag
priority: 14
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-014.test.ts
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
`nightkit report --tag <tag>` shows only notes with that tag.

## Behaviour
- Matching is case-insensitive.
- The `Notes:` line shows the filtered count. Works with `--json` too (the `notes` array is filtered).
- `--tag` with no value: exit 2, stderr `tag value required`.

## Done when
`target/acceptance/FEAT-014.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
