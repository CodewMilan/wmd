# Moonlighter morning report

**Run:** run-20261223-1719
**Window:** 2026-12-23T17:19:08+05:30 → 2026-12-23T23:22:01+05:30 (6h 02m)
**Restarts survived:** 0

## Headline
Shipped **227** of 231 tickets attempted, **4** failed.
Last check on main: main c793fb1 · test suite passed · shipped acceptance FAILED · Sonar main gate OK · 11 open issues.

## Shipped (227)
| Ticket | What | PR | Merge | Attempts | Sonar |
|---|---|---|---|---|---|
| FEAT-002 | Add a --shout flag that uppercases the greeting | [#3](https://github.com/CodewMilan/wmd/pull/3) | `eeccfa1` | 1 | OK |
| FEAT-003 | Reject an empty name with exit code 2 | [#4](https://github.com/CodewMilan/wmd/pull/4) | `4599ba0` | 1 | OK |
| FEAT-004 | Add the shift store module | [#5](https://github.com/CodewMilan/wmd/pull/5) | `f5e8d86` | 1 | OK |
| FEAT-005 | Add formatting helpers for durations, ids, clocks and counts | [#6](https://github.com/CodewMilan/wmd/pull/6) | `5733b39` | 1 | OK |
| FEAT-006 | Add nightkit start | [#7](https://github.com/CodewMilan/wmd/pull/7) | `54a3cf9` | 1 | OK |
| FEAT-007 | Add nightkit note | [#8](https://github.com/CodewMilan/wmd/pull/8) | `0d9e10f` | 1 | OK |
| FEAT-008 | Add nightkit status | [#9](https://github.com/CodewMilan/wmd/pull/9) | `53170b4` | 1 | OK |
| FEAT-009 | Add nightkit end | [#10](https://github.com/CodewMilan/wmd/pull/10) | `d63023c` | 1 | OK |
| FEAT-010 | Add nightkit status --json | [#11](https://github.com/CodewMilan/wmd/pull/11) | `c9fc8d7` | 1 | OK |
| FEAT-011 | Add nightkit report | [#12](https://github.com/CodewMilan/wmd/pull/12) | `96136ed` | 1 | OK |
| FEAT-012 | Add nightkit report --json | [#13](https://github.com/CodewMilan/wmd/pull/13) | `24fe203` | 1 | OK |
| FEAT-013 | Add --tag to nightkit note | [#14](https://github.com/CodewMilan/wmd/pull/14) | `c70a255` | 1 | OK |
| FEAT-014 | Filter nightkit report by --tag | [#15](https://github.com/CodewMilan/wmd/pull/15) | `5f67860` | 1 | OK |
| FEAT-015 | Add nightkit list | [#16](https://github.com/CodewMilan/wmd/pull/16) | `7a2735f` | 1 | OK |
| FEAT-016 | Report a specific shift with --id | [#17](https://github.com/CodewMilan/wmd/pull/17) | `6310487` | 1 | OK |
| FEAT-017 | Add nightkit undo | [#18](https://github.com/CodewMilan/wmd/pull/18) | `4863d8a` | 1 | OK |
| FEAT-019 | Add nightkit stats | [#22](https://github.com/CodewMilan/wmd/pull/22) | `075ffe1` | 1 | OK |
| FEAT-020 | Add nightkit export --csv | [#23](https://github.com/CodewMilan/wmd/pull/23) | `776e6a8` | 1 | OK |
| FEAT-021 | Add nightkit help | [#24](https://github.com/CodewMilan/wmd/pull/24) | `9482f60` | 1 | OK |
| FEAT-022 | Add nightkit version | [#25](https://github.com/CodewMilan/wmd/pull/25) | `cf0b7aa` | 1 | OK |
| FEAT-023 | Skip corrupt shift files instead of crashing | [#26](https://github.com/CodewMilan/wmd/pull/26) | `0edf0cb` | 1 | OK |
| FEAT-024 | Add nightkit prune --keep | [#27](https://github.com/CodewMilan/wmd/pull/27) | `0dabcf2` | 1 | OK |
| FEAT-025 | Backdate a note with note --at | [#28](https://github.com/CodewMilan/wmd/pull/28) | `69371c7` | 1 | OK |
| FEAT-026 | Add nightkit edit | [#29](https://github.com/CodewMilan/wmd/pull/29) | `7ed9a6d` | 1 | OK |
| FEAT-028 | Add nightkit search | [#34](https://github.com/CodewMilan/wmd/pull/34) | `2b7a6d8` | 2 | OK |
| FEAT-029 | Add nightkit tags | [#37](https://github.com/CodewMilan/wmd/pull/37) | `8f77012` | 3 | OK |
| FEAT-030 | Add nightkit config | [#38](https://github.com/CodewMilan/wmd/pull/38) | `f1b5e36` | 1 | OK |
| FEAT-031 | Add nightkit whoami | [#39](https://github.com/CodewMilan/wmd/pull/39) | `de2b288` | 1 | OK |
| FEAT-032 | Record the shift owner on start | [#40](https://github.com/CodewMilan/wmd/pull/40) | `5f5c244` | 1 | OK |
| FEAT-033 | Show the owner in status | [#41](https://github.com/CodewMilan/wmd/pull/41) | `61f90d9` | 1 | OK |
| FEAT-034 | Add nightkit dump | [#42](https://github.com/CodewMilan/wmd/pull/42) | `e68e442` | 1 | OK |
| FEAT-035 | Add nightkit import | [#43](https://github.com/CodewMilan/wmd/pull/43) | `91bac81` | 1 | OK |
| FEAT-036 | Add list --open and list --limit | [#44](https://github.com/CodewMilan/wmd/pull/44) | `8996b9a` | 1 | OK |
| FEAT-038 | Add nightkit timeline | [#48](https://github.com/CodewMilan/wmd/pull/48) | `c2a8a24` | 1 | OK |
| FEAT-039 | Add nightkit gaps | [#49](https://github.com/CodewMilan/wmd/pull/49) | `6cb6be6` | 1 | OK |
| FEAT-040 | Add nightkit pin | [#50](https://github.com/CodewMilan/wmd/pull/50) | `d618c61` | 1 | OK |
| FEAT-041 | Add nightkit unpin | [#51](https://github.com/CodewMilan/wmd/pull/51) | `a5dead7` | 1 | OK |
| FEAT-042 | Show pinned notes in the report | [#52](https://github.com/CodewMilan/wmd/pull/52) | `0b69aa9` | 1 | OK |
| FEAT-043 | Add nightkit pins | [#53](https://github.com/CodewMilan/wmd/pull/53) | `b5a6209` | 1 | OK |
| FEAT-044 | Add nightkit archive | [#54](https://github.com/CodewMilan/wmd/pull/54) | `7a4246e` | 1 | OK |
| FEAT-045 | Add nightkit restore | [#55](https://github.com/CodewMilan/wmd/pull/55) | `897f3b6` | 1 | OK |
| FEAT-046 | Add nightkit archived | [#56](https://github.com/CodewMilan/wmd/pull/56) | `f468a19` | 1 | OK |
| FEAT-047 | Add nightkit rename-tag | [#57](https://github.com/CodewMilan/wmd/pull/57) | `499e4f8` | 1 | OK |
| FEAT-048 | Limit note length | [#58](https://github.com/CodewMilan/wmd/pull/58) | `e433988` | 1 | OK |
| FEAT-049 | Backdate a shift with start --at | [#59](https://github.com/CodewMilan/wmd/pull/59) | `b0a79ec` | 1 | OK |
| FEAT-050 | Backdate the end with end --at | [#60](https://github.com/CodewMilan/wmd/pull/60) | `0bcac6d` | 1 | OK |
| FEAT-051 | Add nightkit reopen | [#61](https://github.com/CodewMilan/wmd/pull/61) | `b05f3f0` | 1 | OK |
| FEAT-052 | Add nightkit doctor | [#62](https://github.com/CodewMilan/wmd/pull/62) | `306e1d2` | 1 | OK |
| FEAT-053 | Add nightkit streak | [#63](https://github.com/CodewMilan/wmd/pull/63) | `0883572` | 1 | OK |
| FEAT-054 | Add report --all | [#64](https://github.com/CodewMilan/wmd/pull/64) | `4afe47b` | 1 | OK |
| FEAT-055 | Cover every command in help | [#65](https://github.com/CodewMilan/wmd/pull/65) | `7e15fce` | 3 | OK |
| FEAT-056 | Add export --csv --all | [#66](https://github.com/CodewMilan/wmd/pull/66) | `490d0f9` | 1 | OK |
| FEAT-057 | Add search --tag | [#67](https://github.com/CodewMilan/wmd/pull/67) | `5939d57` | 1 | OK |
| FEAT-059 | Show the handoff in the report | [#69](https://github.com/CodewMilan/wmd/pull/69) | `e7e26ff` | 1 | OK |
| FEAT-060 | Add nightkit handoffs | [#71](https://github.com/CodewMilan/wmd/pull/71) | `6954bc0` | 2 | OK |
| FEAT-061 | Add nightkit incident open | [#72](https://github.com/CodewMilan/wmd/pull/72) | `fa7d769` | 1 | OK |
| FEAT-062 | Add nightkit incident close | [#73](https://github.com/CodewMilan/wmd/pull/73) | `4118c29` | 1 | OK |
| FEAT-063 | Add nightkit incidents | [#74](https://github.com/CodewMilan/wmd/pull/74) | `6e47d64` | 1 | OK |
| FEAT-064 | Show incidents in the report | [#75](https://github.com/CodewMilan/wmd/pull/75) | `72f2190` | 1 | OK |
| FEAT-065 | Add nightkit weekly | [#77](https://github.com/CodewMilan/wmd/pull/77) | `f03f73f` | 2 | OK |
| FEAT-066 | Add nightkit average | [#78](https://github.com/CodewMilan/wmd/pull/78) | `b798622` | 1 | OK |
| FEAT-067 | Add nightkit busiest | [#79](https://github.com/CodewMilan/wmd/pull/79) | `61fe397` | 1 | OK |
| FEAT-068 | Add list --tag | [#80](https://github.com/CodewMilan/wmd/pull/80) | `7bc6414` | 1 | OK |
| FEAT-069 | Add list --json | [#81](https://github.com/CodewMilan/wmd/pull/81) | `f8af1f1` | 1 | OK |
| FEAT-070 | Add stats --json | [#82](https://github.com/CodewMilan/wmd/pull/82) | `80727bc` | 1 | OK |
| FEAT-071 | Add tags --json | [#83](https://github.com/CodewMilan/wmd/pull/83) | `86fb049` | 1 | OK |
| FEAT-072 | Add search --json | [#84](https://github.com/CodewMilan/wmd/pull/84) | `a0e7d70` | 1 | OK |
| FEAT-073 | Add version --json | [#85](https://github.com/CodewMilan/wmd/pull/85) | `4b26c19` | 1 | OK |
| FEAT-074 | Add nightkit config list | [#86](https://github.com/CodewMilan/wmd/pull/86) | `0f44825` | 1 | OK |
| FEAT-075 | Add nightkit config unset | [#87](https://github.com/CodewMilan/wmd/pull/87) | `155e6be` | 1 | OK |
| FEAT-076 | Add end --note | [#88](https://github.com/CodewMilan/wmd/pull/88) | `faf754a` | 1 | OK |
| FEAT-077 | Add start --note | [#89](https://github.com/CodewMilan/wmd/pull/89) | `adafca4` | 1 | OK |
| FEAT-078 | Add nightkit tail | [#90](https://github.com/CodewMilan/wmd/pull/90) | `6f30900` | 1 | OK |
| FEAT-079 | Add report --brief | [#91](https://github.com/CodewMilan/wmd/pull/91) | `c22b728` | 1 | OK |
| FEAT-080 | Add export --csv --id | [#92](https://github.com/CodewMilan/wmd/pull/92) | `e4357dc` | 1 | OK |
| FEAT-081 | Add list --owner | [#93](https://github.com/CodewMilan/wmd/pull/93) | `68b58c4` | 1 | OK |
| FEAT-082 | Add nightkit idle | [#94](https://github.com/CodewMilan/wmd/pull/94) | `c06c6d3` | 1 | OK |
| FEAT-083 | Add nightkit now | [#95](https://github.com/CodewMilan/wmd/pull/95) | `243ea8c` | 1 | OK |
| FEAT-084 | Limit tags per note | [#96](https://github.com/CodewMilan/wmd/pull/96) | `c742591` | 1 | OK |
| FEAT-085 | Validate tag characters | [#97](https://github.com/CodewMilan/wmd/pull/97) | `2401a11` | 1 | OK |
| FEAT-086 | Cover the newer commands in help | [#98](https://github.com/CodewMilan/wmd/pull/98) | `c3065e3` | 1 | OK |
| FEAT-087 | Retry FEAT-018: Filter nightkit report with --since | [#99](https://github.com/CodewMilan/wmd/pull/99) | `d33623b` | 1 | OK |
| FEAT-088 | Retry FEAT-027: Add nightkit rm | [#100](https://github.com/CodewMilan/wmd/pull/100) | `b1ed1a0` | 1 | OK |
| FEAT-089 | Retry FEAT-037: Add nightkit daily | [#101](https://github.com/CodewMilan/wmd/pull/101) | `71052b0` | 1 | OK |
| FEAT-090 | Add nightkit checklist add | [#102](https://github.com/CodewMilan/wmd/pull/102) | `a2cd69e` | 1 | OK |
| FEAT-091 | Add nightkit checklist done | [#103](https://github.com/CodewMilan/wmd/pull/103) | `834436c` | 1 | OK |
| FEAT-092 | List the checklist | [#104](https://github.com/CodewMilan/wmd/pull/104) | `b219670` | 1 | OK |
| FEAT-093 | Guard end with open checklist items | [#105](https://github.com/CodewMilan/wmd/pull/105) | `1137415` | 1 | OK |
| FEAT-094 | Show the checklist in the report | [#106](https://github.com/CodewMilan/wmd/pull/106) | `25a3e36` | 1 | OK |
| FEAT-095 | Add note --link | [#107](https://github.com/CodewMilan/wmd/pull/107) | `7e6461c` | 1 | OK |
| FEAT-096 | Show links in the report | [#108](https://github.com/CodewMilan/wmd/pull/108) | `3ed5950` | 1 | OK |
| FEAT-097 | Add nightkit links | [#109](https://github.com/CodewMilan/wmd/pull/109) | `6dd29a5` | 1 | OK |
| FEAT-098 | Add nightkit mentions | [#110](https://github.com/CodewMilan/wmd/pull/110) | `da5e698` | 1 | OK |
| FEAT-099 | Add nightkit today | [#111](https://github.com/CodewMilan/wmd/pull/111) | `e4f4902` | 1 | OK |
| FEAT-100 | Add nightkit compare | [#112](https://github.com/CodewMilan/wmd/pull/112) | `5692b71` | 1 | OK |
| FEAT-101 | Add nightkit merge | [#113](https://github.com/CodewMilan/wmd/pull/113) | `34863ea` | 1 | OK |
| FEAT-102 | Add nightkit incident ack | [#114](https://github.com/CodewMilan/wmd/pull/114) | `729970e` | 1 | OK |
| FEAT-103 | Add incidents --all | [#115](https://github.com/CodewMilan/wmd/pull/115) | `00447f4` | 1 | OK |
| FEAT-104 | Add nightkit mttr | [#116](https://github.com/CodewMilan/wmd/pull/116) | `c77f65e` | 1 | OK |
| FEAT-105 | Add handoffs --to | [#117](https://github.com/CodewMilan/wmd/pull/117) | `5c6ef89` | 1 | OK |
| FEAT-106 | Add whoami --json | [#118](https://github.com/CodewMilan/wmd/pull/118) | `d3b5505` | 1 | OK |
| FEAT-107 | Add status --short | [#119](https://github.com/CodewMilan/wmd/pull/119) | `585f14f` | 1 | OK |
| FEAT-108 | Add tags --limit | [#120](https://github.com/CodewMilan/wmd/pull/120) | `4b76711` | 1 | OK |
| FEAT-109 | Add export --csv --tag | [#121](https://github.com/CodewMilan/wmd/pull/121) | `b9823f2` | 1 | OK |
| FEAT-110 | Add note --sev | [#122](https://github.com/CodewMilan/wmd/pull/122) | `9cee909` | 1 | OK |
| FEAT-111 | Show severity in the report | [#123](https://github.com/CodewMilan/wmd/pull/123) | `0e53b79` | 1 | OK |
| FEAT-112 | Add nightkit urgent | [#124](https://github.com/CodewMilan/wmd/pull/124) | `446f807` | 1 | OK |
| FEAT-113 | Add nightkit summary | [#125](https://github.com/CodewMilan/wmd/pull/125) | `1b28299` | 1 | OK |
| FEAT-114 | Add note --pin | [#126](https://github.com/CodewMilan/wmd/pull/126) | `eddd4c5` | 1 | OK |
| FEAT-115 | Add pins --json | [#127](https://github.com/CodewMilan/wmd/pull/127) | `a7e9164` | 1 | OK |
| FEAT-116 | Add doctor --json | [#128](https://github.com/CodewMilan/wmd/pull/128) | `b564fb3` | 1 | OK |
| FEAT-117 | Add streak --best | [#129](https://github.com/CodewMilan/wmd/pull/129) | `1c4ac6b` | 1 | OK |
| FEAT-118 | Cover the fourth wave in help | [#130](https://github.com/CodewMilan/wmd/pull/130) | `49c666f` | 1 | OK |
| FEAT-119 | Add list --since | [#131](https://github.com/CodewMilan/wmd/pull/131) | `8b38d4e` | 1 | OK |
| FEAT-120 | Add list --ended | [#132](https://github.com/CodewMilan/wmd/pull/132) | `d8e34ba` | 1 | OK |
| FEAT-121 | Add list --reverse | [#133](https://github.com/CodewMilan/wmd/pull/133) | `b2de202` | 1 | OK |
| FEAT-122 | Add list --count | [#134](https://github.com/CodewMilan/wmd/pull/134) | `967fdd8` | 1 | OK |
| FEAT-123 | Add tags --shift | [#135](https://github.com/CodewMilan/wmd/pull/135) | `0e22260` | 1 | OK |
| FEAT-124 | Add nightkit tag | [#136](https://github.com/CodewMilan/wmd/pull/136) | `38f0b70` | 1 | OK |
| FEAT-125 | Add nightkit untag | [#137](https://github.com/CodewMilan/wmd/pull/137) | `c83e15b` | 1 | OK |
| FEAT-126 | Add nightkit move | [#138](https://github.com/CodewMilan/wmd/pull/138) | `3099780` | 2 | OK |
| FEAT-127 | Add nightkit dedupe | [#139](https://github.com/CodewMilan/wmd/pull/139) | `1baa294` | 1 | OK |
| FEAT-128 | Add note --quiet | [#140](https://github.com/CodewMilan/wmd/pull/140) | `e7face7` | 1 | OK |
| FEAT-129 | Add report --until | [#141](https://github.com/CodewMilan/wmd/pull/141) | `2dea99d` | 1 | OK |
| FEAT-130 | Add stats --by-owner | [#142](https://github.com/CodewMilan/wmd/pull/142) | `af9c800` | 1 | OK |
| FEAT-131 | Add nightkit heatmap | [#143](https://github.com/CodewMilan/wmd/pull/143) | `22893a7` | 1 | OK |
| FEAT-132 | Add nightkit overlaps | [#144](https://github.com/CodewMilan/wmd/pull/144) | `9f2fccf` | 1 | OK |
| FEAT-133 | Add nightkit words | [#145](https://github.com/CodewMilan/wmd/pull/145) | `59838ec` | 1 | OK |
| FEAT-134 | Add incident rename | [#146](https://github.com/CodewMilan/wmd/pull/146) | `fef21f1` | 1 | OK |
| FEAT-135 | Add incident reopen | [#147](https://github.com/CodewMilan/wmd/pull/147) | `ac7d526` | 1 | OK |
| FEAT-136 | Add incidents --open | [#148](https://github.com/CodewMilan/wmd/pull/148) | `11616a5` | 1 | OK |
| FEAT-137 | Add incidents --json | [#149](https://github.com/CodewMilan/wmd/pull/149) | `20aac9c` | 1 | OK |
| FEAT-138 | Add checklist undone | [#150](https://github.com/CodewMilan/wmd/pull/150) | `8cff291` | 1 | OK |
| FEAT-139 | Add checklist clear | [#151](https://github.com/CodewMilan/wmd/pull/151) | `5cbcdf3` | 1 | OK |
| FEAT-140 | Add checklist --json | [#152](https://github.com/CodewMilan/wmd/pull/152) | `6a95551` | 1 | OK |
| FEAT-141 | Add links --json | [#153](https://github.com/CodewMilan/wmd/pull/153) | `c6e01ee` | 1 | OK |
| FEAT-142 | Add today --json | [#154](https://github.com/CodewMilan/wmd/pull/154) | `71267a7` | 1 | OK |
| FEAT-143 | Add summary --json | [#155](https://github.com/CodewMilan/wmd/pull/155) | `1ca283f` | 1 | OK |
| FEAT-144 | Add handoff --note | [#156](https://github.com/CodewMilan/wmd/pull/156) | `a70587f` | 1 | OK |
| FEAT-145 | Add handoffs --json | [#157](https://github.com/CodewMilan/wmd/pull/157) | `f79c336` | 1 | OK |
| FEAT-146 | Add help <command> | [#158](https://github.com/CodewMilan/wmd/pull/158) | `b5a5e7a` | 1 | OK |
| FEAT-147 | Add doctor --fix | [#159](https://github.com/CodewMilan/wmd/pull/159) | `43365fa` | 1 | OK |
| FEAT-148 | Add nightkit backup | [#160](https://github.com/CodewMilan/wmd/pull/160) | `2afb2b3` | 1 | OK |
| FEAT-149 | Add nightkit backups | [#161](https://github.com/CodewMilan/wmd/pull/161) | `64d9320` | 1 | OK |
| FEAT-150 | Add undo --dry-run | [#162](https://github.com/CodewMilan/wmd/pull/162) | `16c3d55` | 1 | OK |
| FEAT-151 | Add search --regex | [#163](https://github.com/CodewMilan/wmd/pull/163) | `404ab07` | 1 | OK |
| FEAT-152 | Add search --limit | [#164](https://github.com/CodewMilan/wmd/pull/164) | `22c3bed` | 1 | OK |
| FEAT-153 | Cover the fifth wave in help | [#165](https://github.com/CodewMilan/wmd/pull/165) | `1329ec4` | 1 | OK |
| FEAT-154 | Add urgent --json | [#166](https://github.com/CodewMilan/wmd/pull/166) | `1d37eae` | 1 | OK |
| FEAT-155 | Add mentions --json | [#167](https://github.com/CodewMilan/wmd/pull/167) | `865493b` | 1 | OK |
| FEAT-156 | Add tail --json | [#168](https://github.com/CodewMilan/wmd/pull/168) | `69b9b7e` | 1 | OK |
| FEAT-157 | Add timeline --json | [#169](https://github.com/CodewMilan/wmd/pull/169) | `f0f2092` | 1 | OK |
| FEAT-158 | Add average --json | [#170](https://github.com/CodewMilan/wmd/pull/170) | `b495481` | 1 | OK |
| FEAT-159 | Add mttr --json | [#171](https://github.com/CodewMilan/wmd/pull/171) | `ad221c9` | 1 | OK |
| FEAT-160 | Add busiest --json | [#172](https://github.com/CodewMilan/wmd/pull/172) | `3a7a7e0` | 1 | OK |
| FEAT-161 | Add gaps --json | [#173](https://github.com/CodewMilan/wmd/pull/173) | `ce1c697` | 1 | OK |
| FEAT-162 | Add daily --json | [#174](https://github.com/CodewMilan/wmd/pull/174) | `30d4f5c` | 1 | OK |
| FEAT-163 | Add weekly --json | [#175](https://github.com/CodewMilan/wmd/pull/175) | `89a1b9d` | 1 | OK |
| FEAT-164 | Add now --json | [#176](https://github.com/CodewMilan/wmd/pull/176) | `e908d2e` | 1 | OK |
| FEAT-165 | Add streak --json | [#177](https://github.com/CodewMilan/wmd/pull/177) | `ba90e19` | 1 | OK |
| FEAT-166 | Add edit --append | [#178](https://github.com/CodewMilan/wmd/pull/178) | `3192f7d` | 1 | OK |
| FEAT-167 | Add pins --count | [#179](https://github.com/CodewMilan/wmd/pull/179) | `b068426` | 1 | OK |
| FEAT-168 | Add status --notes | [#180](https://github.com/CodewMilan/wmd/pull/180) | `4c3ec01` | 1 | OK |
| FEAT-169 | Add nightkit count | [#181](https://github.com/CodewMilan/wmd/pull/181) | `04d9ae1` | 1 | OK |
| FEAT-170 | Add nightkit first | [#182](https://github.com/CodewMilan/wmd/pull/182) | `0ea6d80` | 1 | OK |
| FEAT-171 | Add nightkit last | [#183](https://github.com/CodewMilan/wmd/pull/183) | `4cb72a3` | 1 | OK |
| FEAT-172 | Add nightkit longest | [#184](https://github.com/CodewMilan/wmd/pull/184) | `ee3b8a0` | 1 | OK |
| FEAT-173 | Add nightkit quiet | [#185](https://github.com/CodewMilan/wmd/pull/185) | `5783bd1` | 1 | OK |
| FEAT-174 | Add list --on | [#186](https://github.com/CodewMilan/wmd/pull/186) | `3614cb9` | 1 | OK |
| FEAT-175 | Add list --today | [#187](https://github.com/CodewMilan/wmd/pull/187) | `9f5f89b` | 1 | OK |
| FEAT-176 | Add list --min-notes | [#188](https://github.com/CodewMilan/wmd/pull/188) | `93fe5d4` | 1 | OK |
| FEAT-177 | Add report --last | [#189](https://github.com/CodewMilan/wmd/pull/189) | `2c803ec` | 1 | OK |
| FEAT-178 | Add report --pinned | [#190](https://github.com/CodewMilan/wmd/pull/190) | `e3b60ca` | 1 | OK |
| FEAT-179 | Add search --shift | [#191](https://github.com/CodewMilan/wmd/pull/191) | `a003849` | 1 | OK |
| FEAT-180 | Add search --count | [#192](https://github.com/CodewMilan/wmd/pull/192) | `ff07b34` | 1 | OK |
| FEAT-181 | Add search --since | [#193](https://github.com/CodewMilan/wmd/pull/193) | `8d58148` | 1 | OK |
| FEAT-182 | Add incidents --closed | [#194](https://github.com/CodewMilan/wmd/pull/194) | `c4c6e22` | 1 | OK |
| FEAT-183 | Add incidents --count | [#195](https://github.com/CodewMilan/wmd/pull/195) | `1cd6674` | 1 | OK |
| FEAT-184 | Add checklist remove | [#196](https://github.com/CodewMilan/wmd/pull/196) | `34326cd` | 1 | OK |
| FEAT-185 | Add checklist --count | [#197](https://github.com/CodewMilan/wmd/pull/197) | `488e27c` | 1 | OK |
| FEAT-186 | Add checklist done --all | [#198](https://github.com/CodewMilan/wmd/pull/198) | `44efd9d` | 1 | OK |
| FEAT-187 | Add handoffs --last | [#199](https://github.com/CodewMilan/wmd/pull/199) | `1698462` | 1 | OK |
| FEAT-188 | Add config list --json | [#200](https://github.com/CodewMilan/wmd/pull/200) | `ff4ee78` | 1 | OK |
| FEAT-189 | Add note --ago | [#201](https://github.com/CodewMilan/wmd/pull/201) | `d2a72f6` | 1 | OK |
| FEAT-190 | Add start --ago | [#202](https://github.com/CodewMilan/wmd/pull/202) | `0bd8575` | 1 | OK |
| FEAT-191 | Add tags --min | [#203](https://github.com/CodewMilan/wmd/pull/203) | `48179f7` | 1 | OK |
| FEAT-192 | Add rm --tag | [#204](https://github.com/CodewMilan/wmd/pull/204) | `f9510ca` | 1 | OK |
| FEAT-193 | Add unpin --all | [#205](https://github.com/CodewMilan/wmd/pull/205) | `ac93904` | 1 | OK |
| FEAT-194 | Add nightkit hours | [#206](https://github.com/CodewMilan/wmd/pull/206) | `097a9c1` | 1 | OK |
| FEAT-195 | Add end --dry-run | [#207](https://github.com/CodewMilan/wmd/pull/207) | `07bac34` | 1 | OK |
| FEAT-196 | Add whoami --team | [#208](https://github.com/CodewMilan/wmd/pull/208) | `8a1c73d` | 1 | OK |
| FEAT-197 | Add mentions --shift | [#209](https://github.com/CodewMilan/wmd/pull/209) | `d4cc1fc` | 1 | OK |
| FEAT-198 | Add links --count | [#210](https://github.com/CodewMilan/wmd/pull/210) | `e3aadb9` | 1 | OK |
| FEAT-199 | Add today --count | [#211](https://github.com/CodewMilan/wmd/pull/211) | `f4b8a20` | 1 | OK |
| FEAT-200 | Add stats --since | [#212](https://github.com/CodewMilan/wmd/pull/212) | `7a1fbdc` | 1 | OK |
| FEAT-201 | Add average --last | [#213](https://github.com/CodewMilan/wmd/pull/213) | `1189c29` | 1 | OK |
| FEAT-202 | Add busiest --top | [#214](https://github.com/CodewMilan/wmd/pull/214) | `082dfa2` | 1 | OK |
| FEAT-203 | Add gaps --all | [#215](https://github.com/CodewMilan/wmd/pull/215) | `35161e6` | 1 | OK |
| FEAT-204 | Add undo <n> | [#216](https://github.com/CodewMilan/wmd/pull/216) | `fab443f` | 1 | OK |
| FEAT-205 | Cover the sixth wave in help | [#217](https://github.com/CodewMilan/wmd/pull/217) | `d34725b` | 1 | OK |
| FEAT-206 | Add version --short | [#218](https://github.com/CodewMilan/wmd/pull/218) | `c9b8a6c` | 1 | OK |
| FEAT-207 | Add handoffs --count | [#219](https://github.com/CodewMilan/wmd/pull/219) | `c1f2358` | 1 | OK |
| FEAT-208 | Add mentions --count | [#220](https://github.com/CodewMilan/wmd/pull/220) | `e949d64` | 1 | OK |
| FEAT-209 | Add whoami --name | [#221](https://github.com/CodewMilan/wmd/pull/221) | `e09112b` | 1 | OK |
| FEAT-210 | Add list --first and --last | [#222](https://github.com/CodewMilan/wmd/pull/222) | `301910e` | 1 | OK |
| FEAT-211 | Add tail --all | [#223](https://github.com/CodewMilan/wmd/pull/223) | `f58c390` | 1 | OK |
| FEAT-212 | Add status --id | [#224](https://github.com/CodewMilan/wmd/pull/224) | `db2f20f` | 1 | OK |
| FEAT-213 | Add today --tag | [#225](https://github.com/CodewMilan/wmd/pull/225) | `aa7a48e` | 1 | OK |
| FEAT-214 | Add urgent --count | [#226](https://github.com/CodewMilan/wmd/pull/226) | `fe7bc3b` | 1 | OK |
| FEAT-215 | Add checklist --open | [#227](https://github.com/CodewMilan/wmd/pull/227) | `b66df4b` | 1 | OK |
| FEAT-216 | Add doctor --quiet | [#228](https://github.com/CodewMilan/wmd/pull/228) | `4ea86bd` | 1 | OK |
| FEAT-217 | Add now --date and --time | [#229](https://github.com/CodewMilan/wmd/pull/229) | `eda311f` | 1 | OK |
| FEAT-218 | Add edit --last | [#230](https://github.com/CodewMilan/wmd/pull/230) | `b646bf6` | 1 | OK |
| FEAT-219 | Add pin --last | [#231](https://github.com/CodewMilan/wmd/pull/231) | `5652dd3` | 1 | OK |
| FEAT-220 | Add count --json | [#232](https://github.com/CodewMilan/wmd/pull/232) | `2257785` | 1 | OK |
| FEAT-221 | Add tags --count | [#233](https://github.com/CodewMilan/wmd/pull/233) | `7b3a747` | 1 | OK |
| FEAT-222 | Add search --first | [#234](https://github.com/CodewMilan/wmd/pull/234) | `d02e87f` | 1 | OK |
| FEAT-223 | Add timeline --last | [#235](https://github.com/CodewMilan/wmd/pull/235) | `98606b1` | 1 | OK |
| FEAT-224 | Add report --no-incidents | [#236](https://github.com/CodewMilan/wmd/pull/236) | `934def1` | 1 | OK |
| FEAT-225 | Add report --no-checklist | [#237](https://github.com/CodewMilan/wmd/pull/237) | `5b1038e` | 1 | OK |
| FEAT-226 | Add owner to status --json | [#238](https://github.com/CodewMilan/wmd/pull/238) | `b45fca7` | 1 | OK |
| FEAT-227 | Add stats --open | [#239](https://github.com/CodewMilan/wmd/pull/239) | `7e4e6c0` | 1 | OK |
| FEAT-228 | Add daily --last | [#240](https://github.com/CodewMilan/wmd/pull/240) | `6ee5a48` | 1 | OK |
| FEAT-229 | Add export --notes-only | [#241](https://github.com/CodewMilan/wmd/pull/241) | `dfaf652` | 1 | OK |
| FEAT-230 | Add incidents --latest | [#242](https://github.com/CodewMilan/wmd/pull/242) | `cea504d` | 1 | OK |
| FEAT-231 | Add links --first | [#243](https://github.com/CodewMilan/wmd/pull/243) | `f30b33a` | 1 | OK |
| FEAT-232 | Add today --last | [#244](https://github.com/CodewMilan/wmd/pull/244) | `c793fb1` | 1 | OK |

## Failed (4)
- **FEAT-018** Filter nightkit report with --since: PR gate not green: SonarQube PR #21 gate ERROR (failing: new_duplicated_lines_density=15.9)
- **FEAT-027** Add nightkit rm: PR gate not green: SonarQube PR #32 gate ERROR (failing: new_duplicated_lines_density=22.4)
- **FEAT-037** Add nightkit daily: PR gate not green: SonarQube PR #47 gate ERROR (failing: new_reliability_rating=4, new_duplicated_lines_density=27.1)
- **FEAT-058** Add nightkit handoff: tirion made no file changes to commit

## Watch on main
5 checks after the queue emptied, 2 found a problem.

## Needs you
- FEAT-018 did not ship. Sharpen the ticket or look at the last attempt branch.
- FEAT-027 did not ship. Sharpen the ticket or look at the last attempt branch.
- FEAT-037 did not ship. Sharpen the ticket or look at the last attempt branch.
- FEAT-058 did not ship. Sharpen the ticket or look at the last attempt branch.
- 2026-12-23T20:43:17+05:30: watch #4: main 49c666f · test suite passed · shipped acceptance FAILED · Sonar main gate OK · 11 open issues
- 2026-12-23T23:18:02+05:30: watch #5: main c793fb1 · test suite passed · shipped acceptance FAILED · Sonar main gate OK · 11 open issues

Built from `runs/run-20261223-1719/log.jsonl`.
