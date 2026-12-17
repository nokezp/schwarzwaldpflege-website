# Local setup

Use Node 26.15.0 LTS and Yarn 4.19.0. Node 26 does not bundle Corepack; install Corepack separately if unavailable.

```sh
nvm use
npm install --global corepack
corepack enable
yarn install
yarn check
yarn dev
```

The initial foundation does not contain a generated lockfile. Generate yarn.lock using Yarn, review and commit it before enabling immutable CI installs. Exact tooling versions are initial candidates and must be checked against the registry and tested before merging. Do not treat the foundation as a tested release.

The only page is a noindex build placeholder. No production deployment is configured.
