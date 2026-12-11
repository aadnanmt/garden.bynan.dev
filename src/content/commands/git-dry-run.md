---
title: "Git dry run"
description: "Preview what a command will do before actually executing it"
category: "Git"
tags: ["git", "safety", "cli"]
---

Sometime you want to see what a command will do without actually doing it. `git push --dry-run` previews the push instead of executing it

## Basic usage

```bash
git push --dry-run
```

You know what will happen before you push your local commit. Example:
![Git Push Dry Run](https://cdn.bynan.dev/v1/garden/commands/git-dry-run/git-push-dry-run.gif)

The dry-run output shows exactly what a real push would transfer, but no objects are sent:

```bash
To https://github.com/aadnanmt/root.nanoolabs.dev.git
 + 005d4bd...b356074 main -> main (forced update)
To https://codeberg.org/aadnanmt/root.nanoolabs.dev.git
 + 005d4bd...b356074 main -> main (forced update)
```

Compare with a real push, which actually uploads the objects:

![Git Push without flag dry run](https://cdn.bynan.dev/v1/garden/commands/git-dry-run/git-push.gif)

The only difference: dry-run stops before transfer. Nothing is sent.

## Break down the command

1. `git push` : push commits to remote
2. `--dry-run` : simulate the push and show what would happen

## Works with other commands too

```bash
git fetch --dry-run
git clean -n   # -n is the dry-run shorthand
git rm -n
```

### `git fetch --dry-run`

Preview what `git fetch` would download without actually downloading:

![Git Fetch Dry Run](https://cdn.bynan.dev/v1/garden/commands/git-dry-run/git-fetch-dry-run.gif)

Not every subcommand supportts it. `git merge`, `git rebase`, and `git stash` have no `--dry-run` flag and will error out

Use `--dry-run` whenever you're unsure about a command. It is safe.
