import { describe, expect, it } from "vitest";
import { hasErrors, validateEntry } from "./validation";

describe("validateEntry", () => {
  it("flags every empty required field", () => {
    const errors = validateEntry({});
    expect(errors.project).toBeDefined();
    expect(errors.typeOfWork).toBeDefined();
    expect(errors.description).toBeDefined();
    expect(errors.hours).toBeDefined();
    expect(hasErrors(errors)).toBe(true);
  });

  it("rejects hours that are zero, negative or above 24", () => {
    const base = { project: "p", typeOfWork: "t", description: "d" };
    expect(validateEntry({ ...base, hours: 0 }).hours).toBeDefined();
    expect(validateEntry({ ...base, hours: -3 }).hours).toBeDefined();
    expect(validateEntry({ ...base, hours: 25 }).hours).toBeDefined();
  });

  it("treats a whitespace-only description as empty", () => {
    const errors = validateEntry({
      project: "p",
      typeOfWork: "t",
      description: "   ",
      hours: 8,
    });
    expect(errors.description).toBeDefined();
  });

  it("passes a fully valid entry", () => {
    const errors = validateEntry({
      project: "Homepage Development",
      typeOfWork: "Bug fixes",
      description: "Fixed the navbar",
      hours: 8,
    });
    expect(hasErrors(errors)).toBe(false);
  });
});
