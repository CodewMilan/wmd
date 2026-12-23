---
id: FEAT-047
title: Add nightkit rename-tag
priority: 47
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-047.test.ts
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
`nightkit rename-tag <old> <new>` renames a tag in every shift.

## Behaviour
- Both names are lowercased. In each note, replace `old` with `new` in place, then drop duplicates keeping the first occurrence.
- Print `renamed in <n note(s)>`, where n counts notes that had the old tag, with the usual singular and plural.
- Fewer than two arguments: exit 2, stderr `usage: nightkit rename-tag <old> <new>`.

## Done when
`target/acceptance/FEAT-047.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
