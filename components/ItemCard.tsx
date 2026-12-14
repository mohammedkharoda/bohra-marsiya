"use client";
import Link from "next/link";
import {
  Heart,
  Play,
  Pause,
  ListPlus,
  ListStart,
  ExternalLink,
} from "lucide-react";
import { usePlayer } from "@/lib/playerStore";
import { categories } from "@/lib/catalogue";
import type { Track } from "@/lib/types";
export function ItemCard({
  track,
  index,
  collection,
  compact = false,
}: {
  track: Track;
  index?: number;
  collection?: string[];
  compact?: boolean;
}) {
  const favourite = usePlayer((s) => s.favourites.includes(track.id)),
    isCurrent = usePlayer((s) => s.currentId === track.id),
    playing = usePlayer((s) => s.playing);
  const play = () => {
    const s = usePlayer.getState();
    if (isCurrent) s.toggle();
    else s.play(collection ?? [track.id], track.id);
  };
  const c = categories.find((c) => c.slug === track.category)!;
  return (
    <article
      className={`track-row ${isCurrent ? "is-current" : ""} ${compact ? "compact" : ""}`}
    >
      <button
        className="row-play"
        aria-label={`${isCurrent && playing ? "Pause" : "Play"} ${track.title}`}
        onClick={play}
      >
        <span className="row-number">
          {isCurrent && playing ? (
            <span className="equalizer">
              <i />
              <i />
              <i />
            </span>
          ) : (
            String((index ?? 0) + 1).padStart(2, "0")
          )}
        </span>
        <span className="row-play-icon">
          {isCurrent && playing ? (
            <Pause size={17} fill="currentColor" />
          ) : (
            <Play size={17} fill="currentColor" />
          )}
        </span>
      </button>
      <div className={`track-art ${c.color}`} aria-hidden="true">
        <span lang="ar">{c.arabic}</span>
      </div>
      <div className="track-info">
        <Link href={`/item/${track.id}`} className="track-title">
          {track.title}
        </Link>
        <span>
          {track.reciter}
          <span className="mobile-category"> · {c.name}</span>
        </span>
      </div>
      <Link className="track-category" href={`/category/${c.slug}`}>
        {c.name}
      </Link>
      <span className="track-duration">{track.duration}</span>
      <div className="track-actions">
        <button
          className={`icon-button favourite-button ${favourite ? "selected" : ""}`}
          aria-label={`${favourite ? "Remove" : "Save"} ${track.title} ${favourite ? "from" : "to"} favourites`}
          aria-pressed={favourite}
          onClick={() => usePlayer.getState().favourite(track.id)}
        >
          <Heart size={17} fill={favourite ? "currentColor" : "none"} />
        </button>
        <details className="track-menu">
          <summary aria-label={`More actions for ${track.title}`}>•••</summary>
          <div className="track-menu-panel">
            <button
              onClick={(e) => {
                usePlayer.getState().add(track.id, true);
                e.currentTarget.closest("details")?.removeAttribute("open");
              }}
            >
              <ListStart size={16} />
              Play next
            </button>
            <button
              onClick={(e) => {
                usePlayer.getState().add(track.id);
                e.currentTarget.closest("details")?.removeAttribute("open");
              }}
            >
              <ListPlus size={16} />
              Add to queue
            </button>
            <a href={track.sourceLink} target="_blank" rel="noreferrer">
              <ExternalLink size={16} />
              Original source
            </a>
          </div>
        </details>
      </div>
    </article>
  );
}
export function TrackList({ items }: { items: Track[] }) {
  return (
    <div className="track-list">
      {items.map((t, i) => (
        <ItemCard
          key={t.id}
          track={t}
          index={i}
          collection={items.map((t) => t.id)}
        />
      ))}
    </div>
  );
}
