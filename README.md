# Portfolio

This is the third iteration for my Portfolio website.

Main git repo is on [my own Forgejo](https://git.minhperry.de/minh/cv-v3), the GitHub repo is just a mirror plus for CI.

## Notes

- Needs Node `^22.22.3`, `^24.15.0` or `>=26`.
- `src/app/content/sections.ts` sets the section ids for the nav and anchors. Each id needs `<id>.title` and `nav.<id>` in `public/i18n/*.json`. The order on the page is set in `app.html`; keep both in sync.
- Career entries list `roles` oldest first, dates as `MM.YYYY`. No `end` means ongoing.
- Don't add `<base href>` to `index.html`: nav links would drop `?lang=` and reload the page.
