---
id: FEAT-096
title: Show links in the report
priority: 96
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-096.test.ts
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
Markdown reports show note links.

## Behaviour
- A linked note reads `- <HH:MM> <markers> <text> (<url>) <#tags>`: the link in parentheses after the text and before the tags.

## Done when
`target/acceptance/FEAT-096.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
