---
id: FEAT-064
title: Show incidents in the report
priority: 64
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-064.test.ts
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
Reports include the shift's incidents.

## Behaviour
- When the shift has incidents, the markdown report continues after the note lines with a blank line, `## Incidents`, then one line each: `- <HH:MM>-<HH:MM> <title> (<duration>)` when closed, `- <HH:MM>-open <title>` when open.
- `report --json` includes the stored `incidents` array when present. Without incidents the report is unchanged.

## Done when
`target/acceptance/FEAT-064.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
