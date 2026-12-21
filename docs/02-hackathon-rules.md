# 02 — Hackathon Rules & How We Map To Them

Source: WeMakeDevs Night Shift Hackathon requirements (read 21 Dec 2026).
Window: 17 Dec 2026 00:01 IST → 23 Dec 2026 23:59 IST. Online. Solo or team up to 4.

## Prizes

| Prize | Amount | For |
|-------|--------|-----|
| Best use of **both** tools | **$1,500** | Tirion + Omega working together. **Our target.** |
| Best Tirion | $1,000 | Strongest Tirion build. |
| Best Omega | $1,000 | Strongest Omega build. |

**Bonuses:** Best Morning Report → AirPods 5 per member · Best social post → Keychron
· HomeView draw → for starring Omega on GitHub.

> Strategy: aim everything at the $1,500. You cannot win *any* prize without using
> both tools, and nailing the combined loop makes us the strongest Tirion build and
> the strongest Omega build at the same time. One build, three shots at money.

## Hard lines (break any one → cannot win anything)

1. **Use BOTH tools.** Build with Tirion, run agents on Omega. One-tool projects can't win.
2. **Tirion is the main build tool.** Other AI coding tools are allowed but must be
   listed in the README.
3. **Public GitHub repo, started during the hackathon** (on/after 17 Dec 2026).
   README explains what the agents do and how to run them.
4. **SonarQube Cloud linked, quality gate PASSING on main at submission.** Gate on
   real code, not a near-empty repo.
5. **Agents run unattended ≥ 6 hours in a row** during the window, with a timestamped
   run log in `runs/`. **Answering an agent prompt counts as touching it and breaks the run.**
6. **Pull-the-plug test passes:** kill mid-job, restart, agents resume from last saved
   step, no finished work repeated. **Judges rerun this on top finalists.**
7. **Demo video ≤ 3 minutes:** shows Tirion building, agents at work, pull-the-plug test.
8. **Feedback form on Tirion and Omega** submitted with the project.
9. **No employer code, data, or secrets.** Own repo, OSS fork, or sample app only.
   Must work on a real repo we're allowed to use.
10. **Every team member registers on WeMakeDevs.** Submit on the WeMakeDevs project
    page before 23 Dec 23:59 IST.
11. **Omega packages only from `@future-agi` scope:** `@future-agi/omega-core`,
    `@future-agi/omega-sdk`, `@future-agi/omega-memory`. **Never install anything
    from `@omega` scope.** (Wrong-scope trap.)
12. **Node.js 22.18 or later** for Omega.

## Scoring (100 points — aim every build decision here)

| Pts | Category | What earns it | How Moonlighter earns it |
|-----|----------|---------------|--------------------------|
| 25 | Tirion / SonarQube | Tirion central, Sonar issues found & fixed visibly, gate green on real code | Tirion builds every feature; Sonar gates every change; green gate on a real fork |
| 25 | Omega | Agents with clear roles handing off, progress saved, no repeats after restart, long unattended run, readable log | 4-agent crew, checkpointed queue, clean resume, 6h run, `runs/` log |
| 20 | Tools together | Good → Better → **Best** (Omega hands every code change to Tirion, nothing merges until Sonar passes) | Built for **Best**: every change routes Tirion → Sonar gate → PR |
| 20 | Real team would leave it running | Real recurring chore, trustworthy output | Overnight feature/cleanup crew, every change gated & logged |
| 10 | Demo video | Clear, < 3 min, both tools + pull-the-plug | Live dashboard + on-camera kill/restart |

**Tie-break:** higher "work together" (Tools together) score wins. → We over-invest
in the integration tightness, because that's the tie-breaker.

## The "Best" integration tier (what 20/20 looks like)

> Omega hands **every** code change to Tirion, and **nothing merges until SonarQube
> passes.** No change reaches `main` any other way. This is the design spine — see
> `03-architecture.md`.
