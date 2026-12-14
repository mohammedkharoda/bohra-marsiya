"use client";
import { useEffect, useRef, useState } from "react";
import { BookOpen, Minus, Plus, ExternalLink } from "lucide-react";
import { usePlayer } from "@/lib/playerStore";
import type { Track, Lyric } from "@/lib/types";
export function LyricsView({ track }: { track: Track }) {
  const [view, setView] = useState<
      "original" | "transliteration" | "translation"
    >("original"),
    [size, setSize] = useState(26);
  const position = usePlayer((s) =>
      s.currentId === track.id ? s.position : 0,
    ),
    activeRef = useRef<HTMLDivElement>(null);
  const timed = track.lyrics.some((line) => typeof line.time === "number");
  let active = -1;
  if (timed)
    track.lyrics.forEach((line, i) => {
      if (line.time !== undefined && line.time <= position) active = i;
    });
  useEffect(() => {
    if (active >= 0)
      activeRef.current?.scrollIntoView({
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
        block: "nearest",
      });
  }, [active]);
  return (
    <section className="lyrics-panel">
      <div className="lyrics-heading">
        <div>
          <p className="eyebrow">READ ALONG</p>
          <h2>The words behind the voice</h2>
        </div>
        <BookOpen size={23} />
      </div>
      {track.lyrics.length ? (
        <>
          <div className="lyrics-controls">
            <div className="segmented" aria-label="Lyrics language">
              {(["original", "transliteration", "translation"] as const).map(
                (v) => (
                  <button
                    key={v}
                    disabled={
                      !track.lyrics.some((line) => line[v as keyof Lyric])
                    }
                    aria-pressed={view === v}
                    onClick={() => setView(v)}
                  >
                    {v[0].toUpperCase() + v.slice(1)}
                  </button>
                ),
              )}
            </div>
            <div className="font-controls">
              <button
                className="icon-button"
                aria-label="Decrease lyrics size"
                disabled={size <= 18}
                onClick={() => setSize(size - 2)}
              >
                <Minus size={16} />
              </button>
              <span>Aa</span>
              <button
                className="icon-button"
                aria-label="Increase lyrics size"
                disabled={size >= 44}
                onClick={() => setSize(size + 2)}
              >
                <Plus size={16} />
              </button>
            </div>
          </div>
          <div
            className={`lyric-lines ${view === "original" ? "original" : ""}`}
            style={{ fontSize: size }}
            dir={view === "original" ? "rtl" : "ltr"}
            lang={view === "original" ? "ar" : "en"}
          >
            {track.lyrics.map((line, i) => (
              <div
                key={i}
                ref={i === active ? activeRef : undefined}
                className={timed && i === active ? "active-line" : ""}
              >
                {line[view] ?? (
                  <span className="missing-lyric">
                    This line is not available in {view}.
                  </span>
                )}
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="lyrics-empty">
          <BookOpen size={30} />
          <h3>Listen with the original recording.</h3>
          <p>
            A verified lyric transcript hasn’t been added for this recitation
            yet. The publisher’s video may include the words on screen.
          </p>
          <a
            className="text-link"
            href={track.sourceLink}
            target="_blank"
            rel="noreferrer"
          >
            Visit the original recording <ExternalLink size={14} />
          </a>
        </div>
      )}
    </section>
  );
}
