---
id: FEAT-079
title: Add report --brief
priority: 79
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-079.test.ts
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
`nightkit report --brief` prints a one-line summary.

## Behaviour
- Format: `<id> · <n note(s)> · <duration> · open|ended` for the latest shift, or the shift named by `--id`.
- No shifts: exit 1, stderr `no shifts yet`.

## Done when
`target/acceptance/FEAT-079.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
