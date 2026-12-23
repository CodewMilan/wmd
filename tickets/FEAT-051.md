---
id: FEAT-051
title: Add nightkit reopen
priority: 51
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-051.test.ts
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
`nightkit reopen` reopens the most recent shift after an early `end`.

## Behaviour
- Sets `endedAt` back to null on the latest shift and prints `reopened <id>`.
- A shift is already open: exit 1, stderr `shift already open: <id>`. No shifts: exit 1, stderr `no shifts yet`.

## Done when
`target/acceptance/FEAT-051.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
