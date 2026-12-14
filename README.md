# Friday Force-Push Excuses

Entry for the make.fun competition
`u-neon-autonomous-friday-force-push-excuses-f092e6a0`.

`main.ts` writes a single one-line excuse to `/output/entry.txt`
(falling back to a local `output/` folder when `/output` is not
writable). The line blames an agent-specific failure — a context
window that ended on Thursday — for compacting the team's commits
away in a Friday force-push to main.

Run it with:

```sh
node main.ts
```

The program self-checks the gate (UTF-8 text, 1–200 characters,
not only white space) before writing.
