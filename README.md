# Boil

> **Status: archived.** Boil was a side project built from 2020 to 2023. It is no longer maintained and is kept here, read only, as a portfolio piece. The last release was [2.2.0](CHANGELOG.md) in May 2022.

Boil is a command line tool for saving, syncing and sharing boilerplate for npm projects. You describe a `package.json` once, save it as a named **Plate**, and start new projects from it. With an account, Plates synced through a hosted API so you could use them on any machine or share them with other people.

- **Language:** TypeScript, bundled by Rollup into a single Node executable
- **Libraries:** yargs (commands), inquirer (prompts), axios (API client), joi (validation), fs-extra (storage)
- **Releases:** semantic-release on GitLab CI, with versions and changelog generated from commit messages
- **Package:** [`@jonoaugustine/boil`](https://www.npmjs.com/package/@jonoaugustine/boil)

## Example

This is output from a build of this repo, with an account already saved locally.

Generate a template, prefilled with your saved defaults:

```console
$ boil template
Template file created at .template.boil.json
```

Edit it, then turn it into a Plate:

```console
$ boil read
? Plate name starter
? Tags (separate by comma ',') node, cli
? Make plate public No
? Delete template file Yes
New plate added!
```

Pick a Plate and create a project from it:

```console
$ boil a
? plate: starter
Created new project with plate "starter" at starter
```

The result is a `starter/` folder with a `package.json` and an `index.js` entry file.

## Commands

| Command | What it did |
| --- | --- |
| `boil template` | Write `.template.boil.json`, a `package.json` stub merged with your defaults |
| `boil read [file]` | Turn a template into a Plate and save it locally |
| `boil a [plate] [folder]` | Create a project from a local Plate, or from `name@user` through the API |
| `boil defaults [--set]` | Show your default template, or upload a new one |
| `boil signup`, `boil login` | Create an account or log in |
| `boil push [plate]` | Upload or update a Plate |
| `boil pull <plate> [user]` | Download a Plate, yours or another user's |

## How it worked

```mermaid
flowchart LR
  user([Terminal]) --> commands[src/commands]
  commands --> files[src/files]
  commands --> api[src/api]
  files --> json[(Local JSON files)]
  api --> server[(Boil API)]
  models[src/models] -.-> commands
```

- **`src/commands`** has one module per command; each defines its arguments and handler.
- **`src/files`** reads and writes the local store: `user.boil.json`, `creds.boil.json` and `plates.boil.json`.
- **`src/api`** is the HTTP client for users and Plates. The server was a separate project and is not in this repo.
- **`src/models`** holds the types and joi schemas. A Plate is a name, tags, a visibility flag, a `package.json` body and an optional tree of files and folders.

## Known limitations

The code is preserved as it was, including these issues:

- Account and sync features depend on the hosted Boil API. It still responded in December 2026, but it is not maintained and may go away.
- `template` and `read` fail unless account data is already saved locally.
- `boil a <plate>` fails for a local Plate given by name; choosing one from the `boil a` list works.
- `boil a` writes the whole Plate into the new `package.json` instead of only its package fields.
- Credentials are stored in plain text and sent with each API request. Do not use a real password.
- Dependencies are from 2022 and have not been updated since.

For the same job today, look at [giget](https://github.com/unjs/giget), [degit](https://github.com/Rich-Harris/degit) or [GitHub template repositories](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-template-repository).

## Building from source

```console
$ npm install --ignore-scripts --legacy-peer-deps
$ npm run build
$ node exec.js --help
```

## License

[GPL 3.0](LICENSE)
