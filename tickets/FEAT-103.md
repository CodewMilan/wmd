---
id: FEAT-103
title: Add incidents --all
priority: 103
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-103.test.ts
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
`nightkit incidents --all` lists incidents from every shift.

## Behaviour
- Same line format as `incidents`, numbered per shift, each prefixed with `<shift id>  `, shifts oldest first.
- None (including no shifts): print `no incidents`, exit 0.

## Done when
`target/acceptance/FEAT-103.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
