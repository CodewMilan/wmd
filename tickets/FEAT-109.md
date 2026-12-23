---
id: FEAT-109
title: Add export --csv --tag
priority: 109
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-109.test.ts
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
`nightkit export --csv --tag <tag>` exports only notes with a tag.

## Behaviour
- Works for the latest shift, `--id` and `--all`. Tag match is case-insensitive. Rows keep all of the note's tags.
- Missing value: exit 2, stderr `tag value required`.

## Done when
`target/acceptance/FEAT-109.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
