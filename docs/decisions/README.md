# Decisions

One short file per decision: a choice between alternatives, with the
evidence behind it, that someone would otherwise re-argue or re-derive.
Decisions live here rather than in issues, so the tracker stays for work
and reports, and a decision doesn't sit open waiting for someone to
close it.

A decision note is not a design doc. Design docs describe how something
works. A decision note records what was chosen, what was rejected, and
the numbers that settled it.

## Writing one

Name it `YYYY-MM-DD-<slug>.md`, dated the day the decision was made, and
add it to the index below, newest first. Keep it short. Five minutes is
the target. Use the format in Bram's conventions
(`.claude/bram-reference/environment.md` §Decision notes).

**Superseding.** Don't rewrite an old note. Write a new one, and change
the old one's status line to `Status: superseded by <file> (YYYY-MM-DD)`.
The history of why is the point.

## Index

- [2026-12-14 — Declare's component story is the contract at the seam that ships, not a component layer inside the language](2026-12-14-contract-not-component.md)
