---
id: FEAT-097
title: Add nightkit links
priority: 97
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-097.test.ts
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
`nightkit links` lists linked notes across all shifts.

## Behaviour
- One line per linked note, oldest first: `<shift id>  <HH:MM>  <url>  <text>`.
- None: print `no links`, exit 0.

## Done when
`target/acceptance/FEAT-097.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
