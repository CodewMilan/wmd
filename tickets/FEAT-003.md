---
id: FEAT-003
title: Reject an empty name with exit code 2
priority: 3
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-003.test.ts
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
An empty or whitespace-only name is bad input.

## Behaviour
- `nightkit ""` and `nightkit "   "` exit 2, print nothing to stdout, and write exactly `name required` plus a newline to stderr.
- `nightkit milan` still prints `hello milan`.

## Done when
`target/acceptance/FEAT-003.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
