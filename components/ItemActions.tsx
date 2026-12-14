"use client";
import { Heart, ListPlus, ListStart, Play, Pause } from "lucide-react";
import { usePlayer } from "@/lib/playerStore";
import type { Track } from "@/lib/types";
export function ItemActions({ track }: { track: Track }) {
  const saved = usePlayer((s) => s.favourites.includes(track.id)),
    active = usePlayer((s) => s.currentId === track.id && s.playing);
  return (
    <div className="item-actions">
      <button
        className="button primary"
        onClick={() => {
          const s = usePlayer.getState();
          if (s.currentId === track.id) s.toggle();
          else s.play([track.id]);
        }}
      >
        {active ? (
          <Pause size={17} fill="currentColor" />
        ) : (
          <Play size={17} fill="currentColor" />
        )}
        {active ? "Pause recitation" : "Play recitation"}
      </button>
      <button
        className="button outline"
        onClick={() => usePlayer.getState().add(track.id, true)}
      >
        <ListStart size={17} />
        Play next
      </button>
      <button
        className="button outline"
        onClick={() => usePlayer.getState().add(track.id)}
      >
        <ListPlus size={17} />
        Add to queue
      </button>
      <button
        className={`icon-button heart-action ${saved ? "selected" : ""}`}
        aria-label="Save to favourites"
        aria-pressed={saved}
        onClick={() => usePlayer.getState().favourite(track.id)}
      >
        <Heart size={21} fill={saved ? "currentColor" : "none"} />
      </button>
    </div>
  );
}
