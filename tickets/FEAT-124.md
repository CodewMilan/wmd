---
id: FEAT-124
title: Add nightkit tag
priority: 124
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-124.test.ts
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
`nightkit tag <n> <tags...>` adds tags to note n of the open shift.

## Behaviour
- Tags are trimmed and lowercased, validated like `note --tag` (`invalid tag: <tag>`), and not duplicated.
- More than 5 tags in total on the note: exit 2, stderr `at most 5 tags per note`; nothing saved.
- No tags given: exit 2, stderr `tag value required`.
- Success prints `tagged (<n>): #a #b ...` listing all the note's tags in order.
- Note number errors as for `edit` (`note number required`, `no note <n>`, `no open shift`).

## Done when
`target/acceptance/FEAT-124.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
