---
id: FEAT-138
title: Add checklist undone
priority: 138
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-138.test.ts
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
`nightkit checklist undone <n>` reopens a done checklist item.

## Behaviour
- Success prints `item <n> reopened`.
- Item not done: exit 1, stderr `item <n> is not done`. Number errors as for `checklist done`.
- Keep the existing usage message unchanged.

## Done when
`target/acceptance/FEAT-138.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
