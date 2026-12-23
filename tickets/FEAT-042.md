---
id: FEAT-042
title: Show pinned notes in the report
priority: 42
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-042.test.ts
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
Reports call out pinned notes.

## Behaviour
- Markdown report lines for pinned notes read `- <HH:MM> [pinned] <text>` followed by tags as before.
- `report --json` includes `"pinned": true` on pinned notes. Output for shifts without pins is unchanged.

## Done when
`target/acceptance/FEAT-042.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
