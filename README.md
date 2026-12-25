# Koshi Developer Portfolio

The source of <https://koshijpn.github.io/>: a build-free, multilingual portfolio written in HTML, CSS and Vanilla JavaScript and hosted on GitHub Pages.

## What is included

- Selected projects, case studies, failure and fix records, development notes and technical articles
- Eight interface languages on the home, project and profile pages; Japanese, English and Traditional Chinese on the others
- A GitHub activity panel that keeps working when the API does not
- Search metadata, structured data, RSS and a sitemap

## Publishing rules

- A project appears only when it is listed in `js/projects.js`. A repository being public on GitHub is not enough.
- GitHub API responses are filtered by `approvedRepositories`. Descriptions come from reviewed text, never from the API.
- Client names, addresses, fees and identifiable screens are not published.
- Only the files selected by `scripts/assemble_site.py` are deployed. Documents, scripts and unused media are not.

## Language selection

`js/locale-resolver.js` decides once per page: manual choice, URL, stored choice, Japan/Taiwan hint, browser, then the default. Detail pages without a translation fall back to English, or to Traditional Chinese for Simplified Chinese readers, and say so. The declared page language always matches the text shown.

## Checks

```sh
node scripts/check_i18n.mjs
python3 scripts/site_audit.py
python3 scripts/assemble_site.py
python3 scripts/site_audit.py _site
python3 scripts/browser_check.py   # needs Playwright with Chromium
```

Branches and pull requests run the same checks except the browser one, without deploying. Only `main` is deployed.

## Related sites

Links to the personal and business sites are hidden while those sites are paused. Set `siblingSitesOnline` to `true` in `js/main.js` when both respond normally.

## License

Site code: see [LICENSE.md](LICENSE.md). Security reports: see [SECURITY.md](SECURITY.md).
