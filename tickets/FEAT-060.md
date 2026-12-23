---
id: FEAT-060
title: Add nightkit handoffs
priority: 60
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-060.test.ts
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
`nightkit handoffs` lists shifts that were handed off.

## Behaviour
- One line per handed-off shift, oldest first: `<id>  -> <name>`.
- None: print `no handoffs yet`, exit 0.

## Done when
`target/acceptance/FEAT-060.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
