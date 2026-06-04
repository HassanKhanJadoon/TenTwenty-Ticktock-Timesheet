import { PlusIcon } from "@/components/icons";

/** The dashed "+ Add new task" row beneath each day's entries. */
export function AddTaskRow({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-line py-3 text-sm font-medium text-muted transition-colors hover:border-dashed hover:border-primary hover:bg-primary-light hover:text-primary"
    >
      <PlusIcon className="h-4 w-4" />
      Add new task
    </button>
  );
}
