import { describe, expect, it } from "vitest";
import { normalize, searchHymns } from "@/services/search/hymnSearch";
import type { Hymn } from "@/types/hymn";

const hymns: Hymn[] = [
  { number: 1, title: "Wende Yesu", lyrics: "Yesu e Ruothwa" },
  { number: 12, title: "Pak gi Dend", lyrics: "Wapaki Nyasaye" },
  { number: 267, title: "Wimbo Wa Taifa", lyrics: "Ee Mungu nguvu yetu" },
];

describe("hymn search", () => {
  it("normalizes case, accents, punctuation and apostrophes", () => {
    expect(normalize("YESU, Ruodh’wa!")).toBe("yesu ruodhwa");
  });

  it("prioritizes an exact hymn number", () => {
    expect(searchHymns(hymns, "12")[0].hymn.number).toBe(12);
  });

  it("finds title and lyric matches", () => {
    expect(searchHymns(hymns, "Pak")[0].hymn.number).toBe(12);
    expect(searchHymns(hymns, "nguvu")[0].hymn.number).toBe(267);
  });

  it("returns every hymn in original order for an empty query", () => {
    expect(searchHymns(hymns, "").map((r) => r.hymn.number)).toEqual([1, 12, 267]);
  });

  it("returns no results for an unmatched query", () => {
    expect(searchHymns(hymns, "zzqzx-unmatched")).toEqual([]);
  });
});
