# Deploy & Working Workflow

## Golden rule
**Confirm before deploying.** Branch → push → preview → verify → share with Ari → wait for explicit approval → merge to `main`.

## Accounts
- GitHub: `thepractiseground`, repo `thepractiseground/the-practise-ground`. Local origin: `git@github.com-tpg:thepractiseground/the-practise-ground.git` (SSH key `~/.ssh/tpg_key`; `ssh -T git@github.com-tpg` should greet `thepractiseground`).
- Vercel team: `thepractisegrounds-projects`. Ari must be signed in (as TPG) in Chrome to open previews (SSO-protected).
- Other projects (Packsmartapp, careertalks, aithinktank) use different accounts. Before any push, check `git remote -v` and the Terminal's current directory is the TPG repo.
- Vercel MCP is authorised for packsmartapp only ("Team not found" for TPG). Don't use it. Use GitHub Deployments instead.
- GA4 in Chrome defaults to the PackSmart property; switch to account TPG → property "The Practise Ground".

## Standard procedure
1. Make changes in a staging folder `_letterpack_build/uploadNN/` (next unused number) with a `push.sh`. Sandbox git push does not work; **Ari runs `bash …/uploadNN/push.sh` in Terminal** (he must be in/able to reach the TPG repo).
2. `push.sh` template:
```bash
cd "/Users/swarnaliroychowdhury/Desktop/The Practice Ground/the-practise-ground" || exit 1
S="/Users/swarnaliroychowdhury/Desktop/The Practice Ground/_letterpack_build/uploadNN"
rm -f .git/index.lock
git checkout -- . ; git checkout main && git pull --ff-only || exit 1
git checkout -b <branch> || exit 1
cp "$S/file" path/in/repo
git add <explicit paths only>
git status -sb | grep -v " 2"
git commit -m "<message>" && git push -u origin <branch>
```
3. Find the preview URL on `https://github.com/thepractiseground/the-practise-ground/deployments/Preview` (Chrome JS: `[...document.querySelectorAll('a')].filter(a=>/vercel\.app/.test(a.href))`). Verify, share link and screenshots with Ari.
4. After approval, Ari runs:
`git checkout main && git pull --ff-only && git merge --ff-only <branch> && git push origin main`
5. Production deploy takes 4+ minutes (lag, then switch). Verify on www with `fetch(url+'?cb='+Date.now(),{cache:'no-store'})`. `postmerge` shell helper exists on Ari's Mac to sync after merges.
6. Once the change is live, ping IndexNow (Bing, Yandex, etc.) for the changed pages only: `node scripts/indexnow.mjs <path prefix> [...]`, e.g. `quiz/maths-higher` or `blog/some-slug`. Add `--dry` to list the URLs without sending. URLs come from the live sitemaps; the key file is `public/476ef707ac61c583e178fe2f20d453c4.txt` (public by design; do not delete).

## Type-check without a full build
Copy `src` + configs to `/tmp/tc` (exclude node_modules/.git/.next/public, delete " 2" files, symlink node_modules) and run `node_modules/.bin/tsc --noEmit -p .`.

## Gotchas
- Sandbox can't overwrite some existing files (permission denied) and leaves stale `.git/index.lock` → `rm -f`.
- Never `git add .`/`-A` (stray " 2" files).
- Terminal output filters block header/cookie/query-string dumps — print booleans/short fields.
- Chrome tab group IDs change; call `tabs_context_mcp` (createIfEmpty) to get a valid tab.
- Quiz data PRs trigger the CI QA script; fix failures, don't bypass.
