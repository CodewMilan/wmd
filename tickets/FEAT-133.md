---
id: FEAT-133
title: Add nightkit words
priority: 133
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-133.test.ts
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
`nightkit words` lists the most used words in notes.

## Behaviour
- Split note text on non-letters, lowercase, keep words of 4 or more letters.
- Top 5 as `<word>  <count>`, sorted by count descending then alphabetically.
- None: stdout `no words yet`, exit 0.

## Done when
`target/acceptance/FEAT-133.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
