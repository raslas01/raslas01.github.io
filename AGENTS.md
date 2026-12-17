# Building this web artifact

This directory is a web artifact — a lite static page: one self-contained
`index.html` plus any binary assets under `./assets/`, with no server, database,
or migrations (see `space.json` for its runtime and slug).

Build, audit, and ship it only through the web-artifact builder interface your
session provides — the exact plan → build → audit → submit flow, plus how to
edit or inspect an existing artifact, are in your builder instructions and the
artifacts skill, which stay current if that interface ever changes. Do not hand-edit the built bundle under `.space-build/`,
and do not `bun run build`: neither publishes the artifact.

If you are not the builder subagent (for example, the main assistant landed
here), do not build from this directory. List the existing artifacts and
request a change by describing the edit — that spawns a builder to do the
work.

## Preview robots.txt warning

This directory's `robots.txt` (Allow all + the Sitemap line) is the
PRODUCTION version for lissasprints.com. The GitHub Pages preview repo
(raslas01.github.io) carries a different robots.txt on purpose:
`User-agent: *` / `Disallow: /`, so the preview stays out of Google
(Melissa approved this Dec 12, 2026). Never sync this directory's
robots.txt into the preview, and when building a production deploy from
a preview-repo checkout, always overwrite robots.txt with this
directory's version before zipping and verify the live
lissasprints.com/robots.txt after deploying.
