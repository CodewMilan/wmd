---
id: FEAT-154
title: Add urgent --json
priority: 154
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-154.test.ts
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
`nightkit urgent --json` prints sev 1 notes as JSON.

## Behaviour
- Array of `{shift, at, text}` in the same order as `urgent` (`[]` if none). The shared note-list helper already supports JSON.

## Done when
`target/acceptance/FEAT-154.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
