---
id: FEAT-033
title: Show the owner in status
priority: 33
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-033.test.ts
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
`nightkit status` names the person who opened the shift.

## Behaviour
- If the open shift has an `owner`, append ` · by <owner>` to the status line.
- Use the stored owner, not the current config. Shifts without an owner print exactly as before.

## Done when
`target/acceptance/FEAT-033.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
