# SEO Phase 17 — ArtistLauncher Reciprocal Discovery Network
**Date:** 25 December 2026  
**Project:** DiggerMan / The Kingpin Entertainment SEO network  
**Scope:** Add the second ArtistLauncher artist identity URL and connect 14 individual ArtistLauncher track pages to the official DiggerMan catalogue.

## Executive outcome

The ArtistLauncher artist identity page is now recorded separately from the existing catalogue and podcast page:

- Artist identity: https://app.artistlauncher.com/a/kingpinpkaytee
- Catalogue and podcast profile: https://app.artistlauncher.com/pg/diggerman
- DiggerMan Mix 2026 show page: https://app.artistlauncher.com/pg/diggerman/diggerman-mix-2026

The two profile routes have distinct purposes and were retained as separate destinations. The artist identity page was added to the central MusicGroup `sameAs` and `subjectOf` references and to the MusicGroup structured data on the six public DiggerMan / Kingpin network surfaces.

## Network integration

The shared `social-footer.js` now includes an ArtistLauncher Artist Profile card. Its cache-busting reference was advanced to `v=20261225-1717` on the five pages that load the shared footer. The DiggerMan Official homepage received an additional visible ArtistLauncher Artist Identity card alongside the existing catalogue profile card.

Network surfaces updated:
1. Main Official Hub
2. DiggerMan Artist Spotlight
3. DiggerMan Official Website
4. Official Media Press Kit
5. The Kingpin Entertainment
6. Riverlea West Archive

The root entity record `diggerman-entity-profile.json` now identifies the ArtistLauncher artist identity profile as a related public artist page.

## Individual track-page integration

Fourteen ArtistLauncher track URLs were matched to the corresponding official DiggerMan track pages. Each official track page now has an “Explore on ArtistLauncher” link and lists the matching ArtistLauncher page in its MusicRecording `sameAs` array.

The official Music Catalogue now contains a dedicated section for the 14 ArtistLauncher track pages. The machine-readable `music/catalogue.json` records the matching `artistLauncherUrl` for each of the same 14 track entries and records both ArtistLauncher profile destinations.

## Podcast connection

The official DiggerMan Mix 2026 podcast page now links to the ArtistLauncher Mix 2026 show page, alongside its existing HearThis Podcast / RSS destination.

This connects the official podcast information page with the public ArtistLauncher show destination. The ArtistLauncher page itself was not edited by these repository commits.

## Sitemap and source QA

Sitemap `lastmod` values were refreshed for the 17 changed URLs in the DiggerMan Official sitemap, the two changed Hub URLs, the Media Press Kit URL, and the two Kingpin Entertainment URLs.

Source-level validation confirms:
- The ArtistLauncher identity URL is present in the central artist entity and all six network MusicGroup structured-data records.
- The shared footer JavaScript passes a syntax parse.
- The 14 official track pages each contain their matching ArtistLauncher link and structured-data reference.
- The Music Catalogue contains 14 individual ArtistLauncher track links.
- The 14 track URL mappings are recorded in `music/catalogue.json`.
- Sitemap entries retain `lastmod` values.

## External-platform boundary and indexing note

These commits update DiggerMan-controlled websites and repositories. They do not change the content of ArtistLauncher-hosted pages or add outbound links inside ArtistLauncher’s own editor. That platform-side reciprocal link step remains subject to the editing controls available in the ArtistLauncher account.

GitHub source commits and valid structured data do not by themselves prove that all public pages have finished deploying, that Google has recrawled them, or that they are indexed or ranking. Those outcomes require separate live deployment and Search Console verification.

**Music. Passion. Legacy.**
