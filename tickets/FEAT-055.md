---
id: FEAT-055
title: Cover every command in help
priority: 55
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-055.test.ts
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
`nightkit help` documents the whole CLI.

## Behaviour
- Keep the first line `usage: nightkit <command> [options]`.
- Add one line starting with `nightkit <command>` for every command, including everything added since FEAT-021.
- `--help` prints the same text.

## Done when
`target/acceptance/FEAT-055.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
