---
id: FEAT-085
title: Validate tag characters
priority: 85
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-085.test.ts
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
Tags are short slugs.

## Behaviour
- After lowercasing, a tag must match `^[a-z0-9-]+$`. Otherwise exit 2, stderr `invalid tag: <lowercased tag>`, and nothing is saved.

## Done when
`target/acceptance/FEAT-085.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
