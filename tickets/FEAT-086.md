---
id: FEAT-086
title: Cover the newer commands in help
priority: 86
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-086.test.ts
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
`nightkit help` documents the commands added in this backlog wave.

## Behaviour
- Add a line starting with `nightkit <command>` for each of: handoff, handoffs, incident, incidents, weekly, average, busiest, tail, idle, now.
- Keep every existing help line.

## Done when
`target/acceptance/FEAT-086.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
