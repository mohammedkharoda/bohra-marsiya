"use client";
import Link from "next/link";
import { useState } from "react";
import {
  GripVertical,
  ArrowUp,
  ArrowDown,
  X,
  Play,
  ListMusic,
  Trash2,
  Shuffle,
  Repeat,
} from "lucide-react";
import { usePlayer } from "@/lib/playerStore";
import { trackById } from "@/lib/data";
export function QueueList() {
  const s = usePlayer(),
    [dragged, setDragged] = useState<number | null>(null);
  return (
    <>
      <div className="queue-toolbar">
        <span>{s.queue.length} recitations in your queue</span>
        <div>
          <button
            className={`button small ${s.shuffle ? "primary" : "outline"}`}
            onClick={s.setShuffle}
            aria-pressed={s.shuffle}
          >
            <Shuffle size={15} />
            Shuffle {s.shuffle ? "on" : "off"}
          </button>
          <button className="button small outline" onClick={s.setRepeat}>
            <Repeat size={15} />
            Repeat: {s.repeat}
          </button>
          <button
            className="icon-button"
            aria-label="Clear queue"
            disabled={!s.queue.length}
            onClick={s.clear}
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
      {s.queue.length ? (
        <div className="queue-list">
          {s.queue.map((id, index) => {
            const track = trackById[id];
            if (!track) return null;
            return (
              <div
                key={id}
                className={`queue-row ${s.currentId === id ? "is-current" : ""} ${dragged === index ? "dragging" : ""}`}
                draggable
                onDragStart={(e) => {
                  setDragged(index);
                  e.dataTransfer.effectAllowed = "move";
                  e.dataTransfer.setData("text/plain", String(index));
                }}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  if (dragged !== null) s.reorder(dragged, index);
                  setDragged(null);
                }}
                onDragEnd={() => setDragged(null)}
              >
                <span className="drag-handle" aria-hidden="true">
                  <GripVertical size={18} />
                </span>
                <button
                  className="icon-button"
                  aria-label={`Play ${track.title}`}
                  onClick={() => s.select(id)}
                >
                  <Play size={16} fill="currentColor" />
                </button>
                <div className="queue-info">
                  <Link href={`/item/${id}`}>{track.title}</Link>
                  <span>
                    {s.currentId === id ? "Now selected" : track.reciter}
                  </span>
                </div>
                <span className="track-duration">{track.duration}</span>
                <div className="queue-actions">
                  <button
                    className="icon-button"
                    aria-label={`Move ${track.title} up`}
                    disabled={index === 0}
                    onClick={() => s.reorder(index, index - 1)}
                  >
                    <ArrowUp size={16} />
                  </button>
                  <button
                    className="icon-button"
                    aria-label={`Move ${track.title} down`}
                    disabled={index === s.queue.length - 1}
                    onClick={() => s.reorder(index, index + 1)}
                  >
                    <ArrowDown size={16} />
                  </button>
                  <button
                    className="icon-button"
                    aria-label={`Remove ${track.title} from queue`}
                    onClick={() => s.remove(id)}
                  >
                    <X size={17} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="empty-state">
          <ListMusic size={38} />
          <h2>Make room for a little remembrance.</h2>
          <p>
            Play a collection or add individual recitations to build your queue.
          </p>
          <Link href="/search" className="button primary">
            Explore the library
          </Link>
        </div>
      )}
      {s.queue.length > 0 && (
        <p className="helper-text">
          Drag to reorder on desktop, or use the arrows on any device. Your
          queue is saved here for your next visit.
        </p>
      )}
    </>
  );
}
