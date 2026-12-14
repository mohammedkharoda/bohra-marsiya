"use client";
import { useEffect, useRef, useState } from "react";
import { usePlayer } from "@/lib/playerStore";
import { trackById } from "@/lib/data";
type YTPlayer = {
  loadVideoById: (id: string) => void;
  cueVideoById: (id: string) => void;
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (time: number, ahead: boolean) => void;
  setVolume: (v: number) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  destroy: () => void;
};
declare global {
  interface Window {
    YT?: { Player: new (el: HTMLElement, options: object) => YTPlayer };
    onYouTubeIframeAPIReady?: () => void;
  }
}
let apiPromise: Promise<void> | undefined;
function loadAPI() {
  if (window.YT?.Player) return Promise.resolve();
  if (!apiPromise)
    apiPromise = new Promise<void>((resolve, reject) => {
      window.onYouTubeIframeAPIReady = resolve;
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.onerror = () => {
        apiPromise = undefined;
        reject(
          new Error(
            "YouTube could not load. Check your connection and try again.",
          ),
        );
      };
      document.head.appendChild(script);
    });
  return apiPromise;
}
export function YouTubeEngine() {
  const container = useRef<HTMLDivElement>(null),
    player = useRef<YTPlayer | null>(null);
  const [ready, setReady] = useState(false);
  const currentId = usePlayer((s) => s.currentId),
    playing = usePlayer((s) => s.playing),
    volume = usePlayer((s) => s.volume);
  const revision = usePlayer((s) => s.revision),
    request = usePlayer((s) => s.seekRequest);
  useEffect(() => {
    let disposed = false,
      timer: ReturnType<typeof setInterval> | undefined;
    loadAPI()
      .then(() => {
        if (disposed || !container.current || !window.YT) return;
        const el = document.createElement("div");
        container.current.appendChild(el);
        player.current = new window.YT.Player(el, {
          host: "https://www.youtube-nocookie.com",
          width: "100%",
          height: "100%",
          playerVars: {
            playsinline: 1,
            controls: 1,
            origin: window.location.origin,
            rel: 0,
          },
          events: {
            onReady: () => {
              if (!disposed) setReady(true);
            },
            onStateChange: (event: { data: number }) => {
              if (disposed) return;
              if (event.data === 0) usePlayer.getState().next(true);
              else if (event.data === 1)
                usePlayer.setState({ playing: true, error: null });
              else if (event.data === 2) usePlayer.setState({ playing: false });
            },
            onAutoplayBlocked: () =>
              usePlayer.setState({
                playing: false,
                error:
                  "Your browser blocked playback. Tap the bottom play button to continue, or open the original recording.",
              }),
            onError: () =>
              usePlayer.setState({
                playing: false,
                error:
                  "This recording cannot play here. Open the original on YouTube, or skip to the next recording.",
              }),
          },
        });
        timer = setInterval(() => {
          const p = player.current;
          if (p?.getCurrentTime && p?.getDuration)
            usePlayer.setState({
              position: p.getCurrentTime() || 0,
              duration: p.getDuration() || 0,
            });
        }, 700);
      })
      .catch((error) =>
        usePlayer.setState({ error: String(error.message), playing: false }),
      );
    return () => {
      disposed = true;
      clearInterval(timer);
      player.current?.destroy();
      player.current = null;
    };
  }, []);
  useEffect(() => {
    const id = currentId ? trackById[currentId]?.youtubeId : null;
    if (!ready || !id || !player.current) return;
    if (usePlayer.getState().playing) player.current.loadVideoById(id);
    else player.current.cueVideoById(id);
  }, [currentId, ready, revision]);
  useEffect(() => {
    if (ready) {
      if (playing) player.current?.playVideo();
      else player.current?.pauseVideo();
    }
  }, [playing, ready]);
  useEffect(() => {
    if (ready) player.current?.setVolume(volume);
  }, [volume, ready]);
  useEffect(() => {
    if (ready && request.nonce) player.current?.seekTo(request.time, true);
  }, [request, ready]);
  return (
    <div
      className="youtube-frame"
      ref={container}
      aria-label="YouTube video player"
    />
  );
}
