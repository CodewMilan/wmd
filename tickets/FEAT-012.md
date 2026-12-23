---
id: FEAT-012
title: Add nightkit report --json
priority: 12
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-012.test.ts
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
`nightkit report --json` prints the latest shift as one JSON line.

## Behaviour
- Output: `{"id","startedAt","endedAt","minutes","notes"}` where `minutes` is the whole-minute duration (to end, or to now when open) and `notes` is the stored notes array.
- One line, ending with a newline.
- No shifts: exit 1, stderr `no shifts yet`.

## Done when
`target/acceptance/FEAT-012.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
