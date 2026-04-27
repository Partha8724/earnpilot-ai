"use client";

import { AppShell } from "@/components/AppShell";
import { ProposalEditor } from "@/components/ProposalEditor";

export default function ProposalsPage() {
  return (
    <AppShell
      subtitle="Generate proposal drafts, refine the message, and mark each send with confidence."
      title="Proposals workspace"
    >
      <ProposalEditor />
    </AppShell>
  );
}
