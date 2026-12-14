"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Heart,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Shuffle,
  Repeat,
  Repeat1,
  Volume2,
  ListMusic,
  Maximize2,
  Minimize2,
  ExternalLink,
  X,
  Music2,
} from "lucide-react";
import { usePlayer } from "@/lib/playerStore";
import { tracks, trackById, formatTime } from "@/lib/data";
import { YouTubeEngine } from "./YouTubeEngine";
import { AudioEngine } from "./AudioEngine";
export function BottomPlayer() {
  const s = usePlayer(),
    [expanded, setExpanded] = useState(false);
  useEffect(() => {
    void usePlayer.persist.rehydrate();
  }, []);
  useEffect(() => {
    if (!s.notice) return;
    const t = setTimeout(() => usePlayer.setState({ notice: "" }), 2800);
    return () => clearTimeout(t);
  }, [s.notice]);
  const track = s.currentId ? trackById[s.currentId] : undefined;
  useEffect(() => {
    if (!track || !("mediaSession" in navigator)) return;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: track.title,
      artist: track.reciter,
      album: "Bohra Marsiya",
      artwork: track.youtubeId
        ? [
            {
              src: `https://i.ytimg.com/vi/${track.youtubeId}/hqdefault.jpg`,
              sizes: "480x360",
              type: "image/jpeg",
            },
          ]
        : [],
    });
    const handlers: [MediaSessionAction, MediaSessionActionHandler][] = [
      ["play", () => usePlayer.setState({ playing: true })],
      ["pause", () => usePlayer.setState({ playing: false })],
      ["nexttrack", () => usePlayer.getState().next()],
      ["previoustrack", () => usePlayer.getState().previous()],
      [
        "seekto",
        (e) => {
          if (e.seekTime !== undefined) usePlayer.getState().seek(e.seekTime);
        },
      ],
      [
        "seekbackward",
        (e) =>
          usePlayer
            .getState()
            .seek(usePlayer.getState().position - (e.seekOffset ?? 10)),
      ],
      [
        "seekforward",
        (e) =>
          usePlayer
            .getState()
            .seek(usePlayer.getState().position + (e.seekOffset ?? 10)),
      ],
    ];
    for (const [action, fn] of handlers) {
      try {
        navigator.mediaSession.setActionHandler(action, fn);
      } catch {}
    }
    return () => {
      for (const [action] of handlers) {
        try {
          navigator.mediaSession.setActionHandler(action, null);
        } catch {}
      }
    };
  }, [track]);
  useEffect(() => {
    if (!("mediaSession" in navigator)) return;
    navigator.mediaSession.playbackState = s.playing ? "playing" : "paused";
    if (s.duration > 0) {
      try {
        navigator.mediaSession.setPositionState({
          duration: s.duration,
          playbackRate: 1,
          position: Math.min(s.position, s.duration),
        });
      } catch {}
    }
  }, [s.playing, s.duration, s.position]);
  return (
    <>
      {s.notice && (
        <div className="toast" role="status">
          {s.notice}
        </div>
      )}
      {track && s.activated && (
        <aside
          className={`video-dock ${expanded ? "expanded" : ""}`}
          aria-label="Now playing video"
        >
          <div className="video-heading">
            <span>ORIGINAL RECORDING</span>
            <button
              className="icon-button"
              aria-label={expanded ? "Minimize video" : "Expand video"}
              onClick={() => setExpanded(!expanded)}
            >
              {expanded ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
            </button>
          </div>
          {track.source === "youtube" ? <YouTubeEngine /> : <AudioEngine />}
          <a
            className="video-credit"
            href={track.sourceLink}
            target="_blank"
            rel="noreferrer"
          >
            {track.sourceCredit}
            <ExternalLink size={12} />
          </a>
        </aside>
      )}
      {s.error && (
        <div className="player-error" role="alert">
          <span>{s.error}</span>
          {track && (
            <a href={track.sourceLink} target="_blank" rel="noreferrer">
              Open source ↗
            </a>
          )}
          <button
            aria-label="Dismiss playback message"
            onClick={() => usePlayer.setState({ error: null })}
          >
            <X size={16} />
          </button>
        </div>
      )}
      <section className="bottom-player" aria-label="Audio player">
        <div className="now-playing">
          <div className={`mini-art ${track?.category ?? "marsiya"}`}>
            <Music2 size={22} />
          </div>
          <div>
            {track ? (
              <Link className="current-title" href={`/item/${track.id}`}>
                {track.title}
              </Link>
            ) : (
              <strong>A moment for remembrance</strong>
            )}
            <span>
              {track ? track.reciter : "Choose a recitation to begin"}
            </span>
          </div>
          {track && (
            <button
              className={`icon-button ${s.favourites.includes(track.id) ? "selected" : ""}`}
              aria-label="Favourite current recording"
              aria-pressed={s.favourites.includes(track.id)}
              onClick={() => s.favourite(track.id)}
            >
              <Heart
                size={18}
                fill={s.favourites.includes(track.id) ? "currentColor" : "none"}
              />
            </button>
          )}
        </div>
        <div className="playback">
          <div className="playback-buttons">
            <button
              className={`icon-button secondary-control ${s.shuffle ? "selected" : ""}`}
              aria-label="Shuffle"
              aria-pressed={s.shuffle}
              onClick={s.setShuffle}
            >
              <Shuffle size={17} />
            </button>
            <button
              className="icon-button"
              aria-label="Previous recording"
              disabled={!track}
              onClick={s.previous}
            >
              <SkipBack size={20} fill="currentColor" />
            </button>
            <button
              className="main-play"
              aria-label={s.playing ? "Pause" : "Play"}
              onClick={() => {
                if (!s.currentId && !s.queue.length)
                  s.play(tracks.slice(0, 20).map((t) => t.id));
                else s.toggle();
              }}
            >
              {s.playing ? (
                <Pause size={20} fill="currentColor" />
              ) : (
                <Play size={20} fill="currentColor" />
              )}
            </button>
            <button
              className="icon-button"
              aria-label="Next recording"
              disabled={!track}
              onClick={() => s.next()}
            >
              <SkipForward size={20} fill="currentColor" />
            </button>
            <button
              className={`icon-button secondary-control ${s.repeat !== "off" ? "selected" : ""}`}
              aria-label={`Repeat: ${s.repeat}`}
              onClick={s.setRepeat}
            >
              {s.repeat === "one" ? (
                <Repeat1 size={17} />
              ) : (
                <Repeat size={17} />
              )}
            </button>
          </div>
          <div className="progress">
            <span>{formatTime(s.position)}</span>
            <input
              aria-label="Seek recording"
              type="range"
              min="0"
              max={s.duration || 1}
              value={Math.min(s.position, s.duration || 1)}
              step="1"
              disabled={!s.duration}
              onChange={(e) => s.seek(Number(e.target.value))}
            />
            <span>
              {s.duration
                ? formatTime(s.duration)
                : (track?.duration ?? "0:00")}
            </span>
          </div>
        </div>
        <div className="player-tools">
          <Volume2 size={18} />
          <input
            aria-label="Volume"
            type="range"
            min="0"
            max="100"
            value={s.volume}
            onChange={(e) => s.setVolume(Number(e.target.value))}
          />
          <span className="divider" />
          <Link className="icon-button" href="/queue" aria-label="Open queue">
            <ListMusic size={21} />
            <small>{s.queue.length}</small>
          </Link>
        </div>
      </section>
    </>
  );
}
