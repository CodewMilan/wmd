---
id: FEAT-090
title: Add nightkit checklist add
priority: 90
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-090.test.ts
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
`nightkit checklist add <text...>` keeps a handover checklist on the open shift.

## Behaviour
- Appends `{ text, done: false }` to a `checklist` array on the shift (created on first use) and prints `item <n> added: <text>`.
- No open shift: exit 1, stderr `no open shift`. Missing text: exit 2, stderr `item text required`.
- An unknown subcommand: exit 2, stderr `usage: nightkit checklist [add <text> | done <n>]`. Shifts without items keep no `checklist` key.

## Done when
`target/acceptance/FEAT-090.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
