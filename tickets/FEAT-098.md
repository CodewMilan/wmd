---
id: FEAT-098
title: Add nightkit mentions
priority: 98
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-098.test.ts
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
`nightkit mentions [name]` tracks @mentions in notes.

## Behaviour
- A mention is `@` at the start of the text or right after whitespace, followed by letters, digits, `_` or `-`; names compare lowercased. `sam@example.com` is not a mention.
- Without a name: one line per mentioned name, `@<name>  <count>` (count of notes mentioning it), most first, then by name.
- With a name (with or without `@`, any case): the matching notes as `<shift id>  <HH:MM>  <text>`.
- Nothing found: print `no mentions`, exit 0.

## Done when
`target/acceptance/FEAT-098.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
