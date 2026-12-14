import fs from "node:fs";
const videos = JSON.parse(fs.readFileSync("scripts/videos.json", "utf8"));
// Editorial selections from the official channel. No generated video IDs or copied lyrics.
const selections = {
  marsiya: [
    0, 1, 2, 3, 4, 5, 12, 14, 15, 16, 17, 20, 43, 49, 64, 67, 68, 93, 169, 170,
  ],
  nauha: [
    18, 19, 42, 44, 45, 46, 47, 48, 50, 51, 65, 66, 95, 96, 97, 161, 162, 163,
    164, 188,
  ],
  salaam: [21, 190, 196, 209],
  madeh: [24, 33, 55, 62, 71, 82, 91, 92, 131, 150, 152, 155, 156, 160, 276],
  naat: [81, 83, 84, 85, 86, 88, 89, 90, 271, 272, 273, 274],
  qasida: [6, 38, 39, 40, 41, 53, 87, 275, 280],
  dua: [69, 128, 180, 222, 223, 224, 225, 226, 227, 228],
  munajaat: [214, 215, 216, 217, 218, 219, 220, 221],
  tasbeeh: [127],
};
fs.mkdirSync("data", { recursive: true });
for (const [category, indices] of Object.entries(selections)) {
  const tracks = indices.map((index, i) => {
    const v = videos[index];
    const title = v.title
      .split("|")[0]
      .trim()
      .replace(/^\d{2} /, "")
      .replace(/^Dua- /, "");
    const occasion = ["marsiya", "nauha", "salaam"].includes(category)
      ? index === 12
        ? "chehlum"
        : "ashara-mubaraka"
      : ["naat", "qasida"].includes(category)
        ? "milad"
        : category === "munajaat" || index === 69
          ? "ramadan"
          : ["dua", "tasbeeh"].includes(category)
            ? "daily-duas"
            : /Hatim|Hakimuddin|Qabar|Urs/i.test(title)
              ? "urs-mubarak"
              : "misc";
    return {
      id: `${category}-${String(i + 1).padStart(3, "0")}`,
      title,
      titleLisanUdDawat: "",
      category,
      occasion,
      reciter: "Sautuliman ensemble",
      source: "youtube",
      youtubeId: v.id,
      audioUrl: null,
      sourceCredit: "Sautuliman · Janah al-Tarannum, Aljamea-tus-Saifiyah",
      sourceLink: `https://www.youtube.com/watch?v=${v.id}`,
      lyrics: [],
      duration: v.duration,
      tags: [category, occasion, "sautuliman", "dawoodi-bohra"],
      addedAt: "2026-12-14",
    };
  });
  fs.writeFileSync(
    `data/${category}.json`,
    JSON.stringify(tracks, null, 2) + "\n",
  );
  console.log(`${category}: ${tracks.length}`);
}
