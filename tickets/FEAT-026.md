---
id: FEAT-026
title: Add nightkit edit
priority: 26
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-026.test.ts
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
`nightkit edit <n> <text...>` replaces the text of note n in the open shift.

## Behaviour
- n is 1-based in the shift's note order. Time and tags are kept. Output: `edited (n): <new text>`.
- No open shift: exit 1, stderr `no open shift`.
- Missing n: exit 2, stderr `note number required`. n not a whole number or out of range: exit 2, stderr `no note <n>` (echo the argument as given).
- Missing or blank text: exit 2, stderr `note text required`.

## Done when
`target/acceptance/FEAT-026.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
