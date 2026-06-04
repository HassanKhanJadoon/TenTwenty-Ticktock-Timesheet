import { Badge } from "@/components/ui/Badge";
import { TaskMenu } from "./TaskMenu";
import type { TimesheetEntry } from "@/types";

interface TaskRowProps {
  entry: TimesheetEntry;
  onEdit: () => void;
  onDelete: () => void;
}

export function TaskRow({ entry, onEdit, onDelete }: TaskRowProps) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-lg border border-line bg-white px-4 py-3">
      <span className="min-w-0 flex-1 truncate text-sm text-ink">
        {entry.description}
      </span>
      <div className="flex shrink-0 items-center gap-3">
        <span className="hidden text-xs text-muted sm:inline">{entry.hours} hrs</span>
        <Badge className="bg-primary-light text-primary">{entry.project}</Badge>
        <TaskMenu onEdit={onEdit} onDelete={onDelete} />
      </div>
    </div>
  );
}
