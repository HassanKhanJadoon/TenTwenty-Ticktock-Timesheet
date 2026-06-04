import { describe, expect, it } from "vitest";
import { addDays, formatDayLabel, formatWeekRange, parseISO, toISO } from "./date";

describe("date helpers", () => {
  it("formats a range within a single month", () => {
    expect(formatWeekRange("2024-01-01", "2024-01-05")).toBe("1 - 5 January, 2024");
  });

  it("formats a range spanning two months", () => {
    expect(formatWeekRange("2024-01-29", "2024-02-02")).toBe(
      "29 January - 2 February, 2024",
    );
  });

  it("formats a short day label", () => {
    expect(formatDayLabel("2024-01-21")).toBe("Jan 21");
  });

  it("adds days across a month boundary in UTC", () => {
    expect(toISO(addDays(parseISO("2024-01-31"), 1))).toBe("2024-02-01");
  });
});
