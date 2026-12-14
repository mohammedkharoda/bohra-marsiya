// Metadata-only research for additional community recordings. No media downloads.
import fs from "node:fs";
const queries = {
  salaam: "Dawoodi Bohra Salaam",
  qasida: "Sautuliman Qasida",
  munajaat: "Dawoodi Bohra Munajaat",
  tasbeeh: "Dawoodi Bohra Tasbeeh",
};
function find(value, key, result = []) {
  if (!value || typeof value !== "object") return result;
  if (value[key]) result.push(value[key]);
  for (const child of Object.values(value)) find(child, key, result);
  return result;
}
const all = {};
for (const [category, query] of Object.entries(queries)) {
  const response = await fetch(
    `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}&hl=en`,
  );
  const html = await response.text();
  const data = JSON.parse(
    html.match(/var ytInitialData = (.*?);<\/script>/s)[1],
  );
  all[category] = find(data, "videoRenderer").map((v) => ({
    id: v.videoId,
    title: v.title?.runs?.map((x) => x.text).join(""),
    publisher: v.ownerText?.runs?.map((x) => x.text).join(""),
    duration: v.lengthText?.simpleText,
  }));
  console.log(category, JSON.stringify(all[category], null, 2));
}
fs.writeFileSync(
  "scripts/category-candidates.json",
  JSON.stringify(all, null, 2),
);
