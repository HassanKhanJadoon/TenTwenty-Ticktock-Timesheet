import { apiFetch } from "./client";

export interface ProjectOptions {
  projects: string[];
  workTypes: string[];
}

/** Fetch the dropdown options for the entry modal. */
export function fetchProjectOptions(): Promise<ProjectOptions> {
  return apiFetch("/api/projects");
}
