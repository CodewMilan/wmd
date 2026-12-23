---
id: FEAT-095
title: Add note --link
priority: 95
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-095.test.ts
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
`nightkit note --link <url> <text...>` attaches a link to a note.

## Behaviour
- Stores `link` on the note. Notes without a link have no `link` key.
- The link must start with `http://` or `https://`: otherwise exit 2, stderr `invalid link`. Missing value: exit 2, stderr `link value required`.

## Done when
`target/acceptance/FEAT-095.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
