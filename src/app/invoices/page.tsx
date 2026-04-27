"use client";

import { AppShell } from "@/components/AppShell";
import { InvoiceGenerator } from "@/components/InvoiceGenerator";

export default function InvoicesPage() {
  return (
    <AppShell
      subtitle="Generate invoice text, copy it, and track payment completion in the same workspace."
      title="Invoices"
    >
      <InvoiceGenerator />
    </AppShell>
  );
}
