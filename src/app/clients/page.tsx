"use client";

import { useState } from "react";

import { Plus } from "lucide-react";

import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/Button";
import { ClientCard } from "@/components/ClientCard";
import { EmptyState } from "@/components/EmptyState";
import { GlassCard } from "@/components/GlassCard";
import { Input } from "@/components/Input";
import { Modal } from "@/components/Modal";
import { Select } from "@/components/Select";
import { getClientProjects, useAppStore } from "@/lib/store";
import type { Client, JobCategory } from "@/lib/types";

const categories: JobCategory[] = [
  "AI Automation",
  "Web Development",
  "Design",
  "Content",
  "Marketing",
  "Operations",
  "Virtual Assistant",
  "Research",
];

export default function ClientsPage() {
  const { state, actions } = useAppStore();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Client | null>(null);
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    notes: "",
    category: "AI Automation" as JobCategory,
  });

  function openCreate() {
    setEditing(null);
    setForm({ name: "", company: "", email: "", phone: "", notes: "", category: "AI Automation" });
    setOpen(true);
  }

  function openEdit(client: Client) {
    setEditing(client);
    setForm(client);
    setOpen(true);
  }

  function submit() {
    if (editing) {
      actions.editClient(editing.id, form);
    } else {
      actions.addClient(form);
    }
    setOpen(false);
  }

  return (
    <AppShell
      action={<Button icon={<Plus size={16} />} onClick={openCreate}>Add Client</Button>}
      subtitle="Keep contact details, project history, and relationship notes in one premium CRM view."
      title="Clients"
    >
      <GlassCard subtitle="Every client record is linked to current and past work." title="Client relationships">
        {state.clients.length === 0 ? (
          <EmptyState description="Create your first client record to start building project history." title="No clients yet" />
        ) : (
          <div className="entity-grid">
            {state.clients.map((client) => (
              <ClientCard
                client={client}
                key={client.id}
                onDelete={() => actions.deleteClient(client.id)}
                onEdit={() => openEdit(client)}
                projects={getClientProjects(client.id, state.projects)}
              />
            ))}
          </div>
        )}
      </GlassCard>

      <Modal
        description="Store contact data, category focus, and notes."
        onClose={() => setOpen(false)}
        open={open}
        title={editing ? "Edit client" : "Add client"}
      >
        <div className="form-grid">
          <Input label="Name" onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} value={form.name} />
          <Input label="Company" onChange={(event) => setForm((current) => ({ ...current, company: event.target.value }))} value={form.company} />
          <Input label="Email" onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))} value={form.email} />
          <Input label="Phone" onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))} value={form.phone} />
          <Select label="Category" onChange={(event) => setForm((current) => ({ ...current, category: event.target.value as JobCategory }))} options={categories.map((item) => ({ label: item, value: item }))} value={form.category} />
          <Input label="Notes" onChange={(event) => setForm((current) => ({ ...current, notes: event.target.value }))} textarea value={form.notes} />
        </div>
        <div className="modal__footer">
          <Button onClick={submit}>{editing ? "Save Client" : "Create Client"}</Button>
        </div>
      </Modal>
    </AppShell>
  );
}
