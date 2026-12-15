# Repository setup

One-time setup on GitHub, and what to turn on. Do this once, in this order. Only a repository admin can do it.

## 1. Create the repository and push

Create an empty **private** repository, for example `stickearncom/stickearn-design-system`. No README, no `.gitignore`, no licence (they are already here). Then, from the project folder:

```bash
git init -b main
git add .
git commit -m "chore: initial import"
git remote add origin git@github.com:stickearncom/stickearn-design-system.git
git push -u origin main
```

If your organization or repository name is different, update these places: the URL in `.github/ISSUE_TEMPLATE/config.yml` and, in Phase 2, the `repository` field in the package files.

## 2. Check that CI runs

Open the **Actions** tab. The `CI` workflow (lint, typecheck, build) should pass on the first push. The build uploads the static Storybook as an artifact for 14 days.

## 3. Protect `main`

*Settings → Rules → Rulesets → New branch ruleset*, target `main`:

- [ ] **Require a pull request before merging**, with at least **1 approval**.
- [ ] **Dismiss stale approvals** when new commits are pushed.
- [ ] **Require status checks to pass**: `Lint, typecheck, build`. (The check appears after CI has run once.)
- [ ] **Require review from Code Owners** (after step 4).
- [ ] **Block force pushes** and **restrict deletions**.
- [ ] **Require linear history** (optional, keeps the log clean).
- [ ] Bypass list: empty, or repository admins only.

This is what keeps "not everyone can push or merge" true. The package will be public, the repository is not, and nobody should be able to change what gets published without a reviewer.

## 4. People and code owners

- Create a team, for example `design-system-owners`, with 2 to 4 senior frontend engineers.
- Give frontend engineers **Write** access. Give POs, PMs and designers **Read** access.
- Edit `.github/CODEOWNERS`: replace `OWNERS` with the team and remove the leading `# `. The tokens, `docs/brand/`, the component folder, `.changeset/` and `.github/` are the files that should need an owner.

## 5. Turn on the security features

*Settings → Advanced Security* (names change over time):

- [ ] **Private vulnerability reporting** (makes `SECURITY.md` work).
- [ ] **Dependabot alerts** and **Dependabot security updates**. Version updates are already configured in `.github/dependabot.yml`.
- [ ] **Secret scanning** and **push protection**, if your GitHub plan includes them for private repositories.

## 6. Deploy Storybook (Phase 2)

**Status (2026-12-15): deployed.** The Pages project is `stickearn-storybook`. It is public on purpose and not behind Cloudflare Access. Crawlers are blocked by `apps/storybook/public/robots.txt`, the `_headers` file (`X-Robots-Tag`) and a robots meta tag in the preview head. Pull request previews are public as well, with the same noindex rules.

Use **Cloudflare Pages with its Git integration**. It needs no secret in GitHub.

1. Cloudflare dashboard → *Workers & Pages* → *Create* → *Pages* → connect the GitHub repository.
2. Build settings:
   - Build command: `pnpm install --frozen-lockfile && pnpm build:storybook`
   - Build output directory: `apps/storybook/storybook-static`
   - Environment variable: `NODE_VERSION` = `22`
   - If the build image uses another pnpm version than the one in `package.json` (11.25.0), set `PNPM_VERSION` and check the first build log. This step was not tested here.
3. Protect it: *Zero Trust → Access → Applications → Add → Self-hosted*, use the Pages domain, and allow only your company e-mail domain. Free for fewer than 50 users.
4. Preview deployments for pull requests also need the Access policy, or they stay public. *Not applied: the team chose a public site with crawler blocking.*

Limits (free plan): 500 builds a month, 20,000 files per site, 25 MiB per file. The current Storybook is about 400 files and 13 MB.

## 7. npm (Phase 2, not before)

Follow the checklist in [RELEASING.md](RELEASING.md). Short version: create the `@stickearn` organization, turn on two-factor authentication, add the automation token as the `NPM_TOKEN` secret of the `npm-release` environment, then set `RELEASE_ENABLED` to `true`.

## 8. Repository settings worth changing

- *General → Pull Requests*: allow **squash merging** only, and use the pull request title as the commit message. The release notes read better.
- *General → Automatically delete head branches*: on.
- Add the topics `design-system`, `react`, `storybook`, `tailwindcss`.
