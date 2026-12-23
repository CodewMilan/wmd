---
id: FEAT-028
title: Add nightkit search
priority: 28
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-028.test.ts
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
`nightkit search <query...>` finds notes across every shift.

## Behaviour
- The query is the arguments joined with spaces, matched case-insensitively as a substring of the note text.
- One line per match, shifts oldest first and notes in order: `<shift id>  <HH:MM>  <text>` (two spaces between fields).
- No matches: print `no matches`, exit 0. Missing query: exit 2, stderr `search query required`.

## Done when
`target/acceptance/FEAT-028.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
