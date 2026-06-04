import { describe, expect, it } from "vitest";
import { getPaginationItems } from "./pagination";

describe("getPaginationItems", () => {
  it("returns a single page when there is only one", () => {
    expect(getPaginationItems(1, 1)).toEqual([1]);
  });

  it("always keeps the first and last page", () => {
    const items = getPaginationItems(5, 20);
    expect(items[0]).toBe(1);
    expect(items[items.length - 1]).toBe(20);
    expect(items).toContain(5);
    expect(items).toContain("ellipsis");
  });

  it("shows no leading ellipsis near the start", () => {
    expect(getPaginationItems(2, 20).slice(0, 3)).toEqual([1, 2, 3]);
  });
});
