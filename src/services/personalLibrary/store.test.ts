import { afterEach, describe, expect, it } from "vitest";
import {
  FONT_DEFAULT,
  FONT_MAX,
  FONT_MIN,
  getFavorites,
  getFontSize,
  getRecent,
  recordView,
  setFontSize,
  toggleFavorite,
} from "@/services/personalLibrary/store";
import {
  addHymnToService,
  createService,
  getService,
  moveHymnInService,
  removeHymnFromService,
} from "@/services/worship/store";

afterEach(() => {
  localStorage.clear();
});

describe("personal library storage", () => {
  it("toggles favourites and ignores invalid stored numbers", () => {
    localStorage.setItem("luo-hymn-favorites", JSON.stringify([1, 1.5, 0, 268, "2"]));
    expect(getFavorites()).toEqual([1]);
    expect(toggleFavorite(2)).toEqual([1, 2]);
    expect(toggleFavorite(1)).toEqual([2]);
  });

  it("keeps recent hymns unique and newest first", () => {
    recordView(1);
    recordView(2);
    recordView(1);
    expect(getRecent()).toEqual([1, 2]);
  });

  it("uses a safe font-size default and clamps saved values", () => {
    expect(getFontSize()).toBe(FONT_DEFAULT);
    setFontSize(FONT_MAX + 10);
    expect(getFontSize()).toBe(FONT_MAX);
    setFontSize(FONT_MIN - 10);
    expect(getFontSize()).toBe(FONT_MIN);
  });
});

describe("worship service storage", () => {
  it("creates a service and supports add, reorder and remove", () => {
    const service = createService("Sunday service", "2026-11-29");
    addHymnToService(service.id, 1);
    addHymnToService(service.id, 2);
    addHymnToService(service.id, 1);
    moveHymnInService(service.id, 0, 1);
    expect(getService(service.id)?.hymns).toEqual([2, 1]);
    removeHymnFromService(service.id, 2);
    expect(getService(service.id)?.hymns).toEqual([1]);
  });

  it("ignores invalid hymn numbers and invalid reorder indexes", () => {
    const service = createService("Test", "2026-11-29");
    addHymnToService(service.id, 999);
    addHymnToService(service.id, 3);
    moveHymnInService(service.id, 9, 0);
    expect(getService(service.id)?.hymns).toEqual([3]);
  });
});
