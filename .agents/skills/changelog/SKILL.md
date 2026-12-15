---
name: changelog
description: Use after every change to app code, tests or config in this repo (feature, fix, refactor, behaviour change). Records the change in CHANGELOG.md, bumps the patch or minor version in pubspec.yaml per SemVer, and notifies the user.
---

# Changelog + automatic version bump

Run this once the change is done, before wrapping up the turn. Skip it only for changes that do not affect the app (pure docs, CI, agent config).

## 1. Pick and apply the version bump

The version lives in `package.json` and `manifest.json` as `version: X.Y.Z+N`. Pick the level per SemVer 2.0.0:

| Level               | When (SemVer 2.0.0)                                                                                 | Example                            |
| ------------------- | --------------------------------------------------------------------------------------------------- | ---------------------------------- |
| **MAJOR** `X+1.0.0` | Breaking: data/DB migration that old versions can't read, removed feature, incompatible sync format | rare — ask the user before bumping |
| **MINOR** `X.Y+1.0` | New backward-compatible functionality: `Added`, or a `Changed` that adds behaviour                  | new buttons, new setting           |
| **PATCH** `X.Y.Z+1` | Backward-compatible bug fixes only: `Fixed`, `Security`, internal refactor                          | crash fix, wrong UI state          |

The highest level present wins. Build number `+N` always goes up by 1.
For **PATCH** and **MINOR**, update `version:` in `pubspec.yaml` automatically.

## 2. Write the CHANGELOG.md entry

- Put the entry at the top, right after the `---` line, under `## [X.Y.Z] - YYYY-MM-DD` using the new version and today's date (if there is an existing `## [Unreleased]` heading, rename it to the new version and date).
- Group under Keep a Changelog sections: `### Added`, `### Changed`, `### Fixed`, `### Removed`, `### Security`.
- Follow the existing style: `- **Short Title** (`changed/file.dart`, `test/file_test.dart`): what was wrong or missing, what it does now, user-visible effect.`
- Do not touch older released `## [X.Y.Z]` sections.

## 3. Notify the user

In the wrap-up, explicitly tell the user the version you bumped to and why, e.g. `"Changelog updated. Bumped version: PATCH 3.7.2+120 → 3.7.3+121 (only fixes)."`
