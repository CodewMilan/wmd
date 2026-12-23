---
id: FEAT-068
title: Add list --tag
priority: 68
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-068.test.ts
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
`nightkit list --tag <tag>` shows shifts that touched a tag.

## Behaviour
- Keeps shifts with at least one note carrying the tag (case-insensitive), in the normal list format.
- None: print `no shifts match`, exit 0. Missing value: exit 2, stderr `tag value required`.

## Done when
`target/acceptance/FEAT-068.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
