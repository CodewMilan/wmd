---
id: FEAT-105
title: Add handoffs --to
priority: 105
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-105.test.ts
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
`nightkit handoffs --to <name>` filters handoffs by recipient.

## Behaviour
- Case-insensitive match on the stored name; output in the normal handoffs format.
- None: print `no handoffs match`, exit 0. Missing value: exit 2, stderr `to value required`.

## Done when
`target/acceptance/FEAT-105.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
