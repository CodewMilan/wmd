---
id: FEAT-234
title: Add nightkit echo
priority: 234
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-234.test.ts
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
`nightkit echo <text...>` prints the words back.

## Behaviour
- Joins the words with spaces and prints them.
- No words: exit 2, stderr `echo text required`.

## Done when
`target/acceptance/FEAT-234.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
