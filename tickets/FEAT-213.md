---
id: FEAT-213
title: Add today --tag
priority: 213
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-213.test.ts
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
`nightkit today --tag <tag>` keeps today's notes with that tag.

## Behaviour
- Tag matched lowercased (reuse the tag-flag parser). Same format as `today`; none: `no notes today`.

## Done when
`target/acceptance/FEAT-213.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
