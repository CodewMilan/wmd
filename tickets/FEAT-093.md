---
id: FEAT-093
title: Guard end with open checklist items
priority: 93
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-093.test.ts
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
`nightkit end` refuses while checklist items are open.

## Behaviour
- With open items: exit 1, stderr `<n> checklist item(s) open (use --force)`, and the shift stays open.
- `end --force` ends the shift anyway with the normal output. Without open items `end` behaves as before.

## Done when
`target/acceptance/FEAT-093.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
