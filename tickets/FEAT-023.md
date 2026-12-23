---
id: FEAT-023
title: Skip corrupt shift files instead of crashing
priority: 23
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-023.test.ts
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
One broken file in the shifts folder must not break every command.

## Behaviour
- When listing shifts, a `.json` file that fails to parse is skipped, and stderr gets `skipped corrupt shift file: <file name>` once per bad file.
- Files that do not end in `.json` are ignored silently.
- Commands keep working with the valid shifts and exit 0.

## Done when
`target/acceptance/FEAT-023.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
