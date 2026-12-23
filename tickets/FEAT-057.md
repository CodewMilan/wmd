---
id: FEAT-057
title: Add search --tag
priority: 57
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-057.test.ts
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
`nightkit search` can filter by tag.

## Behaviour
- `search --tag <tag>` lists notes carrying that tag (case-insensitive). The query becomes optional when `--tag` is given.
- `search <query> --tag <tag>` requires both to match. Output format and `no matches` stay the same.
- `--tag` without a value: exit 2, stderr `tag value required`.

## Done when
`target/acceptance/FEAT-057.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
