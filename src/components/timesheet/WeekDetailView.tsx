"use client";

import { useState } from "react";
import Link from "next/link";
import { Spinner } from "@/components/ui/Spinner";
import { DayGroup } from "./DayGroup";
import { EntryModal, type EntryFormValues } from "./EntryModal";
import { ProgressBar } from "./ProgressBar";
import { WEEKLY_TARGET_HOURS } from "@/constants";
import { useProjects } from "@/hooks/useProjects";
import { useWeekDetail } from "@/hooks/useWeekDetail";
import { createEntry, deleteEntry, updateEntry } from "@/lib/api/entries";
import { addDays, formatWeekRange, parseISO, toISO } from "@/lib/date";
import type { EntryInput, TimesheetEntry } from "@/types";

type ModalState =
  | { mode: "add"; date: string }
  | { mode: "edit"; date: string; entry: TimesheetEntry }
  | null;

export function WeekDetailView({ weekId }: { weekId: string }) {
  const { detail, loading, error, reload } = useWeekDetail(weekId);
  const { projects, workTypes } = useProjects();
  const [modal, setModal] = useState<ModalState>(null);

  if (loading) {
    return (
      <CenteredCard>
        <span className="inline-flex items-center gap-2 text-sm text-muted">
          <Spinner className="h-5 w-5 text-primary" /> Loading timesheet…
        </span>
      </CenteredCard>
    );
  }

  if (error || !detail) {
    return (
      <CenteredCard>
        <p className="text-sm text-red-600">{error ?? "This week could not be found."}</p>
        <Link href="/dashboard" className="mt-3 text-sm font-semibold text-primary hover:underline">
          ← Back to timesheets
        </Link>
      </CenteredCard>
    );
  }

  const { week, entries } = detail;
  const days = Array.from({ length: 5 }, (_, i) =>
    toISO(addDays(parseISO(week.startDate), i)),
  );

  async function handleSubmit(values: EntryFormValues) {
    if (!modal) return;
    const input: EntryInput = { date: modal.date, ...values };
    if (modal.mode === "add") {
      await createEntry(weekId, input);
    } else {
      await updateEntry(weekId, modal.entry.id, input);
    }
    reload();
  }

  async function handleDelete(entry: TimesheetEntry) {
    try {
      await deleteEntry(weekId, entry.id);
    } finally {
      reload();
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
      <Link
        href="/dashboard"
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-ink"
      >
        ← Timesheets
      </Link>

      <section className="rounded-xl border border-line bg-white p-5 shadow-sm sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-ink sm:text-2xl">This week&apos;s timesheet</h1>
            <p className="mt-1 text-sm text-muted">
              {formatWeekRange(week.startDate, week.endDate)}
            </p>
          </div>
          <ProgressBar value={week.totalHours} target={WEEKLY_TARGET_HOURS} />
        </div>

        <div className="mt-8 space-y-6">
          {days.map((day) => (
            <DayGroup
              key={day}
              date={day}
              entries={entries.filter((entry) => entry.date === day)}
              onAdd={() => setModal({ mode: "add", date: day })}
              onEdit={(entry) => setModal({ mode: "edit", date: entry.date, entry })}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </section>

      {modal && (
        <EntryModal
          mode={modal.mode}
          initialEntry={modal.mode === "edit" ? modal.entry : undefined}
          projects={projects}
          workTypes={workTypes}
          onClose={() => setModal(null)}
          onSubmit={handleSubmit}
        />
      )}
    </div>
  );
}

function CenteredCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col items-center justify-center rounded-xl border border-line bg-white p-12 text-center shadow-sm">
        {children}
      </div>
    </div>
  );
}
