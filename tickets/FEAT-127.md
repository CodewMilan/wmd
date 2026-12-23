---
id: FEAT-127
title: Add nightkit dedupe
priority: 127
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-127.test.ts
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
`nightkit dedupe` removes repeated notes from the open shift.

## Behaviour
- A note is removed when its trimmed text equals the trimmed text of the note kept right before it.
- Prints `removed <n> duplicate note(s)` using `plural`, including `removed 0 duplicate notes`.
- No open shift: exit 1, stderr `no open shift`.

## Done when
`target/acceptance/FEAT-127.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
