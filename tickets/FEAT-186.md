---
id: FEAT-186
title: Add checklist done --all
priority: 186
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-186.test.ts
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
`nightkit checklist done --all` marks every open item done.

## Behaviour
- Prints `marked <n> item(s) done` using `plural`, including `marked 0 items done`.
- No open shift: exit 1, `no open shift`.

## Done when
`target/acceptance/FEAT-186.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
