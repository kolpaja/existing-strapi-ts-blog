---
name: commit
description: Stage and commit the changes just discussed in the conversation, following repo conventions. Use when the user says "commit" or asks to commit current work.
---

# commit

When invoked, don't ask what to stage or what the message should say.

1. Run `git status` and `git diff` yourself to see what changed.
2. Stage only the files relevant to the work just discussed — never `git add -A` or `git add .`.
3. Check staged content for anything that looks like a secret (API keys, tokens, credentials). If found, stop and warn the user instead of committing.
4. Write a commit message that follows the repo's existing `git log` style — favor explaining _why_ over _what_.
5. Create the commit using a heredoc, and include a `Co-Authored-By` trailer.
6. Do not push. A commit request never implies a push, push only when it is asked to push.
