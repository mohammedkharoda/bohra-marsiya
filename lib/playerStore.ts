"use client";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { trackById } from "./data";
export type Repeat = "off" | "one" | "all";
type PlayerState = {
  queue: string[];
  currentId: string | null;
  playing: boolean;
  position: number;
  duration: number;
  volume: number;
  shuffle: boolean;
  repeat: Repeat;
  favourites: string[];
  history: string[];
  error: string | null;
  notice: string;
  seekRequest: { time: number; nonce: number };
  revision: number;
  activated: boolean;
  play: (ids: string[], startId?: string) => void;
  toggle: () => void;
  select: (id: string) => void;
  add: (id: string, next?: boolean) => void;
  remove: (id: string) => void;
  reorder: (from: number, to: number) => void;
  next: (ended?: boolean) => void;
  previous: () => void;
  seek: (time: number) => void;
  setVolume: (volume: number) => void;
  setRepeat: () => void;
  setShuffle: () => void;
  favourite: (id: string) => void;
  clear: () => void;
};
export const usePlayer = create<PlayerState>()(
  persist(
    (set, get) => ({
      queue: [],
      currentId: null,
      playing: false,
      position: 0,
      duration: 0,
      volume: 75,
      shuffle: false,
      repeat: "off",
      favourites: [],
      history: [],
      error: null,
      notice: "",
      revision: 0,
      activated: false,
      seekRequest: { time: 0, nonce: 0 },
      play: (ids, startId) => {
        const queue = [...new Set(ids)].filter((id) => trackById[id]);
        if (!queue.length) return;
        set((s) => ({
          queue,
          currentId: startId && queue.includes(startId) ? startId : queue[0],
          playing: true,
          activated: true,
          position: 0,
          duration: 0,
          error: null,
          history: [],
          revision: s.revision + 1,
        }));
      },
      toggle: () => {
        if (!get().currentId && get().queue.length)
          get().select(get().queue[0]);
        else if (get().currentId)
          set((s) => ({ playing: !s.playing, activated: true, error: null }));
      },
      select: (id) => {
        if (!get().queue.includes(id)) return;
        set((s) => ({
          currentId: id,
          playing: true,
          activated: true,
          position: 0,
          duration: 0,
          error: null,
          revision: s.revision + 1,
        }));
      },
      add: (id, next = false) => {
        if (!trackById[id]) return;
        const s = get();
        if (s.currentId === id) {
          set({ notice: "This recording is already playing." });
          return;
        }
        const queue = s.queue.filter((x) => x !== id);
        if (next)
          queue.splice(
            Math.max(0, queue.indexOf(s.currentId ?? "") + 1),
            0,
            id,
          );
        else queue.push(id);
        set({
          queue,
          notice: next ? "Added to play next." : "Added to your queue.",
        });
      },
      remove: (id) => {
        const s = get(),
          index = s.queue.indexOf(id),
          queue = s.queue.filter((x) => x !== id);
        if (id === s.currentId)
          set({
            queue,
            currentId: queue[Math.min(index, queue.length - 1)] ?? null,
            position: 0,
            duration: 0,
            playing: queue.length > 0 && s.playing,
            error: null,
          });
        else set({ queue });
      },
      reorder: (from, to) => {
        const queue = [...get().queue];
        if (from < 0 || to < 0 || from >= queue.length || to >= queue.length)
          return;
        queue.splice(to, 0, queue.splice(from, 1)[0]);
        set({ queue });
      },
      next: (ended = false) => {
        const s = get();
        if (!s.currentId || !s.queue.length) return;
        if (ended && s.repeat === "one") {
          set({ position: 0, revision: s.revision + 1, playing: true });
          return;
        }
        const index = s.queue.indexOf(s.currentId);
        let next: string | undefined;
        if (s.shuffle) {
          const candidates = s.queue.filter(
            (id) => id !== s.currentId && !s.history.includes(id),
          );
          const pool = candidates.length
            ? candidates
            : s.repeat === "all"
              ? s.queue.filter((id) => id !== s.currentId)
              : [];
          next = pool[Math.floor(Math.random() * pool.length)];
        } else
          next =
            s.queue[index + 1] ?? (s.repeat === "all" ? s.queue[0] : undefined);
        if (!next) {
          if (s.repeat === "all" && s.queue.length === 1) {
            set({ revision: s.revision + 1, position: 0, playing: true });
            return;
          }
          set({ playing: false });
          return;
        }
        set({
          currentId: next,
          playing: true,
          position: 0,
          duration: 0,
          error: null,
          revision: s.revision + 1,
          history:
            s.history.length >= s.queue.length - 1
              ? []
              : [...s.history, s.currentId],
        });
      },
      previous: () => {
        const s = get();
        if (s.position > 3) {
          s.seek(0);
          return;
        }
        const id =
          s.shuffle && s.history.length
            ? s.history.at(-1)
            : (s.queue[s.queue.indexOf(s.currentId ?? "") - 1] ??
              (s.repeat === "all" ? s.queue.at(-1) : s.currentId));
        if (id) {
          s.select(id);
          set({ history: s.history.slice(0, -1) });
        }
      },
      seek: (time) =>
        set((s) => ({
          position: Math.max(0, Math.min(time, s.duration)),
          seekRequest: {
            time: Math.max(0, Math.min(time, s.duration)),
            nonce: s.seekRequest.nonce + 1,
          },
        })),
      setVolume: (volume) =>
        set({ volume: Math.min(100, Math.max(0, volume)) }),
      setRepeat: () =>
        set((s) => ({
          repeat:
            s.repeat === "off" ? "one" : s.repeat === "one" ? "all" : "off",
        })),
      setShuffle: () => set((s) => ({ shuffle: !s.shuffle, history: [] })),
      favourite: (id) => {
        if (trackById[id])
          set((s) => ({
            favourites: s.favourites.includes(id)
              ? s.favourites.filter((x) => x !== id)
              : [...s.favourites, id],
          }));
      },
      clear: () =>
        set({
          queue: [],
          currentId: null,
          playing: false,
          position: 0,
          duration: 0,
          error: null,
          history: [],
        }),
    }),
    {
      name: "bohra-marsiya-library-v1",
      skipHydration: true,
      storage: createJSONStorage(() => ({
        getItem: (key) => {
          try {
            return localStorage.getItem(key);
          } catch {
            return null;
          }
        },
        setItem: (key, value) => {
          try {
            localStorage.setItem(key, value);
          } catch {
            /* Listening remains available when browser storage is disabled. */
          }
        },
        removeItem: (key) => {
          try {
            localStorage.removeItem(key);
          } catch {}
        },
      })),
      partialize: (s) => ({
        queue: s.queue,
        currentId: s.currentId,
        volume: s.volume,
        shuffle: s.shuffle,
        repeat: s.repeat,
        favourites: s.favourites,
      }),
      merge: (persisted, current) => {
        const p = (persisted ?? {}) as Partial<PlayerState>;
        const queue = Array.isArray(p.queue)
          ? [...new Set(p.queue)].filter(
              (id) => typeof id === "string" && trackById[id],
            )
          : [];
        return {
          ...current,
          queue,
          currentId:
            typeof p.currentId === "string" && queue.includes(p.currentId)
              ? p.currentId
              : null,
          favourites: Array.isArray(p.favourites)
            ? p.favourites.filter(
                (id) => typeof id === "string" && trackById[id],
              )
            : [],
          volume:
            typeof p.volume === "number" && Number.isFinite(p.volume)
              ? Math.min(100, Math.max(0, p.volume))
              : 75,
          shuffle: p.shuffle === true,
          repeat: ["off", "one", "all"].includes(p.repeat ?? "")
            ? p.repeat!
            : "off",
        };
      },
    },
  ),
);
