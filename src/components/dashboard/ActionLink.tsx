import Link from "next/link";
import { STATUS_ACTION_LABELS } from "@/constants";
import type { TimesheetStatus } from "@/types";

/** The table action ("View" / "Update" / "Create") depends on status. */
export function ActionLink({
  weekId,
  status,
}: {
  weekId: string;
  status: TimesheetStatus;
}) {
  return (
    <Link
      href={`/dashboard/${weekId}`}
      className="text-sm font-semibold text-primary hover:underline"
    >
      {STATUS_ACTION_LABELS[status]}
    </Link>
  );
}
