---
id: FEAT-015
title: Add nightkit list
priority: 15
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-015.test.ts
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
`nightkit list` shows every shift.

## Behaviour
- One line per shift, oldest first: `<id>  <n note(s)>  <open|ended>` with two spaces between fields.
- No shifts: print `no shifts yet`, exit 0.

## Done when
`target/acceptance/FEAT-015.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
