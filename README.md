# Personal Apps

The downloads page for PunterDigital's personal apps: https://punterdigital.github.io/personal-apps/

The page is built from `projects.json` and each app's latest GitHub Release, then deployed to GitHub Pages
on every push, once a day, and on demand (`gh workflow run pages.yml`). `projects.json` is generated, so
changes to it here are overwritten.

Build it locally:

```bash
GITHUB_TOKEN=$(gh auth token) node scripts/build-site.mjs
```

Run the tests: `node --test`

## Licence

MIT
