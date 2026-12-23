---
id: FEAT-143
title: Add summary --json
priority: 143
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-143.test.ts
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
`nightkit summary --json` prints the summary counts as JSON.

## Behaviour
- One line: `{"shifts":n,"notes":n,"incidents":n,"openIncidents":n,"handoffs":n}` in that key order.

## Done when
`target/acceptance/FEAT-143.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
