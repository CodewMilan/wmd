# 09 — Build Plan (2.5 days)

Today is **21 Dec evening**. The window closes **23 Dec 23:59 IST**. The binding
constraint is **hard line 5**: a ≥6-hour unattended run that must start **no later
than overnight 22→23 Dec.** Everything is reverse-planned from that.

## The non-negotiable: start the 6-hour run on the night of 22 Dec

Do **not** leave the run for the last evening. If the P0 spine isn't ready by late
22 Dec, ship a smaller spine and run *that* — a clean 6-hour run of a simple loop
beats a fancy loop that never completes a clean run.

---

## 21 Dec — night (setup + scaffold)

- [ ] Everyone registers on WeMakeDevs (hard line 10).
- [ ] Create the **public** GitHub repo (dated in-window, hard line 3).
- [ ] Install **Tirion**; confirm `tirion --prompt` headless works end to end.
- [ ] Install **Omega** from `@future-agi/*` **only**; Node **22.18+** (lines 11, 12).
  - [ ] Read the real Omega SDK docs; fill the *(confirm)* gaps in `03`/`04`.
- [ ] Connect **SonarQube Cloud**; get a first (even failing) analysis on the repo.
- [ ] Pick the **target repo** (OSS fork or sample app we may use, line 9).
- [ ] Pick the **chore framing** (feature-shipping + cleanup fallback).
- [ ] Scaffold the repo (`03-architecture.md` layout) **with Tirion**, committing as
      we go so Tirion usage is visible in history.
- [ ] Stub the **morning report** and **run log** now (build from day one).

## 22 Dec — day (build the loop end to end)

- [ ] Build the crew: Scout → Builder(Tirion) → Gatekeeper(tests+Sonar) → Reviewer →
      Scribe (`04-agents.md`).
- [ ] Wire **checkpoint-after-every-step** and the **cursor model** (`06`). Do this
      *as you build*, not after — resume is not bolt-on-able.
- [ ] Get **one item** all the way through: picked → built → gated → PR → logged.
- [ ] Make the **SonarQube gate the only path to main**.
- [ ] Write the **feature backlog**: 5–8 small, test-backed tickets (`07`). Budget
      real time here — ticket quality = run reliability.
- [ ] Run the **pull-the-plug self-test** (`06`) and fix every kill point.
- [ ] **Start the ≥6-hour unattended run overnight 22→23 Dec.** Confirm: no interactive
      prompts anywhere, credentials pre-checked, spend cap set, log writing to `runs/`.

## 23 Dec — day (polish + submit)

- [ ] Confirm the run logged ≥6 continuous hours in `runs/`.
- [ ] Polish the **morning report** from the real run.
- [ ] Record the **pull-the-plug** on camera (kill it live, watch it resume).
- [ ] Cut the **demo video < 3 min**: Tirion building, agents working, pull-the-plug,
      morning report shown (line 7).
- [ ] Ensure **quality gate is PASSING on main** at submission (line 4).
- [ ] Submit both **feedback forms** (Tirion + Omega, line 8).
- [ ] Finish the **README**: what the agents do, how to run, other-tools list (lines 2, 3).
- [ ] **Bonuses:** star Omega (draw); post on X + LinkedIn tagging Sonar / Future AGI /
      WeMakeDevs (Keychron); add links at submission.
- [ ] **Submit on WeMakeDevs well before 23:59 IST** (line 10). Don't cut it close.

---

## Definition of done (for the whole entry)

An entry is submission-ready only when **all** of these are true:

- Public repo, in-window, README complete, other-tools listed.
- SonarQube Cloud linked, **gate green on main, on real code.**
- A **≥6-hour** run log sits in `runs/` with timestamps.
- The **pull-the-plug self-test passes repeatably** (not once — repeatably).
- Demo video ≤ 3 min shows both tools + pull-the-plug + morning report.
- Both feedback forms submitted.
- Submitted on WeMakeDevs before the deadline.

See `10-submission-checklist.md` for the final tick-through.

## Parallelizing (if you have a team of up to 4)

- **A — Orchestrator:** the crew, loop, checkpoint/resume (the hardest, most valuable).
- **B — Gate:** SonarQube + test runner + Tirion wrapper + CI.
- **C — Tickets + target repo:** write the backlog and acceptance tests; pick/prep the fork.
- **D — Surface:** dashboard, morning report, demo video, social posts.

A and B must integrate early. C's ticket quality decides the run. D makes it demo-able.
