---
id: FEAT-011
title: Add nightkit report
priority: 11
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-011.test.ts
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
`nightkit report` prints a markdown morning report for the latest shift (the one with the newest `startedAt`, open or ended).

## Behaviour
Print exactly these lines:

```
# Shift <id>
Started: <startedAt>
Ended: <endedAt, or "still open">
Duration: <start to end, or start to now>
Notes: <count>

- <HH:MM> <text>
```

One `- HH:MM text` line per note, oldest first. With zero notes, print `- no notes` instead. No shifts at all: exit 1, stderr `no shifts yet`.

## Done when
`target/acceptance/FEAT-011.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
