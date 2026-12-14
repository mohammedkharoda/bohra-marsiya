# Bohra Marsiya

Live website: https://bohra-marsiya.vercel.app

Source code: https://github.com/mohammedkharoda/bohra-marsiya

A Next.js App Router listening library for the Dawoodi Bohra community. TypeScript, Tailwind CSS, Zustand and Fuse.js. No database, accounts, API keys or paid services are required.

## Run locally

Use Node.js 22 or newer.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. For an optimized server: `npm run build`, then `npm start`. On Windows, use `npm.cmd` if PowerShell blocks `npm.ps1`.

```sh
npm run typecheck
npm run lint
npm test
npm run build
```

## Content and credits

The initial catalogue contains **117 distinct public YouTube recordings**: 100 from the official **Sautuliman Janah al-Tarannum, Aljamea-tus-Saifiyah** channel and 17 from credited community publishers. Main source: https://www.youtube.com/@Sautuliman-AljameatusSaifiyah

| Category | Recordings |
| -------- | ---------: |
| Marsiya  |         20 |
| Nauha    |         20 |
| Salaam   |         10 |
| Madeh    |         15 |
| Naat     |         12 |
| Qasida   |         10 |
| Dua      |         10 |
| Munajaat |         10 |
| Tasbeeh  |         10 |

Titles, durations and video IDs were read from public channel metadata on 14 December 2026. All 117 source URLs passed YouTube oEmbed metadata checks; see `scripts/source-verification.json`. This confirms public embed metadata at the time of checking, not guaranteed playback in every browser or region. The catalogue credits the channel because individual reciter names were not reliably identified. Category/occasion labels are editorial and should receive a community review.

Every entry contains its original source link and publisher credit. The credits page lists all originals. This project is independent and does not claim affiliation or endorsement. Recordings remain copyrighted by their original publishers. Nothing in this project grants permission to download or redistribute them.

**No audio is downloaded, extracted, proxied or rehosted.** Only public YouTube embeds are used in the starter library. Obtain written permission from Saut-ul-Imam or any other archive before adding its direct audio files. Do not copy audio URLs from an archive without permission.

### Adding or editing entries

Edit `data/<category>.json`. IDs must be unique and stable. Add new records to the matching category file. A category is one of `marsiya`, `nauha`, `salaam`, `madeh`, `naat`, `qasida`, `dua`, `munajaat`, `tasbeeh`.

```json
{
  "id": "marsiya-021",
  "title": "Title as published",
  "titleLisanUdDawat": "",
  "category": "marsiya",
  "occasion": "ashara-mubaraka",
  "reciter": "Verified reciter or publishing channel",
  "source": "youtube",
  "youtubeId": "VIDEO_ID_11",
  "audioUrl": null,
  "sourceCredit": "Original publisher",
  "sourceLink": "https://www.youtube.com/watch?v=VIDEO_ID_11",
  "lyrics": [],
  "duration": "08:32",
  "tags": ["muharram", "imam-husain"],
  "addedAt": "2026-12-14"
}
```

Replace `VIDEO_ID_11` with the 11-character ID after `v=` in the original URL. Test the actual embed before publishing. A public video can still have embedding disabled or regional restrictions. Run checks and redeploy after JSON edits.

Occasions: `ashara-mubaraka`, `chehlum`, `urs-mubarak`, `milad`, `ramadan`, `daily-duas`, `misc`.

For a direct recording **with written permission**, set `source` to `audio`, `youtubeId` to `null`, and `audioUrl` to its authorized HTTPS MP3 URL. Keep a credit and the publisher's original page in `sourceLink`. Use only an approved HTTPS source; do not place access tokens in public catalogue JSON. No direct recordings are included initially.

### Adding verified lyrics

Never invent lyrics or translations. Add publisher-authorized lines to `lyrics`:

```json
{
  "original": "Verified original-script line",
  "transliteration": "Verified Roman-script line",
  "translation": "Verified meaning",
  "time": 12.5
}
```

`time` is optional and measured in seconds. Use ascending timestamps. If provided, the current line is highlighted and scrolled into view. Otherwise lines form a plain scrollable list. Translation and transliteration are optional; unavailable tabs are disabled. Original-script text uses Amiri and right-to-left layout. Font size can be adjusted. The starter catalogue intentionally has no unverified transcripts.

## Listening behaviour

- The root-layout player persists through client-side page navigation. Play all replaces the queue; individual records support play next, queue and favourites.
- The interface shows only the bottom audio controls. The YouTube IFrame API remains the playback engine off screen; YouTube still streams the original media rather than a separate MP3. Original-source links remain available in the bottom player and library. Authorized direct audio uses HTML5 audio.
- Auto-next, previous, seek, volume, shuffle and repeat off/one/all are supported. Unavailable sources show a source link and a readable error.
- Queue order, selection, favourites, volume, shuffle and repeat are persisted on this browser. Playback never starts automatically after a page reload.
- Queue rows support desktop drag and drop and accessible up/down buttons for mobile/keyboard.
- Media Session controls are registered when supported. **YouTube lock-screen/background audio is browser/platform-dependent and cannot be promised.** Some mobile browsers require another tap for autoplay. No attempt is made to bypass YouTube restrictions.
- YouTube connections begin after a listening action; the UI explains that third-party playback follows YouTube's privacy practices. Google Fonts are loaded externally, with local font fallbacks.

## Deployment

The production deployment is Ready on Vercel. Automatic Git deployments are pending: the connected Vercel GitHub identity returned a repository access error when linking the new repository. Enable access to `mohammedkharoda/bohra-marsiya` in Vercel's GitHub integration, then connect it in https://vercel.com/bhanusri-s-projects/bohra-marsiya/settings/git. CLI deployments work with the current project link.

Create the `bohra-marsiya` repository on the intended GitHub account, then import it in Vercel. Vercel detects Next.js. No environment variables are required. `main` is the production branch; subsequent pushes redeploy automatically when the Git integration is connected.

For CLI deployment, link the project to the intended Vercel team, then run `vercel --prod`. Do not commit `.vercel`, credentials or environment files.

## Files

- `app/`: home, category, item, search, queue, favourites, about, loading/error/404 states.
- `components/Player/`: persistent controls, YouTube and HTML5 engines.
- `lib/playerStore.ts`: queue and persistence rules.
- `data/`: owner-editable catalogue.
- `tests/`: queue transitions, repeat/shuffle, seeking and catalogue integrity.
- `scripts/collect-sources.mjs`: optional metadata-only catalogue research helper. Requires a local public channel HTML snapshot in `scripts/channel-cache.html`; research caches are excluded from Git. Never fetches media/transcripts.

See `DELIVERY.md` for validation and remaining checks.
