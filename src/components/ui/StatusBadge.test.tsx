import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { StatusBadge } from "./StatusBadge";

describe("StatusBadge", () => {
  it("renders the uppercase label for each status", () => {
    const { rerender } = render(<StatusBadge status="completed" />);
    expect(screen.getByText("COMPLETED")).toBeInTheDocument();

    rerender(<StatusBadge status="incomplete" />);
    expect(screen.getByText("INCOMPLETE")).toBeInTheDocument();

    rerender(<StatusBadge status="missing" />);
    expect(screen.getByText("MISSING")).toBeInTheDocument();
  });
});
