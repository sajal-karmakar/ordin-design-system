# Ordin – Progress

## Day 1 | 18 Dec 2026 | Guide 1
Done:
- Checked git (2.53) and node (v24.14)
- Ran git status, git remote -v, npm run storybook. All work.
- Repo is on main, clean, up to date.
- Storybook v11 runs. 1 component: Button (Docs + 7 stories).

Learned:
- origin = short name for my GitHub repo link
- Only committed + pushed work reaches GitHub
- "up to date" is based on the last sync with GitHub

Stuck on:
- Hover broken on Outline and Secondary buttons
- variant type is plain string
- Warning: no .mdx files found

Next:
- Day 2: explain each folder, edit README, commit and push

Weak topics (Revision 1 | 18 Dec | Score 1.5/5):
- add → commit → push (order and what each does)
- Why git fetch is needed before git status
- Union type: what it is and why
- Undo a wrong commit before push: git reset HEAD~1

## Day 2 | 18 Dec 2026 | Guide 1
Done:
- Opened every folder and wrote one line about each
- Added About and Project structure to README
- git add -> git commit -> git push. Commit 733a08a is live on GitHub.

Learned:
- add = choose files for the next commit (staging)
- commit = save point, only on my computer
- push = send commits to GitHub
- package-lock.json keeps exact versions; .gitignore keeps node_modules off GitHub
- `<file>` and "message" are placeholders. Replace them, don't type them.
- The .mdx warning comes from Storybook looking for .mdx files in src/

Stuck on:
- Placeholders in commands (twice)
- Finding the backtick key

Revision 19 Dec: 3/4
Weak: real filename/message inside commands (placeholders, 3rd time); .gitignore = "don't send" list; add = choose, commit = save point

Next:
- Day 3: practise status, add, commit, push, pull, log
- Later: clean the old Vite text at the top of README

## Day 3 | 19 Dec 2026 | Guide 1

Done:
- Fixed PROGRESS.md formatting on GitHub website and committed there
- git restore PROGRESS.md to drop local changes, then git pull (fast-forward)
- Added day 2 revision notes: add → commit → push, commit fd6ba71
- Read git log --oneline

Learned:
- pull = bring GitHub changes to my computer; push = send mine to GitHub
- Blank line needed after a list, or the next line joins the last bullet
- `<...>` in Markdown hides text; wrap it in backticks
- Green bar in VS Code = uncommitted change
- "ahead by 1 commit" = committed but not pushed
- git restore deletes uncommitted changes forever, so save them first

Stuck on:
- git restore <file>: needed the answer (placeholder, 4th time)
- Why status said "up to date": forgot git fetch (2nd time)
- Typo: got instead of git

- Revision 19 Dec: 1.5/2
- Revision 20 Dec: 3.5/5
- Weak: git restore README.md (real filename, 5th time); green bar goes away on commit, not push

Next:
- Day 4: create a branch, make a change, merge it
- Start with: what does git fetch do?

## Day 4 | 20 Dec 2026 | Guide 1

Done:
- Created branch docs-branch-practice with git switch -c
- Added "Git branches" section to README, commit 30fcf05
- Switched to main: section was not there (commit was only in the branch)
- Merged the branch into main (fast-forward), pushed, deleted the branch

Learned:
- Branch = safe place to test; main does not change
- Merge from the branch that receives the work (I stay on main)
- Fast-forward = main had no new commits, so Git just moved main forward
- If both branches have new commits, Git makes a merge commit
- LF/CRLF warning is not an error

Stuck on:
- git merge: needed a hint
- Fast-forward: did not know when it fails
- Sent screenshots before pressing Enter (3 times)
- First README text was too thin ("New branch")

- Revision 20 Dec: 1.5/2
- Revision 20 Dec (2): 4/5
- Weak: reading log: no "Merge branch" commit = fast-forward

Next: 
- Day 5 – pull request on GitHub

## Day 5 | 20 Dec 2026 | Guide 1

Done:
- Created branch docs/pr-practice, added "Pull requests" section to README
- First push of new branch: git push -u origin docs/pr-practice
- Opened PR #1 with What/Why description
- Reviewed in Files changed: 2 line comments + summary, submitted review
- Fixed review feedback in the same branch (commit 5187bf2), PR updated itself
- Merged with "Create a merge commit", deleted branch on GitHub and locally
- Cleaned old remote branch name with git fetch --prune

Learned:
- PR = ask reviewers to check a branch before it goes into main
- New branch needs -u origin <branch> on first push (sets upstream)
- Review happens line by line in Files changed; "Start a review" groups comments
- Can't approve my own PR
- Fix feedback by pushing to the same branch; old comments become "Outdated"
- GitHub "Create a merge commit" always makes a merge commit, even if fast-forward was possible
- Local pull can still be fast-forward (my main had no new commits)

Stuck on:
- Ran -u alone (it is an option, needs git push before it)
- Review summary: did not know what to write
- First README text and review comment were unclear, needed 2-3 rewrites

- Revision 20 Dec: 1.75/2
- Weak: old comments are not deleted, they become Outdated
- Revision 20 Dec (2): 4.25/5
- Weak: fix PR feedback = commit + push to same branch; branch exists only if in git branch -a list (not commit message); typo in commit message (3rd time)

Next:
- Day 6 – break something in a practice branch, undo with git restore and git revert

## Day 6 | 21 Dec 2026 | Guide 1

Done:
- Created branch practice/undo
- Test A: added a dummy line, undid it with git restore README.md
- Test B: staged a change, unstaged with git restore --staged, then discarded with git restore
- Test C: committed and pushed a wrong line (b345e9d), undid it with git revert (844357a), pushed again
- Closed the Vim editor with Esc, :wq, Enter

Learned:
- git restore <file> = discard unstaged changes (cannot get them back)
- git restore --staged <file> = only unstage, the change stays in the file
- git revert <hash> = new commit that does the opposite; old commit stays in history
- Revert is safe after push: history is not rewritten, so teammates' copies still match
- Revert stats are the exact mirror of the original (3+/1- became 1+/3-)
- git status tells me the next command; read it first

Stuck on:
- Ran git restore with the branch name instead of the file name
- Did not know why revert is safe after push

- Revision 21 Dec: 1.5/2
- Weak: "why revert is safe" missing; misread the question; did not open README to verify the revert

Next:
- Day 7: Guide 1 pass test (full flow without help)

## Day 7 | 22 Dec 2026 | Guide 1

Done:
- Did the full flow on practice/pass-test: branch, commit, push, restore, revert, PR, merge, pull
- Reverted a pushed wrong line (9ad9bde) with 1994df1
- Merged the PR (8bd601b) and updated local main

Learned:
- First push of a new branch needs git push -u origin <branch>; -u links it to GitHub
- A branch is only a name for a commit, so I can restore a deleted branch from its hash
- git reset --hard can permanently delete uncommitted work

Stuck on:
- First push failed; I merged locally instead of reading the error
- Used my notes and Google

- Revision 22 Dec: recall 3/3, final questions 2/2
- Result: not passed yet (used help)

Next:
- Day 8: 15-minute retest without help, then Guide 2