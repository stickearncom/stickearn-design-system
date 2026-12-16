# Security

## Report a problem

Do not open a public issue for a security problem.

Use GitHub private reporting: open the **Security** tab of this repository and choose **Report a vulnerability**. (A repository admin must turn on private vulnerability reporting once. See `docs/06-operate/REPOSITORY-SETUP.md`.)

Please include what you found, where, and how to reproduce it.

## What this repository is

A UI library: React components, design tokens and a Storybook. The built packages `@stickearn/ui` and `@stickearn/tokens` are published to **public npm**, and the source repository is public too, so anyone can read the code.

Because of that:

- Never put secrets, API URLs, internal host names, customer data or business logic in this repository.
- Sample data in stories and the playground must be fake.
- Everything committed here is visible to everyone, including the history.

## Supply chain rules

- Only the release workflow publishes, from `main`, with npm trusted publishing and no stored npm token. A reviewer approves each run (see `docs/05-release/RELEASING.md`).
- The npm organization requires two-factor authentication.
- The lockfile is committed. CI installs with `--frozen-lockfile`.
- Dependabot opens weekly update pull requests. Read the changelog before merging a major update.

## Supported versions

Only the latest published version of each package gets fixes while the version is `0.x`.
