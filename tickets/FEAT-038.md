---
id: FEAT-038
title: Add nightkit timeline
priority: 38
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-038.test.ts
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
`nightkit timeline` shows the latest shift's notes with the gap since the previous entry.

## Behaviour
- One line per note: `<HH:MM>  +<duration>  <text>`. The first gap is measured from the shift start, later ones from the previous note.
- No notes: print `no notes`. No shifts: exit 1, stderr `no shifts yet`.

## Done when
`target/acceptance/FEAT-038.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
