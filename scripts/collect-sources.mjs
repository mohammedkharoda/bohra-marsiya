// Collect public video metadata only. Never downloads media or transcripts.
import fs from "node:fs";
const html = fs.readFileSync("scripts/channel-cache.html", "utf8");
let data = JSON.parse(html.match(/var ytInitialData = (.*?);<\/script>/s)[1]);
const videos = new Map();
function inspect(value, key, result = []) {
  if (!value || typeof value !== "object") return result;
  if (value[key]) result.push(value[key]);
  for (const child of Object.values(value)) inspect(child, key, result);
  return result;
}
for (let page = 0; page < 12; page++) {
  for (const v of inspect(data, "lockupViewModel")) {
    const id = v.contentId || inspect(v, "watchEndpoint")[0]?.videoId;
    const title = v.metadata?.lockupMetadataViewModel?.title?.content;
    const duration = inspect(v, "thumbnailBadgeViewModel")[0]?.text;
    if (id && title) videos.set(id, { id, title, duration });
  }
  for (const v of inspect(data, "videoRenderer")) {
    videos.set(v.videoId, {
      id: v.videoId,
      title: v.title?.runs?.map((x) => x.text).join(""),
      duration: v.lengthText?.simpleText,
    });
  }
  const token = inspect(data, "continuationCommand")[0]?.token;
  console.log(`Page ${page + 1}: ${videos.size} recordings`);
  if (!token) break;
  const response = await fetch(
    "https://www.youtube.com/youtubei/v1/browse?prettyPrint=false",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        context: {
          client: {
            clientName: "WEB",
            clientVersion: "2.20261210.01.00",
            hl: "en",
            gl: "IN",
          },
        },
        continuation: token,
      }),
    },
  );
  if (!response.ok)
    throw new Error(`YouTube metadata returned ${response.status}`);
  data = await response.json();
}
fs.writeFileSync(
  "scripts/videos.json",
  JSON.stringify([...videos.values()], null, 2),
);
