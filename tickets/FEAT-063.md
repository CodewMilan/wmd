---
id: FEAT-063
title: Add nightkit incidents
priority: 63
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-063.test.ts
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
`nightkit incidents` lists the latest shift's incidents.

## Behaviour
- Open: `#<n> open since <HH:MM> · <title>`. Closed: `#<n> closed <HH:MM>-<HH:MM> (<duration>) · <title>`.
- None: print `no incidents`. No shifts: exit 1, stderr `no shifts yet`.

## Done when
`target/acceptance/FEAT-063.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
