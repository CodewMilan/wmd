---
id: FEAT-081
title: Add list --owner
priority: 81
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-081.test.ts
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
`nightkit list --owner <name>` shows shifts opened by one person.

## Behaviour
- Keeps shifts whose stored `owner` equals the name, case-insensitively, in the normal list format.
- None: print `no shifts match`, exit 0. Missing value: exit 2, stderr `owner value required`.

## Done when
`target/acceptance/FEAT-081.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
