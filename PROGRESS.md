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
