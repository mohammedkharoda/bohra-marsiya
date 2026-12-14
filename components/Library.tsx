"use client";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Fuse from "fuse.js";
import { Search, Play, SlidersHorizontal, X, AudioLines } from "lucide-react";
import { tracks } from "@/lib/data";
import { categories, occasions } from "@/lib/catalogue";
import { usePlayer } from "@/lib/playerStore";
import { TrackList } from "./ItemCard";
import type { Category, Track } from "@/lib/types";
const fuse = new Fuse(tracks, {
  keys: ["title", "titleLisanUdDawat", "reciter", "tags", "category"],
  threshold: 0.32,
  ignoreLocation: true,
});
export function PlayAll({
  items,
  label = "Play all",
  className = "button primary",
}: {
  items: Track[];
  label?: string;
  className?: string;
}) {
  return (
    <button
      className={className}
      disabled={!items.length}
      onClick={() => usePlayer.getState().play(items.map((t) => t.id))}
    >
      <Play size={16} fill="currentColor" />
      {label}
    </button>
  );
}
export function Library({
  category,
  search = false,
  favourites = false,
}: {
  category?: Category;
  search?: boolean;
  favourites?: boolean;
}) {
  const params = useSearchParams(),
    [query, setQuery] = useState(params.get("q") ?? ""),
    [occasion, setOccasion] = useState(params.get("occasion") ?? ""),
    [reciter, setReciter] = useState(""),
    [categoryFilter, setCategoryFilter] = useState("");
  const saved = usePlayer((s) => s.favourites);
  const base = useMemo(
    () => (query.trim() ? fuse.search(query).map((r) => r.item) : tracks),
    [query],
  );
  const filtered = base.filter(
    (t) =>
      (!category || t.category === category) &&
      (!categoryFilter || t.category === categoryFilter) &&
      (!occasion || t.occasion === occasion) &&
      (!reciter || t.reciter === reciter) &&
      (!favourites || saved.includes(t.id)),
  );
  const reciters = [
    ...new Set(
      tracks
        .filter((t) => !category || t.category === category)
        .map((t) => t.reciter),
    ),
  ];
  const reset = () => {
    setQuery("");
    setOccasion("");
    setReciter("");
    setCategoryFilter("");
  };
  return (
    <>
      <div className={`library-search ${search ? "large" : ""}`}>
        <Search size={20} />
        <input
          aria-label="Search recitations"
          value={query}
          placeholder={
            search
              ? "A title, a reciter, a word you remember…"
              : "Search in this collection…"
          }
          onChange={(e) => setQuery(e.target.value)}
        />
        {query && (
          <button
            className="icon-button"
            aria-label="Clear search"
            onClick={() => setQuery("")}
          >
            <X size={17} />
          </button>
        )}
      </div>
      <div className="filter-bar">
        <div className="filters">
          <SlidersHorizontal size={16} />
          <select
            aria-label="Filter by occasion"
            value={occasion}
            onChange={(e) => setOccasion(e.target.value)}
          >
            <option value="">All occasions</option>
            {Object.entries(occasions).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
          <select
            aria-label="Filter by reciter"
            value={reciter}
            onChange={(e) => setReciter(e.target.value)}
          >
            <option value="">All reciters</option>
            {reciters.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
          {!category && (
            <select
              aria-label="Filter by category"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="">All categories</option>
              {categories.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          )}
        </div>
        <PlayAll
          items={filtered}
          label="Play results"
          className="button small primary"
        />
      </div>
      <div className="results-heading">
        <span>
          {filtered.length}{" "}
          {filtered.length === 1 ? "recitation" : "recitations"}
        </span>
        {(query || occasion || reciter || categoryFilter) && (
          <button className="text-button" onClick={reset}>
            Clear filters
          </button>
        )}
        <span>FROM THE ORIGINAL PUBLISHER</span>
      </div>
      {filtered.length ? (
        <TrackList items={filtered} />
      ) : (
        <div className="empty-state">
          <AudioLines size={36} />
          <h2>
            {favourites && !saved.length
              ? "Keep the recitations you love."
              : "No recitations found."}
          </h2>
          <p>
            {favourites && !saved.length
              ? "Tap the heart beside any recitation. Your favourites are saved on this device."
              : "Try another title or clear the filters to explore the collection."}
          </p>
          {!favourites && (
            <button className="button outline" onClick={reset}>
              Clear filters
            </button>
          )}
        </div>
      )}
    </>
  );
}
