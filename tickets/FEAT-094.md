---
id: FEAT-094
title: Show the checklist in the report
priority: 94
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-094.test.ts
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
Reports include the checklist.

## Behaviour
- When the shift has checklist items, the markdown report continues after the note lines with a blank line, `## Checklist`, then `- [x] <text>` or `- [ ] <text>` per item.
- The Checklist section comes before the Incidents section when both exist.
- `report --json` includes the stored `checklist` array when present.

## Done when
`target/acceptance/FEAT-094.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
