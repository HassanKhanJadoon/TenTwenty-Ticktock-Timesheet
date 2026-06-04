import { formatDayLabel } from "@/lib/date";
import { AddTaskRow } from "./AddTaskRow";
import { TaskRow } from "./TaskRow";
import type { TimesheetEntry } from "@/types";

interface DayGroupProps {
  date: string;
  entries: TimesheetEntry[];
  onAdd: () => void;
  onEdit: (entry: TimesheetEntry) => void;
  onDelete: (entry: TimesheetEntry) => void;
}

/** One day's label + its task rows + the add-task row. */
export function DayGroup({ date, entries, onAdd, onEdit, onDelete }: DayGroupProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:gap-6">
      <div className="shrink-0 pt-2 sm:w-20">
        <span className="text-sm font-semibold text-ink">{formatDayLabel(date)}</span>
      </div>
      <div className="flex-1 space-y-2">
        {entries.map((entry) => (
          <TaskRow
            key={entry.id}
            entry={entry}
            onEdit={() => onEdit(entry)}
            onDelete={() => onDelete(entry)}
          />
        ))}
        <AddTaskRow onClick={onAdd} />
      </div>
    </div>
  );
}
