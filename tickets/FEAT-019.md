---
id: FEAT-019
title: Add nightkit stats
priority: 19
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-019.test.ts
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
`nightkit stats` totals every shift.

## Behaviour
Print:

```
shifts: <count>
notes: <total notes>
open: <open shift count>
longest: <id> (<duration>)
```

Duration is start to end, or start to now for an open shift. Omit the `longest` line when there are no shifts. If two shifts tie, pick the older one.

## Done when
`target/acceptance/FEAT-019.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
