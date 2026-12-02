# Repository scope
- This is a portable documentation library, not a skill installer or router.
- Keep the guide in Korean. Preserve upstream attribution, captured versions, invocation boundaries and honest verification limits.
- Never commit device paths, credentials, private project material, raw session logs or installed skill bodies. Publish only sanitized documentation and selected evidence.
- `index.html` is the editable, self-contained browser source. `docs/library.md` is its text companion. Existing device originals are outside this repository and must stay unchanged.
- Verify with `python3 -B tools/verify.py`. Optional browser checks: `npm ci` then `npm run verify:browser`; on Linux first prepare Chromium with Playwright's documented OS requirements.
- Record results under evidence with platform and scope; Windows tests are not native Ubuntu runtime proof.
- Commits and pushes require task authorization. GitHub Pages serves `index.html` from the root of `main`; do not change Pages settings or visibility implicitly.
