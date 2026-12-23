---
id: FEAT-146
title: Add help <command>
priority: 146
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-146.test.ts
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
`nightkit help <command>` shows only that command's help lines.

## Behaviour
- Prints the help lines whose command word equals `<command>` exactly (so `incident` does not match `incidents`).
- Unknown command: exit 2, stderr `unknown command: <command>`.
- Plain `nightkit help` is unchanged.

## Done when
`target/acceptance/FEAT-146.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
