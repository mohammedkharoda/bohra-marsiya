import { test } from "node:test";
import assert from "node:assert/strict";
import { usePlayer } from "../lib/playerStore";
import { tracks, formatTime } from "../lib/data";
const ids = tracks.slice(0, 4).map((t) => t.id);
const reset = () =>
  usePlayer.setState({
    queue: [],
    currentId: null,
    playing: false,
    position: 0,
    duration: 0,
    shuffle: false,
    repeat: "off",
    history: [],
    favourites: [],
  });
test("queue auto-advances and stops at the final recording", () => {
  reset();
  usePlayer.getState().play(ids);
  for (let i = 1; i < ids.length; i++) {
    usePlayer.getState().next(true);
    assert.equal(usePlayer.getState().currentId, ids[i]);
  }
  usePlayer.getState().next(true);
  assert.equal(usePlayer.getState().playing, false);
  assert.equal(usePlayer.getState().currentId, ids.at(-1));
});
test("repeat one restarts only on ended, and manual next still advances", () => {
  reset();
  usePlayer.getState().play(ids);
  usePlayer.setState({ repeat: "one" });
  const revision = usePlayer.getState().revision;
  usePlayer.getState().next(true);
  assert.equal(usePlayer.getState().currentId, ids[0]);
  assert.ok(usePlayer.getState().revision > revision);
  usePlayer.getState().next();
  assert.equal(usePlayer.getState().currentId, ids[1]);
});
test("repeat all wraps, including a queue with only one recording", () => {
  reset();
  usePlayer.getState().play(ids, ids.at(-1));
  usePlayer.setState({ repeat: "all" });
  usePlayer.getState().next(true);
  assert.equal(usePlayer.getState().currentId, ids[0]);
  usePlayer.getState().play([ids[0]]);
  usePlayer.getState().next(true);
  assert.equal(usePlayer.getState().playing, true);
});
test("shuffle visits every item once before stopping", () => {
  reset();
  usePlayer.getState().play(ids);
  usePlayer.setState({ shuffle: true });
  const visited = [ids[0]];
  for (let i = 1; i < ids.length; i++) {
    usePlayer.getState().next(true);
    visited.push(usePlayer.getState().currentId!);
  }
  assert.equal(new Set(visited).size, ids.length);
  usePlayer.getState().next(true);
  assert.equal(usePlayer.getState().playing, false);
});
test("play next moves existing items and preserves the active recording", () => {
  reset();
  usePlayer.getState().play(ids);
  usePlayer.getState().add(ids[3], true);
  assert.deepEqual(usePlayer.getState().queue, [
    ids[0],
    ids[3],
    ids[1],
    ids[2],
  ]);
  assert.equal(usePlayer.getState().currentId, ids[0]);
  usePlayer.getState().reorder(0, 3);
  assert.equal(usePlayer.getState().currentId, ids[0]);
  usePlayer.getState().remove(ids[0]);
  assert.equal(usePlayer.getState().currentId, ids[2]);
});
test("invalid catalogue IDs are ignored and favourites toggle", () => {
  reset();
  usePlayer.getState().play(["invalid", ids[0], ids[0]]);
  assert.deepEqual(usePlayer.getState().queue, [ids[0]]);
  usePlayer.getState().add("invalid");
  assert.equal(usePlayer.getState().queue.length, 1);
  usePlayer.getState().favourite(ids[0]);
  assert.deepEqual(usePlayer.getState().favourites, [ids[0]]);
  usePlayer.getState().favourite(ids[0]);
  assert.deepEqual(usePlayer.getState().favourites, []);
});
test("seeking is clamped and previous restarts a partially played recording", () => {
  reset();
  usePlayer.getState().play(ids);
  usePlayer.setState({ duration: 100, position: 10 });
  usePlayer.getState().seek(500);
  assert.equal(usePlayer.getState().position, 100);
  usePlayer.getState().previous();
  assert.equal(usePlayer.getState().seekRequest.time, 0);
  assert.equal(formatTime(125), "2:05");
  assert.equal(formatTime(Infinity), "0:00");
  assert.equal(formatTime(3939), "1:05:39");
});
