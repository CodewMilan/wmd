---
id: FEAT-004
title: Add the shift store module
priority: 4
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-004.test.ts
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
Create `target/src/store.ts`, the storage layer every shift command will use.

## Behaviour
Export these synchronous functions and types:
- `interface Note { at: string; text: string; tags: string[] }`
- `interface Shift { id: string; startedAt: string; endedAt: string | null; notes: Note[] }`
- `homeDir(): string` returns `NIGHTKIT_HOME`, or `~/.nightkit` when unset.
- `nowIso(): string` returns `NIGHTKIT_NOW`, or the current time as an ISO string.
- `saveShift(shift: Shift): void` writes `<home>/shifts/<id>.json` as `JSON.stringify(shift, null, 2)` plus a newline, creating folders as needed.
- `loadShift(id: string): Shift | null` returns `null` when the file does not exist.
- `listShifts(): Shift[]` returns every shift sorted by `startedAt` ascending, or `[]` when the folder does not exist.
- `openShift(): Shift | null` returns the shift whose `endedAt` is `null`, or `null`.

Read environment variables on every call.

## Done when
`target/acceptance/FEAT-004.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
