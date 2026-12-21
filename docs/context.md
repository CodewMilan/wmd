# Night Shift Hackathon: Requirements and Hard Lines

Source: https://www.wemakedevs.org/hackathons/nightshift (read 21 Dec 2026)
Window: 17 Dec 2026 12:01 AM IST to 23 Dec 2026 11:59 PM IST. Online.
We are participating. Solo or team up to 4. Anyone can join, no job title needed.
Prizes: $1,500 best use of both tools, $1,000 best Tirion, $1,000 best Omega, all cash. Bonuses: Best Morning Report (AirPods 5 per member), Best social post (Keychron), HomeView draw for starring Omega.

## Hard lines (break any one, we cannot win)

1. Use BOTH tools. Build with Tirion, run agents on Omega. One-tool projects cannot win any prize.
2. Tirion is the main build tool. Other AI coding tools allowed, but list them in the README.
3. Public GitHub repo, started during the hackathon (on/after 17 Dec 2026). README explains what agents do and how to run them.
4. SonarQube Cloud project linked, quality gate PASSING on main branch at submission. Gate on real code, not a near-empty repo.
5. Agents run unattended at least 6 hours in a row during the window, with a timestamped run log (runs/ folder in repo). Answering an agent prompt counts as touching it and breaks the run.
6. Pull-the-plug test passes: kill mid-job, restart, agents resume from last saved step, no finished work repeated. Judges rerun this themselves for top finalists.
7. Demo video 3 minutes or less, showing: Tirion building the project, agents at work, pull-the-plug test.
8. Feedback form on Tirion and Omega submitted with the project.
9. No employer code, data, or secrets. Own repo, OSS fork, or sample app only. Must work on a real repo we are allowed to use.
10. Every team member registers on WeMakeDevs. Submit on the WeMakeDevs project page before 23 Dec 11:59 PM IST.
11. Omega packages only from @future-agi scope: @future-agi/omega-core, @future-agi/omega-sdk, @future-agi/omega-memory. Never install anything from @omega scope.
12. Node.js 22.18 or later for Omega.

## Scoring (100 points, aim every build decision at this)

- 25 Tirion/SonarQube: Tirion central to build, SonarQube issues found and fixed visibly, gate green on real code.
- 25 Omega: agents with clear roles handing work to each other, progress saved, no repeats after restart, long unattended run, readable log.
- 20 Tools together: Good = built with Tirion, runs on Omega. Better = Omega agents read SonarQube results and act. Best = Omega hands every code change to Tirion, nothing merges until SonarQube passes. Target Best.
- 20 Real team would leave it running: real recurring chore, trustworthy output.
- 10 Demo video: clear, under 3 min, both tools plus pull-the-plug.
- Tie-break: higher "work together" score wins.

## Build rules for us

- Pick ONE boring recurring dev chore. Narrow beats broad.
- Design for the loop: Omega finds work, Tirion makes the change (tirion --prompt headless), SonarQube gates it, Omega logs and reports.
- Checkpoint after every step to disk. Resume must be provable, not claimed.
- Morning report is a scored bonus: short, honest, admits failures, links every change. Build it from day one, not at the end.
- Commit as we go. Tirion usage should be visible in history and demo.
- .env.example in repo, real keys never committed. Model costs are ours; cap spend, consider local model for the long run.
- Star Omega on GitHub (HomeView draw). Social posts on X and LinkedIn tagging Sonar, Future AGI, WeMakeDevs before close if going for keyboard; add links at submission.

## Timeline (today is 21 Dec evening, ~2.5 days left)

- 21 Dec night: register, install Tirion + Omega, create public repo, connect SonarQube Cloud, pick chore, scaffold with Tirion.
- 22 Dec: build crew, get loop end to end, start 6-hour unattended run overnight 22 to 23 Dec at latest. Do not leave the 6-hour run for the last evening.
- 23 Dec: morning report polish, pull-the-plug recording, demo video under 3 min, feedback form, social posts, submit well before 11:59 PM IST.

## Submission checklist

- [ ] Public repo link, started in window, README with run steps and other-tools list
- [ ] SonarQube Cloud link, quality gate passing on main
- [ ] 6-hour run log in runs/ with timestamps
- [ ] Demo video <= 3 min: Tirion build, agents working, pull-the-plug
- [ ] Tirion + Omega feedback form done
- [ ] Morning report shown in demo
- [ ] X + LinkedIn post links (optional, keyboard bonus)
- [ ] Omega starred on GitHub (optional, HomeView draw)
- [ ] Submitted on WeMakeDevs before 23 Dec 11:59 PM IST
