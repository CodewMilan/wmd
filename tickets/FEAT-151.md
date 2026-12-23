---
id: FEAT-151
title: Add search --regex
priority: 151
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-151.test.ts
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
`nightkit search --regex <pattern>` matches notes with a regular expression.

## Behaviour
- Case-insensitive. Same output as `search` (`no matches` when none).
- Invalid pattern: exit 2, stderr `invalid regex`. Missing pattern: exit 2, stderr `regex value required`.

## Done when
`target/acceptance/FEAT-151.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
