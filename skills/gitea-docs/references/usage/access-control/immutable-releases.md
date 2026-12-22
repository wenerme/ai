---
date: "2026-12-21T00:00:00+00:00"
---

# Immutable releases

Immutable releases lock once published, so a release always points to the same commit and serves the same files.

## Enabling

Check **Enable release immutability** under **Settings** > **Repository** > **Advanced Settings**, or set `immutable_releases` with `PATCH /api/v1/repos/{owner}/{repo}`. Pull mirrors don't support it.

Existing releases lock the next time they are saved as published. Drafts don't lock, and pushing a draft's tag no longer publishes it. Turning the setting off unlocks nothing.

## Locked releases

The tag name, target and assets of a locked release can't change, it can't go back to draft, and its tag can't be moved or deleted. Title, notes, prerelease and latest stay editable, and the release can still be deleted.

## Reserved tag names

Once a locked release is deleted, its tag can be deleted, but the name can never be used again for a tag, release or new branch in the repository. Renaming or transferring the repository keeps the reservations. Only deleting the repository frees them.
