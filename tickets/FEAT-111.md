---
id: FEAT-111
title: Show severity in the report
priority: 111
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-111.test.ts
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
Markdown reports show note severity.

## Behaviour
- Add `[sev<n>]` before the text, after `[pinned]` when both apply: `- 17:10 [pinned] [sev1] db down #db`.

## Done when
`target/acceptance/FEAT-111.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
