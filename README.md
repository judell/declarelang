# judell/declarelang (staging fork)

This repository is a fork of [davidtemkin/declarelang](https://github.com/davidtemkin/declarelang) that exists solely as a testing and staging ground for apps built on Declare, including:

- [judell/cognitive-tours](https://github.com/judell/cognitive-tours)
- [judell/bram-studio](https://github.com/judell/bram-studio)

For Declare itself — the language, documentation, and live demos — see upstream [davidtemkin/declarelang](https://github.com/davidtemkin/declarelang) and [davidtemkin.github.io/declarelang](https://davidtemkin.github.io/declarelang/).

## Work in flight

Our active branches, upstream pull requests, issues, worktrees, and downstream app pins are tracked in the **[work in flight map](https://judell.github.io/cognitive-tours/?repo=judell/declarelang&branch=studio-fixes&map=workspace)** (source: [maps/workspace/d-map.json](maps/workspace/d-map.json)).

- **`studio-fixes`** is the local staging branch that downstream checkouts build against (`DECLARE_HOME=../declarelang`), carrying upstream `main` plus fixes awaiting upstream merge and fork-only experiments (such as `apps/explainers/toolkit/`).
- Verified fixes are offered upstream to `davidtemkin/declarelang` as focused PRs off upstream `main` (for example [#44](https://github.com/davidtemkin/declarelang/pull/44), [#46](https://github.com/davidtemkin/declarelang/pull/46), and [#48](https://github.com/davidtemkin/declarelang/pull/48)).
- To view or edit the interactive map locally with Cognitive Tours:

```bash
node ../cognitive-tours/server.mjs --map ../declarelang/maps/workspace --port 8200
```

Then open `http://127.0.0.1:8200/declare/?map=workspace`.

<details>
<summary>Local setup</summary>

<!-- generated:setup-commands -->
```bash
git clone https://github.com/davidtemkin/declarelang.git && cd declarelang
```
Get the repository.

```bash
npm install
```
Install the toolchain's dependencies (TypeScript, esbuild, and the Chrome driver the checking tools run on). The clone ships prebuilt — no build step before first run. pnpm works too — the repo pre-approves esbuild's install script.

```bash
npm start
```
Start the dev server. It prints its address — http://127.0.0.1:8200/ unless that port is taken, in which case it says so and names the next (`PORT=8201 npm start`). Browse to any .declare file's URL under it and the server compiles and returns the running app.

Write a program to my-apps/hello.declare and browse to it under the server's address — http://127.0.0.1:8200/my-apps/hello.declare on the default port. The program URL is the app's address.
<!-- /generated:setup-commands -->

</details>
