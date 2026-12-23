---
id: FEAT-010
title: Add nightkit status --json
priority: 10
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-010.test.ts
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
`nightkit status --json` prints the same facts as one JSON line, for scripts.

## Behaviour
- No open shift: `{"open":false}`.
- Open shift: `{"open":true,"id":"<id>","notes":<count>,"minutes":<whole minutes since start>}` in exactly that key order.

## Done when
`target/acceptance/FEAT-010.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
