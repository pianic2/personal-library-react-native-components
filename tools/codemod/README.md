# Texo import migration

Use the standalone CLI to rewrite `@personal-library/react-native-components` imports to
`@theopificium/texo`. Existing public subpaths are preserved: for example,
`@personal-library/react-native-components/theme` becomes `@theopificium/texo/theme`.
This tool never migrates in the opposite direction with its shipped mapping. It does not
install Texo or change manifest dependencies, aliases or app configuration.

After the CLI is published, run from your app:

```sh
npx @theopificium/texo-migrate --dry-run src
npx @theopificium/texo-migrate --write src
npx @theopificium/texo-migrate --check src
```

The default is a dry run. Review the diff, switch the app's dependency to Texo per the
[migration guide](../../docs/migration-to-texo.md), and run the project's typecheck and tests.
A second application should report no changes. `--check` returns 1 if any imports still need
migration; read or write failures also return 1, and invalid arguments return 2.

To test the package before publication, from the library checkout:

```sh
npm pack ./tools/codemod
npm exec --package=./theopificium-texo-migrate-0.1.0.tgz -- texo-migrate --dry-run /path/to/app/src
```
