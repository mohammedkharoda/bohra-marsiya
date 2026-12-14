# Delivery checklist

## Implemented

- [x] Next.js App Router, TypeScript, Tailwind, local JSON, no database.
- [x] 117 distinct credited YouTube entries (10-20 per category) across all nine categories.
- [x] Persistent global player and continuous queue, seek, volume, previous/next, shuffle and repeat.
- [x] YouTube IFrame API and authorized-direct-audio engine.
- [x] Categories, occasion/reciter filters, item pages, fuzzy search, favourites.
- [x] Queue drag/drop and accessible reorder controls, local persistence.
- [x] Lyrics original/transliteration/translation, optional timed highlighting, adjustable size, empty states.
- [x] Light/dark theme, responsive layouts, reduced-motion support, keyboard controls and labels.
- [x] Source credits, original links, ownership/privacy notes and content maintenance instructions.

## Pending content and device checks

1. Enable Vercel's GitHub integration access to `mohammedkharoda/bohra-marsiya` and connect the repository in the project's Git settings. The site is deployed; automatic push deployments are not connected because Vercel returned a repository access error.
2. Community review of category/occasion labels and verified individual reciter names.
3. Add publisher-authorized original lyrics, transliterations and translations; no starter transcript is claimed as verified.
4. Check playback, auto-next and Media Session on physical Android and iPhone devices, including the browser's background/lock-screen limitations.
5. Test authorized direct MP3 playback once an approved recording is supplied. The starter catalogue contains only YouTube sources.

## Validation

- Production build: passed with all catalogue pages statically generated.
- ESLint and TypeScript: passed.
- Unit tests: 9 passed (catalogue integrity and queue behaviour).
- Browser tests: 3 passed in isolated headless Edge, including desktop/mobile layouts, search/filtering, saved favourites, player persistence across navigation, queue controls and simulated YouTube end-event auto-next.
- Live YouTube smoke test: passed for the official Wakafa Billah recording. Playback progressed beyond 4 seconds, duration was read from the real player, and no player error appeared. Browser audio was muted for this check.
- Source verification: 117/117 public YouTube oEmbed metadata responses returned HTTP 200. This is an availability check, not a promise of playback in every region.
- Desktop and 390px mobile screenshots inspected; no horizontal overflow in tested mobile pages. Physical-device tests remain pending.
- Source repository: https://github.com/mohammedkharoda/bohra-marsiya
- Production deployment: https://bohra-marsiya.vercel.app (Vercel status: Ready).

## Audio interface update

- Removed the floating video dock and expand/minimize controls. The bottom player is the only visible playback interface.
- Retained the YouTube engine off screen, queue auto-next and original source credits/links. This changes the interface; YouTube still streams its original media, not a standalone MP3.
