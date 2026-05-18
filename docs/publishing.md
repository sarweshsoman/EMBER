# Publishing `@sssoman/ember` to npm

This package is scoped to the **sssoman** npm organization. Scoped packages are private by default unless you set `publishConfig.access` to `"public"` (already configured in `package.json`).

## Prerequisites

1. An npm account linked to your profile: [npmjs.com/settings/sarweshsoman/profile](https://www.npmjs.com/settings/sarweshsoman/profile)
2. Membership in the **sssoman** org with permission to publish packages
3. Node.js 20+ and pnpm installed locally

## One-time setup

### 1. Log in to npm

```bash
npm login
```

Verify:

```bash
npm whoami
```

### 2. Confirm org access

```bash
npm org ls sssoman
```

You should see your username with a role that can publish (e.g. `owner` or `developer`).

If the org does not list you, an org owner must invite you under **Organization → Members** on npm.

## Dry run (recommended before first publish)

From the repo root:

```bash
pnpm install
pnpm run pack:check
```

This builds `dist/` and shows exactly which files would be included in the tarball (`dist/` + `README.md` per `package.json` `files`).

You can also inspect a real tarball without publishing:

```bash
npm pack
# creates sssoman-ember-0.1.0.tgz — unzip and inspect contents
```

## Publish

```bash
pnpm run typecheck
npm publish
```

`prepublishOnly` runs `typecheck` and `build` automatically before upload.

First publish URL (after success):

https://www.npmjs.com/package/@sssoman/ember

## Install (for you or others)

```bash
pnpm add @sssoman/ember zod
# or
npm install @sssoman/ember zod
```

## Version bumps

For each release:

```bash
npm version patch   # 0.1.0 → 0.1.1
# or: minor | major
npm publish
git push && git push --tags   # if you use git tags for releases
```

## Troubleshooting

| Error | Fix |
|-------|-----|
| `402 Payment Required` / must pay for private scoped package | Use `publishConfig.access: "public"` or `npm publish --access public` |
| `403 Forbidden` | Not a member of `sssoman`, or lacking publish rights |
| `403 Package name too similar` | Name taken; pick another (e.g. `@sssoman/hearth-ember`) |
| Empty package / missing types | Run `pnpm run build` so `dist/` exists before publish |

## Two-factor authentication

If 2FA is enabled on npm, use an OTP when prompted, or configure an [access token](https://www.npmjs.com/settings/sarweshsoman/tokens) with **Automation** or **Publish** scope:

```bash
npm config set //registry.npmjs.org/:_authToken=YOUR_TOKEN
```

Never commit tokens to the repository.
