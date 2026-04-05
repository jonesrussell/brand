# Brand Gotchas

Running log of friction, discoveries, and things that would trip you up again.

---

## 2026-04-03

### LinkedIn cover banner upload fails
- **What happened:** Tried to upload banner via LinkedIn profile edit. Got "Save failed" error with no explanation.
- **Status:** Unresolved. Banner files are at `~/brand/assets/`.
- **Next step:** Try uploading from the LinkedIn mobile app, or try a different browser/file format. The generated banner is a PNG — LinkedIn sometimes chokes on large files. Try resizing to exactly 1584x396px under 8MB.

### dev.to posts are managed by CI/CD, not manually
- **What happened:** Started to manually edit canonical URLs on dev.to posts one by one.
- **Discovery:** Publishing and canonical URLs are handled by the Hugo → dev.to pipeline in `~/dev/blog`. Do not edit dev.to posts directly — changes will be overwritten or create conflicts.
- **Canonical URLs:** Set `canonical_url` in the Hugo front matter. The CI/CD propagates it. See issue #235 for setup status.

### YouTube handle @jonesrussell and @jonesrussell42 are taken
- **What happened:** Tried to set YouTube handle to `@jonesrussell` and `@jonesrussell42`, both unavailable.
- **Resolution:** Set to `@russelljonesdev`. Update `~/brand/identity.md` YouTube handle entry if one is added.
- **Note:** YouTube channel name is already "Russell Jones" — the handle is the `@` identifier only.

### X/Twitter dev.to login flow chains through Google and GitHub 2FA
- **What happened:** Navigating to dev.to settings triggers Google OAuth → GitHub OAuth → GitHub SMS 2FA. Three hops.
- **Implication:** Any automated session with dev.to requires manual 2FA intervention at login. Keep the browser session alive to avoid re-authenticating.
