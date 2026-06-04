"use client";

import { useEffect, useState } from "react";
import { fetchProjectOptions, type ProjectOptions } from "@/lib/api/projects";

/** Loads the project / work-type options for the entry modal dropdowns. */
export function useProjects() {
  const [options, setOptions] = useState<ProjectOptions>({
    projects: [],
    workTypes: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetchProjectOptions()
      .then((result) => active && setOptions(result))
      .catch(() => active && setOptions({ projects: [], workTypes: [] }))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  return { ...options, loading };
}
