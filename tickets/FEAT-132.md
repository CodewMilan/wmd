---
id: FEAT-132
title: Add nightkit overlaps
priority: 132
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-132.test.ts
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
`nightkit overlaps` finds shifts whose time ranges overlap.

## Behaviour
- Open shifts run until now. Ranges that only touch (one ends exactly when the next starts) do not overlap.
- One line per pair: `<older id> overlaps <newer id>`, ordered by the first id then the second.
- None: stdout `no overlaps`, exit 0.

## Done when
`target/acceptance/FEAT-132.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
