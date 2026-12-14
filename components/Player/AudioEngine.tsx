"use client";
import { useEffect, useRef } from "react";
import { usePlayer } from "@/lib/playerStore";
import { trackById } from "@/lib/data";
export function AudioEngine() {
  const audio = useRef<HTMLAudioElement>(null);
  const currentId = usePlayer((s) => s.currentId),
    playing = usePlayer((s) => s.playing),
    volume = usePlayer((s) => s.volume);
  const revision = usePlayer((s) => s.revision),
    request = usePlayer((s) => s.seekRequest);
  const url = currentId ? trackById[currentId]?.audioUrl : null;
  useEffect(() => {
    const a = audio.current;
    if (!a) return;
    a.currentTime = 0;
    if (usePlayer.getState().playing)
      a.play().catch(() =>
        usePlayer.setState({
          playing: false,
          error: "Playback was blocked. Tap play to try again.",
        }),
      );
  }, [url, revision]);
  useEffect(() => {
    const a = audio.current;
    if (!a) return;
    if (playing)
      a.play().catch(() =>
        usePlayer.setState({
          playing: false,
          error: "Playback was blocked. Tap play to try again.",
        }),
      );
    else a.pause();
  }, [playing]);
  useEffect(() => {
    if (audio.current) audio.current.volume = volume / 100;
  }, [volume]);
  useEffect(() => {
    if (audio.current && request.nonce)
      audio.current.currentTime = request.time;
  }, [request]);
  return (
    <audio
      ref={audio}
      src={url ?? undefined}
      preload="metadata"
      onEnded={() => usePlayer.getState().next(true)}
      onTimeUpdate={(e) =>
        usePlayer.setState({ position: e.currentTarget.currentTime })
      }
      onLoadedMetadata={(e) =>
        usePlayer.setState({
          duration: Number.isFinite(e.currentTarget.duration)
            ? e.currentTarget.duration
            : 0,
        })
      }
      onPlay={() => usePlayer.setState({ playing: true, error: null })}
      onPause={() => usePlayer.setState({ playing: false })}
      onError={() =>
        usePlayer.setState({
          playing: false,
          error:
            "The audio source is unavailable. Open the original source or skip this recording.",
        })
      }
    />
  );
}
