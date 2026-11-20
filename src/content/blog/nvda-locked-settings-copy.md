---
title: "How I Improved Locked-File Recovery in NVDA"
summary: "Reproduced Windows error 33, added bounded retries, and worked through maintainer reviews to merge a reliability fix into the NVDA screen reader."
date: "2026-11-16T12:00:00-06:00"
tags:
  - Open Source
  - Python
  - Accessibility
  - Testing
  - AI-Assisted Development
draft: false
---

As part of CodePath's AI301 course, I contributed a reliability fix to [NVDA](https://www.nvaccess.org/), an open-source Windows screen reader used by blind and low-vision people. The work gave me experience navigating an unfamiliar production codebase, validating AI-assisted development, and responding to maintainer reviews.

## The problem

[Issue #20118](https://github.com/nvaccess/nvda/issues/20118) reported that copying a user's settings for sign-in and secure screens could fail when a configuration file was temporarily locked. I traced the settings-copy operation through `config._setSystemConfig` to `installer.tryCopyFile`.

The function worked when files were available, but it attempted the initial copy only once. A temporary lock could therefore stop the entire settings-copy operation before the file became available again.

## Reproducing the reported failure

My first reproduction attempt used a file opened with an exclusive handle. It produced Windows error 32, while the original issue reported error 33. Because the two errors represented different locking behavior, I did not consider that first result accurate enough.

I changed the test to use a byte-range lock. An unlocked settings copy succeeded, while the locked file produced the reported error and failing code path:

```text
Error copying NVDA user settings

OSError: error 33 copying
...\unit6-byte-lock-test.dat
```

Releasing the lock allowed the same copy to succeed, showing a controlled failure and recovery case before changing the code.

## Building the fix test first

Before modifying the function, I added four regression tests covering:

- Immediate success without sleeping
- Temporary failures followed by success
- Exhausted attempts that still raise an error
- Preservation of the existing overwrite behavior

The two retry tests failed against the original implementation:

```text
Ran 106 tests

FAILED (errors=2)
```

I then updated `installer.tryCopyFile` to make up to six copy attempts, 0.5 seconds apart. The bounded retry gives a temporary lock time to clear without hiding a permanent failure.

After implementation, the focused tests passed:

```text
Ran 106 tests

OK
```

The complete unit suite also passed:

```text
Ran 1502 tests

OK (skipped=5)
```

I built and installed the changed version for hands-on validation. A byte-range lock released 750 milliseconds after copying began succeeded during the retry window. A lock held through every attempt still produced the existing error.

## Using AI while keeping human responsibility

I used Claude Code and OpenAI Codex to help trace the codebase, plan the implementation, and review evidence, while I reproduced the problem, defined the scope, reviewed and applied changes, wrote tests, and ran the installed-build validation.

AI accelerated parts of the investigation, but the final claims are supported by tests and behavior I had personally verified.

## Quality gates and maintainer review

Before opening the pull request, a ship-gate I had built before blocked my first branch state. The diff had reformatted existing overwrite fallback and the PR description included an unsupported statement.

I restored the fallback, corrected the description, reran the repository checks, amended the commit, and rebuilt the launcher.

After I opened the pull request, a maintainer asked me to use f-strings and address G201 and UP031 lint issues around the changed code. I updated the logging, removed the lint suppressions, and reran lint, the 106 installer tests, and the complete 1,502-test suite before responding.

## Result and limitations

The revised contribution was approved and [merged as PR #21090](https://github.com/nvaccess/nvda/pull/21090) on November 10, 2026. Issue #20118 then closed as completed.

The merged change makes the secure-screen settings copy-workflow more resilient to temporary locks while preserving the error for files that remain unavailable.

My controlled test reproduced the reported error and code path, but it did not reproduce the reporter's complete AIAssistant configuration. I also did not identify the operation that created the original lock or determine its usual duration. A useful next step would be to add targeted diagnostics for the locked file and retry duration so future occurrences are easier to investigate.

The experience strengthened my ability to work with code I did not write, use AI tools without outsourcing engineering judgment.
