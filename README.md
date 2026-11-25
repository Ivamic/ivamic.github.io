# ivamic.github.io

Source of [ivamic.github.io](https://ivamic.github.io): one page with all open-source projects
by Ivamic — [Steward for Immich](https://github.com/Ivamic/immich-steward) and
[Showrunner for Immich](https://github.com/Ivamic/immich-showrunner).

The site is available in English, German, French, Italian and Russian.

## How it works

- Static site built with [Astro](https://astro.build); no client-side framework.
- No requests to third-party domains from the visitor's browser: fonts are self-hosted,
  no analytics, no embedded widgets.
- The latest release of each project is read from the GitHub API at build time.
  If GitHub is unreachable, the build uses the version in `src/data/projects.ts`.
- GitHub Actions builds and deploys the site on every push to `main`, once a day and on demand.

## Development

Requires Node.js 22.23 or newer.

```sh
npm ci
npm run dev      # http://localhost:4321
npm run build    # type check and build into dist/
```

| Path | What |
|---|---|
| `src/i18n/` | All texts, one file per language; `types.ts` keeps them in sync |
| `src/data/projects.ts` | Projects: repositories, logos, screenshots |
| `src/data/wallets.ts` | Donation addresses — the only place they are defined |
| `src/components/` | Page sections |

### Translations

The translations were made with the help of AI; the English text is the reference.
Corrections are welcome — open an issue or a pull request against the file in `src/i18n/`.

## License

- Code: [MIT](LICENSE).
- Texts: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- Logos and screenshots of the projects come from their repositories and are covered by
  their licenses (AGPL-3.0-or-later).
- Fonts: Inter and Space Grotesk, SIL Open Font License 1.1, via [Fontsource](https://fontsource.org).
