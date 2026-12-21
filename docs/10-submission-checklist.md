# 10 — Submission Checklist, Traps & Bonuses

Final tick-through before submitting. Mirrors the official checklist plus the traps
that quietly disqualify teams.

## Official submission checklist

- [ ] **Public repo** link, started in window, README with run steps + other-tools list.
- [ ] **SonarQube Cloud** link, quality gate **passing on main**.
- [ ] **6-hour run log** in `runs/` with timestamps.
- [ ] **Demo video ≤ 3 min:** Tirion build, agents working, pull-the-plug.
- [ ] **Tirion + Omega feedback forms** done.
- [ ] **Morning report** shown in the demo.
- [ ] X + LinkedIn post links *(optional — keyboard bonus)*.
- [ ] Omega **starred** on GitHub *(optional — HomeView draw)*.
- [ ] **Submitted on WeMakeDevs before 23 Dec 23:59 IST.**

## Disqualifier traps (silent killers — check twice)

- [ ] **`@omega` vs `@future-agi`.** Only `@future-agi/omega-core`, `@future-agi/omega-sdk`,
      `@future-agi/omega-memory` are allowed. Installing anything from the `@omega` scope
      breaks hard line 11. Grep `package.json` + lockfile for `"@omega/`.
- [ ] **Node version.** Must be **22.18+** (line 12). Pin it in `package.json` `engines`
      and in CI.
- [ ] **Repo start date.** Must be on/after 17 Dec 2026 (line 3). A repo created earlier
      is disqualified — don't reuse an old one.
- [ ] **Gate on real code.** The quality gate must be green on a **real** codebase, not a
      near-empty repo (line 4). Make sure Sonar is analyzing the target repo's real code.
- [ ] **The 6-hour run was truly untouched.** No prompt was answered, no manual nudge.
      Answering an agent prompt counts as touching it and breaks the run (line 5).
- [ ] **Pull-the-plug actually works** — and repeatably, because judges rerun it (line 6).
- [ ] **No employer code/data/secrets** anywhere, including in git history (line 9).
- [ ] **No real keys committed.** Only `.env.example` with placeholders. Scan history.
- [ ] **Every team member registered** on WeMakeDevs (line 10).
- [ ] **Both tools genuinely used.** A one-tool project wins nothing (line 1).

## Scoring self-audit (are we actually aiming at the points?)

- [ ] **25 Tirion/Sonar** — Tirion visibly central in history + demo; Sonar issues found
      and fixed on screen; gate green on real code.
- [ ] **25 Omega** — clear agent roles, visible handoffs, saved progress, clean resume,
      long run, readable log.
- [ ] **20 Tools together ("Best")** — every code change goes Tirion → Sonar gate → merge;
      nothing reaches main another way. **This is also the tie-break.**
- [ ] **20 Would a team leave it running** — real recurring chore, gated + logged output.
- [ ] **10 Demo** — clear, < 3 min, both tools + pull-the-plug + report.

## Bonuses (cheap points — don't skip)

- [ ] **Morning report** polished and honest → AirPods 5 per member *(also scored)*.
- [ ] **Social posts** on X + LinkedIn tagging **Sonar, Future AGI, WeMakeDevs** → Keychron.
      Post before close; add the links at submission.
- [ ] **Star Omega** on GitHub → HomeView draw. Costs nothing.

## Final sanity line

If forced to choose under time pressure: **a clean 6-hour run + a repeatable
pull-the-plug + a green gate on real code** is worth more than any extra feature.
Protect those three first; everything else is upside.
