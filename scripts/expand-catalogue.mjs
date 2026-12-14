import fs from "node:fs";
const files = [
  "category-candidates.json",
  "candidates-0.json",
  "candidates-1.json",
  "candidates-2.json",
];
const candidates = files.flatMap((file) => {
  const value = JSON.parse(fs.readFileSync(`scripts/${file}`, "utf8"));
  return Array.isArray(value) ? value : Object.values(value).flat();
});
const additions = {
  salaam: [
    "81jmzWNkHPA",
    "tAodN_7dQr8",
    "rwdi0BcZFEA",
    "J0r3kZiMSdU",
    "WtYvnrfNhVQ",
    "KjVWecO6_0w",
  ],
  qasida: ["2iq6zW8nv2E"],
  munajaat: ["Mw1z9MrMiFQ", "gihyqkLNaIw"],
  tasbeeh: [
    "v2E586AP-1s",
    "T6S7mEjajrM",
    "VOR5wZC_KO0",
    "9aQNAUPqtCM",
    "DRMuQJaj97s",
    "SIXAjqMOgm4",
    "Vn7jfmUG_oE",
    "S9wqA9DdW9U",
    "Dtx1-c7ctzU",
  ],
};
for (const [category, ids] of Object.entries(additions)) {
  const file = `data/${category}.json`,
    tracks = JSON.parse(fs.readFileSync(file, "utf8"));
  for (const id of ids) {
    if (tracks.some((t) => t.youtubeId === id)) continue;
    const v = candidates.find((c) => c.id === id);
    if (!v?.duration) throw new Error(`Missing metadata: ${id}`);
    const url = `https://www.youtube.com/watch?v=${id}`;
    const response = await fetch(
      `https://www.youtube.com/oembed?url=${encodeURIComponent(url)}&format=json`,
    );
    if (!response.ok)
      throw new Error(`Embed unavailable: ${id} (${response.status})`);
    const meta = await response.json();
    tracks.push({
      id: `${category}-${String(tracks.length + 1).padStart(3, "0")}`,
      title: v.title.split("|")[0].trim(),
      titleLisanUdDawat: "",
      category,
      occasion:
        category === "munajaat"
          ? "ramadan"
          : category === "salaam"
            ? id === "WtYvnrfNhVQ"
              ? "daily-duas"
              : "ashara-mubaraka"
            : category === "qasida"
              ? "milad"
              : "daily-duas",
      reciter: meta.author_name,
      source: "youtube",
      youtubeId: id,
      audioUrl: null,
      sourceCredit: meta.author_name,
      sourceChannelLink: meta.author_url,
      sourceLink: url,
      lyrics: [],
      duration: v.duration,
      tags: [category, "dawoodi-bohra"],
      addedAt: "2026-12-14",
    });
  }
  fs.writeFileSync(file, JSON.stringify(tracks, null, 2) + "\n");
  console.log(category, tracks.length);
}
for (const file of fs.readdirSync("data").filter((f) => f.endsWith(".json"))) {
  const tracks = JSON.parse(fs.readFileSync(`data/${file}`, "utf8"));
  for (const t of tracks)
    if (t.reciter === "Sautuliman ensemble") {
      t.reciter = "Sautuliman";
      t.sourceChannelLink =
        "https://www.youtube.com/@Sautuliman-AljameatusSaifiyah";
    }
  fs.writeFileSync(`data/${file}`, JSON.stringify(tracks, null, 2) + "\n");
}
