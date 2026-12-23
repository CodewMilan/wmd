---
id: FEAT-075
title: Add nightkit config unset
priority: 75
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-075.test.ts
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
`nightkit config unset <key>` removes a setting.

## Behaviour
- Removes the key from `config.json` and prints `unset <key>`.
- Known key not set: exit 1, stderr `<key> is not set`. Unknown key: exit 2, stderr `unknown config key: <key>`. Missing key: exit 2 with the existing config usage message.

## Done when
`target/acceptance/FEAT-075.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
