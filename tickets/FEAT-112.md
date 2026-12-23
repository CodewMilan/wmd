---
id: FEAT-112
title: Add nightkit urgent
priority: 112
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-112.test.ts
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
`nightkit urgent` lists severity 1 notes.

## Behaviour
- Across all shifts, oldest first: `<shift id>  <HH:MM>  <text>`.
- None: print `no urgent notes`, exit 0.

## Done when
`target/acceptance/FEAT-112.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
