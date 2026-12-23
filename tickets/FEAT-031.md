---
id: FEAT-031
title: Add nightkit whoami
priority: 31
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-031.test.ts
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
`nightkit whoami` prints who is on shift according to config.

## Behaviour
- No name configured: `anonymous`. Name only: `<name>`. Name and team: `<name> (<team>)`.

## Done when
`target/acceptance/FEAT-031.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
