---
id: FEAT-061
title: Add nightkit incident open
priority: 61
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-061.test.ts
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
`nightkit incident open <title...>` tracks an incident inside the open shift.

## Behaviour
- Appends `{ title, openedAt, closedAt: null }` to an `incidents` array on the shift (created on first use) and prints `incident <n> opened: <title>`, n being 1-based.
- No open shift: exit 1, stderr `no open shift`. Missing title: exit 2, stderr `incident title required`.
- `incident` with no or an unknown subcommand: exit 2, stderr `usage: nightkit incident open <title> | close <n>`.
- Shifts without incidents keep no `incidents` key.

## Done when
`target/acceptance/FEAT-061.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
