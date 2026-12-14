import fs from "node:fs";
const tracks = fs
  .readdirSync("data")
  .filter((f) => f.endsWith(".json"))
  .flatMap((f) => JSON.parse(fs.readFileSync(`data/${f}`, "utf8")));
const results = [],
  pending = [...tracks];
await Promise.all(
  Array.from({ length: 6 }, async () => {
    while (pending.length) {
      const t = pending.shift();
      try {
        const response = await fetch(
          `https://www.youtube.com/oembed?url=${encodeURIComponent(t.sourceLink)}&format=json`,
          { signal: AbortSignal.timeout(12000) },
        );
        const metadata = response.ok ? await response.json() : {};
        results.push({
          id: t.id,
          youtubeId: t.youtubeId,
          status: response.status,
          publisher: metadata.author_name ?? null,
        });
        if (!response.ok)
          console.log(`UNAVAILABLE ${t.id} ${t.youtubeId} ${response.status}`);
      } catch (e) {
        results.push({
          id: t.id,
          youtubeId: t.youtubeId,
          status: "network-error",
        });
        console.log(t.id, e.message);
      }
    }
  }),
);
results.sort((a, b) => a.id.localeCompare(b.id));
fs.writeFileSync(
  "scripts/source-verification.json",
  JSON.stringify(
    {
      checkedOn: "2026-12-14",
      method:
        "YouTube oEmbed metadata availability; does not guarantee playback in every region or browser.",
      results,
    },
    null,
    2,
  ) + "\n",
);
console.log(
  `${results.filter((r) => r.status === 200).length}/${results.length} public embed metadata checks passed.`,
);
if (results.some((r) => r.status !== 200)) process.exitCode = 1;
