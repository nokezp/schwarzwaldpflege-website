# Local setup

Use Node 22 LTS (at least 22.12) and Corepack/Yarn.

```sh
nvm use
corepack enable
yarn install
yarn check
yarn dev
```

The initial foundation does not contain a generated lockfile. Generate yarn.lock using Yarn, review and commit it before enabling immutable CI installs. Exact tooling versions are initial candidates and must be checked against the registry and tested before merging. Do not treat the foundation as a tested release.

The only page is a noindex build placeholder. No production deployment is configured.
