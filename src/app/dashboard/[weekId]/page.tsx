import { WeekDetailView } from "@/components/timesheet/WeekDetailView";

export default async function WeekPage({
  params,
}: {
  params: Promise<{ weekId: string }>;
}) {
  const { weekId } = await params;
  return <WeekDetailView weekId={weekId} />;
}
