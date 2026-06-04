import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { EntryModal } from "./EntryModal";

const projects = ["Homepage Development", "Mobile App"];
const workTypes = ["Bug fixes", "Testing"];

function renderModal(onSubmit = vi.fn().mockResolvedValue(undefined)) {
  render(
    <EntryModal
      mode="add"
      projects={projects}
      workTypes={workTypes}
      onClose={vi.fn()}
      onSubmit={onSubmit}
    />,
  );
  return { onSubmit };
}

describe("EntryModal", () => {
  it("shows validation errors and does not submit when fields are empty", async () => {
    const { onSubmit } = renderModal();

    await userEvent.click(screen.getByRole("button", { name: /add entry/i }));

    expect(await screen.findByText(/please select a project/i)).toBeInTheDocument();
    expect(screen.getByText(/task description is required/i)).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("submits the entered values when the form is valid", async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    renderModal(onSubmit);

    await userEvent.selectOptions(
      screen.getByLabelText(/select project/i),
      "Homepage Development",
    );
    await userEvent.selectOptions(screen.getByLabelText(/type of work/i), "Bug fixes");
    await userEvent.type(screen.getByLabelText(/task description/i), "Built the table");
    await userEvent.click(screen.getByRole("button", { name: /add entry/i }));

    expect(onSubmit).toHaveBeenCalledWith({
      project: "Homepage Development",
      typeOfWork: "Bug fixes",
      description: "Built the table",
      hours: 12,
    });
  });
});
