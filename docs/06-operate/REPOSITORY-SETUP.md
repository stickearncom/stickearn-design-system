# Repository setup

One-time setup on GitHub, and what to turn on. Do this once, in this order. Only a repository admin can do it.

## 1. Create the repository and push

Create an empty repository, for example `stickearncom/stickearn-design-system`. No README, no `.gitignore`, no licence (they are already here). Then, from the project folder:

```bash
git init -b main
git add .
git commit -m "chore: initial import"
git remote add origin git@github.com:stickearncom/stickearn-design-system.git
git push -u origin main
```

If your organization or repository name is different, update these places: the URL in `.github/ISSUE_TEMPLATE/config.yml` and the `repository` field in the package files. The repository is public: nothing in it may be secret.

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
- Edit `.github/CODEOWNERS`: replace `OWNERS` with the team and remove the leading `# `. The tokens, `docs/02-design/brand/`, the component folder, `.changeset/` and `.github/` are the files that should need an owner.

## 5. Turn on the security features

*Settings → Advanced Security* (names change over time):

- [ ] **Private vulnerability reporting** (makes `SECURITY.md` work).
- [ ] **Dependabot alerts** and **Dependabot security updates**. Version updates are already configured in `.github/dependabot.yml`.
- [ ] **Secret scanning** and **push protection**, free on public repositories.

## 6. Deploy Storybook

**Status (2026-12-15): deployed.** The Pages project is `stickearn-storybook`. It is public on purpose and not behind Cloudflare Access. Crawlers are blocked by `apps/storybook/public/robots.txt`, the `_headers` file (`X-Robots-Tag`) and a robots meta tag in the preview head. Pull request previews are public as well, with the same noindex rules.

Use **Cloudflare Pages with its Git integration**. It needs no secret in GitHub.

1. Cloudflare dashboard → *Workers & Pages* → *Create* → *Pages* → connect the GitHub repository.
2. Build settings:
   - Build command: `pnpm install --frozen-lockfile && pnpm build:storybook`
   - Build output directory: `apps/storybook/storybook-static`
   - Environment variable: `NODE_VERSION` = `22`
   - If the build image uses another pnpm version than the one in `package.json` (11.25.0), set `PNPM_VERSION` and check the first build log. This step was not tested here.
3. Optional, not applied: *Zero Trust → Access → Applications → Add → Self-hosted*, use the Pages domain, and allow only your company e-mail domain. Free for fewer than 50 users. Preview deployments need the same policy, or they stay public. The team chose a public site with crawler blocking ([DECISIONS](../01-plan/DECISIONS.md#8-storybook-hosting)).

Limits (free plan): 500 builds a month, 20,000 files per site, 25 MiB per file. The current Storybook is about 400 files and 13 MB.

## 7. npm

Publishing uses npm trusted publishing, so no token is stored in GitHub ([RELEASING](../05-release/RELEASING.md#trusted-publishing)). One-time setup:

1. Create the `@stickearn` organization on npmjs.com and turn on required two-factor authentication. Keep the owner list short.
2. For each package, add a trusted publisher on npmjs.com: this GitHub repository and the workflow file `release.yml`.
3. In GitHub: *Settings → Environments → New environment* named `npm-release`. Turn on **Required reviewers** and limit deployment to the `main` branch.
4. *Settings → Secrets and variables → Actions → Variables*: set `RELEASE_ENABLED` to `true`. This is the last step. Do not change it without a decision from the owners.

## 8. Repository settings worth changing

- *General → Pull Requests*: allow **squash merging** only, and use the pull request title as the commit message. The release notes read better.
- *General → Automatically delete head branches*: on.
- Add the topics `design-system`, `react`, `storybook`, `tailwindcss`.
