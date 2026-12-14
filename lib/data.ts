import marsiya from "@/data/marsiya.json";
import nauha from "@/data/nauha.json";
import salaam from "@/data/salaam.json";
import madeh from "@/data/madeh.json";
import naat from "@/data/naat.json";
import qasida from "@/data/qasida.json";
import dua from "@/data/dua.json";
import munajaat from "@/data/munajaat.json";
import tasbeeh from "@/data/tasbeeh.json";
import type { Track } from "./types";
export const tracks = [
  ...marsiya,
  ...nauha,
  ...salaam,
  ...madeh,
  ...naat,
  ...qasida,
  ...dua,
  ...munajaat,
  ...tasbeeh,
] as Track[];
export const trackById = Object.fromEntries(
  tracks.map((track) => [track.id, track]),
);
export function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const s = Math.floor(seconds),
    minutes = Math.floor(s / 60);
  return s >= 3600
    ? `${Math.floor(s / 3600)}:${String(minutes % 60).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`
    : `${minutes}:${String(s % 60).padStart(2, "0")}`;
}
