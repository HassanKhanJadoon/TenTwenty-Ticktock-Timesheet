import { Badge } from "./Badge";
import { STATUS_BADGE_CLASSES, STATUS_LABELS } from "@/constants";
import type { TimesheetStatus } from "@/types";

/** Colour-coded status pill (COMPLETED / INCOMPLETE / MISSING). */
export function StatusBadge({ status }: { status: TimesheetStatus }) {
  return <Badge className={STATUS_BADGE_CLASSES[status]}>{STATUS_LABELS[status]}</Badge>;
}
