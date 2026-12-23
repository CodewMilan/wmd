---
id: FEAT-030
title: Add nightkit config
priority: 30
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-030.test.ts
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
`nightkit config get|set <key> [value...]` stores settings in `<home>/config.json`.

## Behaviour
- Known keys: `name`, `team`. The value is the remaining arguments joined with spaces.
- `config set <key> <value>` writes the key and prints `<key> = <value>`. The file is pretty JSON (2 spaces) with a trailing newline.
- `config get <key>` prints the value. Known key not set: exit 1, stderr `<key> is not set`.
- Unknown key (for get or set): exit 2, stderr `unknown config key: <key>`.
- Anything else (no subcommand, unknown subcommand, missing key, set without value): exit 2, stderr `usage: nightkit config get|set <key> [value]`.

## Done when
`target/acceptance/FEAT-030.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
