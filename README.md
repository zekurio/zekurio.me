# zekurio.me

My personal site covers my projects and homelab systems. Astro builds it
as a static site served by Cloudflare Workers.

### Development

With [direnv](https://direnv.net/) and Nix, the devshell provides Node 24 and
pnpm:

```sh
direnv allow
pnpm install
pnpm dev
```

Without Nix, install Node 24.14.0 and pnpm 10, then run
`pnpm install && pnpm dev`.

`pnpm preview` builds the site and serves `dist/` with `wrangler dev`. That's
the same Workers runtime production uses, so check things there before
deploying.

### Content

Homelab systems live in the `homelabSystems` array in `src/lib/homelab.ts`.
Each system has a name, which doubles as the slug, a description, an optional
role and os, and components keyed by category such as `cpu`, `memory`, or
`storage`. A component has a name and an optional label, count, and size.

### Deployment

```sh
pnpm run deploy
```

This builds the site and uploads `dist/` with Wrangler, using
[`wrangler.jsonc`](wrangler.jsonc). Run `pnpm run generate-types` after
changing Cloudflare bindings.

Before committing, run `pnpm run format:check`, `pnpm run lint`,
`pnpm run typecheck`, and `pnpm run build`. The repo's conventions are in
[`AGENTS.md`](AGENTS.md).

### License

[MIT](LICENSE)
