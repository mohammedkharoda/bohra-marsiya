import { test } from "node:test";
import assert from "node:assert/strict";
import { tracks } from "../lib/data";
import { categories, occasions } from "../lib/catalogue";
test("catalogue sources are unique, well formed and credited", () => {
  assert.equal(new Set(tracks.map((t) => t.id)).size, tracks.length);
  assert.equal(new Set(tracks.map((t) => t.youtubeId)).size, tracks.length);
  for (const t of tracks) {
    assert.ok(t.title.length > 2, t.id);
    assert.ok(t.sourceCredit, t.id);
    assert.ok(
      categories.some((c) => c.slug === t.category),
      t.id,
    );
    assert.ok(occasions[t.occasion], t.id);
    assert.match(t.youtubeId!, /^[A-Za-z0-9_-]{11}$/, t.id);
    assert.equal(
      t.sourceLink,
      `https://www.youtube.com/watch?v=${t.youtubeId}`,
    );
    assert.match(t.duration, /^(\d+:)?\d+:\d{2}$/, t.id);
    assert.equal(t.audioUrl, null);
  }
});
test("every category has an actual recording", () => {
  for (const c of categories)
    assert.ok(tracks.filter((t) => t.category === c.slug).length >= 10, c.slug);
});
