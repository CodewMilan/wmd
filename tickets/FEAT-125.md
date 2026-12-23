---
id: FEAT-125
title: Add nightkit untag
priority: 125
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-125.test.ts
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
`nightkit untag <n> <tag>` removes one tag from note n of the open shift.

## Behaviour
- The tag is matched lowercased. Success prints `untagged (<n>): <tag>`.
- Note lacks the tag: exit 1, stderr `note <n> has no tag <tag>`.
- No tag given: exit 2, stderr `tag value required`. Note number errors as for `edit`.

## Done when
`target/acceptance/FEAT-125.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
