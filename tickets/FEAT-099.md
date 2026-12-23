---
id: FEAT-099
title: Add nightkit today
priority: 99
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-099.test.ts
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
`nightkit today` lists notes written today.

## Behaviour
- Notes from any shift whose `at` falls on today's UTC date, oldest first: `<HH:MM>  <text>`.
- None: print `no notes today`, exit 0.

## Done when
`target/acceptance/FEAT-099.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
