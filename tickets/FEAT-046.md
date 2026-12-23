---
id: FEAT-046
title: Add nightkit archived
priority: 46
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-046.test.ts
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
`nightkit archived` lists the archive.

## Behaviour
- One line per archived shift, oldest first: `<id>  <n note(s)>`.
- Empty or missing archive: print `no archived shifts`, exit 0.

## Done when
`target/acceptance/FEAT-046.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
