"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { Modal } from "@/components/ui/Modal";
import { NumberStepper } from "@/components/ui/NumberStepper";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { ApiError } from "@/lib/api/client";
import { hasErrors, validateEntry, type EntryErrors } from "@/lib/validation";
import type { TimesheetEntry } from "@/types";

export interface EntryFormValues {
  project: string;
  typeOfWork: string;
  description: string;
  hours: number;
}

interface EntryModalProps {
  mode: "add" | "edit";
  initialEntry?: TimesheetEntry;
  projects: string[];
  workTypes: string[];
  onClose: () => void;
  onSubmit: (values: EntryFormValues) => Promise<void>;
}

const DEFAULT_HOURS = 12;

export function EntryModal({
  mode,
  initialEntry,
  projects,
  workTypes,
  onClose,
  onSubmit,
}: EntryModalProps) {
  const [project, setProject] = useState(initialEntry?.project ?? "");
  const [typeOfWork, setTypeOfWork] = useState(initialEntry?.typeOfWork ?? "");
  const [description, setDescription] = useState(initialEntry?.description ?? "");
  const [hours, setHours] = useState(initialEntry?.hours ?? DEFAULT_HOURS);
  const [errors, setErrors] = useState<EntryErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const isEdit = mode === "edit";

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const values: EntryFormValues = { project, typeOfWork, description, hours };

    const validation = validateEntry(values);
    setErrors(validation);
    if (hasErrors(validation)) return;

    setSubmitting(true);
    setFormError(null);
    try {
      await onSubmit(values);
      onClose();
    } catch (err) {
      // Surface server-side field errors (422) or a generic message.
      if (err instanceof ApiError && err.fieldErrors) {
        setErrors(err.fieldErrors);
      } else {
        setFormError(err instanceof Error ? err.message : "Something went wrong.");
      }
      setSubmitting(false);
    }
  }

  return (
    <Modal
      open
      onClose={() => !submitting && onClose()}
      title={isEdit ? "Edit Entry" : "Add New Entry"}
      footer={
        <>
          <Button type="submit" form="entry-form" loading={submitting}>
            {isEdit ? "Save changes" : "Add entry"}
          </Button>
          <Button type="button" variant="secondary" onClick={onClose} disabled={submitting}>
            Cancel
          </Button>
        </>
      }
    >
      <form id="entry-form" onSubmit={handleSubmit} noValidate className="space-y-4">
        {formError && (
          <div role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
            {formError}
          </div>
        )}

        <Field
          label="Select Project"
          htmlFor="project"
          required
          info="Choose the project this work belongs to."
          error={errors.project}
        >
          <Select
            id="project"
            placeholder="Project Name"
            options={projects.map((p) => ({ label: p, value: p }))}
            value={project}
            invalid={!!errors.project}
            onChange={(event) => setProject(event.target.value)}
          />
        </Field>

        <Field
          label="Type of Work"
          htmlFor="typeOfWork"
          required
          info="What kind of work did you do?"
          error={errors.typeOfWork}
        >
          <Select
            id="typeOfWork"
            placeholder="Select type of work"
            options={workTypes.map((w) => ({ label: w, value: w }))}
            value={typeOfWork}
            invalid={!!errors.typeOfWork}
            onChange={(event) => setTypeOfWork(event.target.value)}
          />
        </Field>

        <Field
          label="Task description"
          htmlFor="description"
          required
          hint="A note for extra info"
          error={errors.description}
        >
          <Textarea
            id="description"
            placeholder="Write text here ..."
            value={description}
            invalid={!!errors.description}
            onChange={(event) => setDescription(event.target.value)}
          />
        </Field>

        <Field label="Hours" htmlFor="hours" required error={errors.hours}>
          <NumberStepper
            id="hours"
            value={hours}
            onChange={setHours}
            min={0}
            max={24}
            invalid={!!errors.hours}
          />
        </Field>
      </form>
    </Modal>
  );
}
