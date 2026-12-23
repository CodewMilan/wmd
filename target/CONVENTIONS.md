# nightkit conventions

nightkit is a small CLI for keeping a night-shift log. Every ticket in `tickets/` grows it by one command or rule.

## Runtime

- Node runs the TypeScript files directly (type stripping). Use only erasable TypeScript: no enums, namespaces, or constructor parameter properties.
- Import local files with the `.ts` extension, for example `import { greet } from "./greet.ts"`.
- No new dependencies. Use `node:` built-ins only.
- `target/src/cli.ts` is the entry point. Keep command handlers in their own files under `target/src/` and route to them from `cli.ts`.

## Storage

- All data lives under the nightkit home directory: `NIGHTKIT_HOME` if set, otherwise `~/.nightkit`.
- Each shift is one file: `<home>/shifts/<id>.json`, written as `JSON.stringify(shift, null, 2)` plus a trailing newline.
- A shift is `{ id, startedAt, endedAt, notes }`. `endedAt` is `null` while the shift is open. A note is `{ at, text, tags }`.
- Read the environment at call time, not at import time, so tests can change it between calls.

## Time

- The current time is `NIGHTKIT_NOW` if set (an ISO timestamp), otherwise `new Date().toISOString()`.
- All timestamps are stored and printed in UTC.
- Shift ids come from the start time in UTC: `shift-YYYYMMDD-HHMM`.
- Durations print as `<hours>h <minutes, two digits>m`, for example `0h 05m` or `6h 30m`, rounded down to whole minutes.

## Output

- Normal output goes to stdout and ends with a newline.
- Errors go to stderr, end with a newline, and set a non-zero exit code: `1` for a state problem (no open shift, unknown shift), `2` for bad input (missing or invalid arguments).
- Counts use singular and plural: `1 note`, `0 notes`, `2 notes`.

## Tests

- Acceptance tests live in `target/acceptance/` and are read-only. Run one with `npx vitest run --config vitest.acceptance.config.ts acceptance/FEAT-0NN.test.ts` from `target/`.
- You may add unit tests under `target/test/`. `npm test` from `target/` must stay green.

## Duplication (the Sonar gate checks this)

The SonarCloud PR gate fails when more than 3% of the new lines duplicate existing code, and the acceptance tests count as existing code. Most rejected PRs so far failed on this alone.

- Do not copy acceptance tests, or their setup blocks, into `target/test/`. The acceptance test already covers the command end to end.
- A unit test is optional. If you add one, keep it short: import the function you wrote and check it directly, without spawning the CLI or replaying a shift scenario.
- Before writing a helper, look for one in `store.ts`, `format.ts` or another command module and reuse it. When two commands need the same parsing (a note number, a `--flag value` pair, an `HH:MM` time), put it in one shared module and import it from both.
