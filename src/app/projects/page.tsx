"use client";

import { AppShell } from "@/components/AppShell";
import { ProjectKanban } from "@/components/ProjectKanban";

export default function ProjectsPage() {
  return (
    <AppShell
      subtitle="Manage active delivery with a premium kanban board, linked tasks, and client context."
      title="Projects board"
    >
      <ProjectKanban />
    </AppShell>
  );
}
