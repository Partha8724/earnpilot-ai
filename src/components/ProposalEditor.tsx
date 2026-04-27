"use client";

import { useMemo, useState } from "react";

import { Copy, Pencil, Send, Trash2, Wand2 } from "lucide-react";

import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { EmptyState } from "@/components/EmptyState";
import { GlassCard } from "@/components/GlassCard";
import { Input } from "@/components/Input";
import { Modal } from "@/components/Modal";
import { Select } from "@/components/Select";
import { useAppStore } from "@/lib/store";
import type { Proposal } from "@/lib/types";

type ProposalDraft = {
  title: string;
  tone: Proposal["tone"];
  status: Proposal["status"];
  content: string;
};

const toneOptions = [
  { label: "Strategic", value: "Strategic" },
  { label: "Concise", value: "Concise" },
  { label: "Technical", value: "Technical" },
];

const statusOptions = [
  { label: "Draft", value: "Draft" },
  { label: "Saved", value: "Saved" },
  { label: "Sent", value: "Sent" },
  { label: "Won", value: "Won" },
  { label: "Archived", value: "Archived" },
];

export function ProposalEditor() {
  const { state, actions } = useAppStore();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Proposal | null>(null);
  const [query, setQuery] = useState("");
  const [form, setForm] = useState<ProposalDraft>({
    title: "",
    tone: "Strategic",
    status: "Draft",
    content: "",
  });

  const proposals = useMemo(
    () =>
      state.proposals.filter((proposal) =>
        [proposal.title, proposal.content].join(" ").toLowerCase().includes(query.toLowerCase()),
      ),
    [query, state.proposals],
  );

  function openCreate() {
    setEditing(null);
    setForm({ title: "", tone: "Strategic", status: "Draft", content: "" });
    setOpen(true);
  }

  function openEdit(proposal: Proposal) {
    setEditing(proposal);
    setForm({
      title: proposal.title,
      tone: proposal.tone,
      status: proposal.status,
      content: proposal.content,
    });
    setOpen(true);
  }

  function submit() {
    if (editing) {
      actions.editProposal(editing.id, form);
    } else {
      actions.addProposal(form);
    }
    setOpen(false);
  }

  async function copyProposal(content: string) {
    await navigator.clipboard.writeText(content);
    actions.setAlert("success", "Proposal copied to clipboard.");
  }

  return (
    <>
      <GlassCard
        actions={<Button onClick={openCreate}>New Proposal</Button>}
        subtitle="Generate, refine, copy, save, and send proposals."
        title="Proposal workspace"
      >
        <div className="toolbar">
          <input
            className="search-input"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search proposals..."
            value={query}
          />
        </div>
        {proposals.length === 0 ? (
          <EmptyState
            ctaLabel="Generate from Jobs"
            description="Create a proposal from a matched job or draft one manually."
            href="/jobs"
            title="No proposals yet"
          />
        ) : (
          <div className="entity-grid">
            {proposals.map((proposal) => (
              <div className="entity-card" key={proposal.id}>
                <div className="entity-card__header">
                  <div>
                    <p className="entity-card__eyebrow">{proposal.tone}</p>
                    <h3>{proposal.title}</h3>
                  </div>
                  <Badge tone={proposal.status === "Sent" ? "success" : "purple"}>{proposal.status}</Badge>
                </div>
                <p className="entity-card__body">{proposal.content}</p>
                <div className="entity-card__actions">
                  <Button icon={<Pencil size={16} />} onClick={() => openEdit(proposal)} variant="secondary">
                    Edit
                  </Button>
                  <Button icon={<Copy size={16} />} onClick={() => copyProposal(proposal.content)} variant="ghost">
                    Copy
                  </Button>
                  <Button icon={<Send size={16} />} onClick={() => actions.markProposalSent(proposal.id)}>
                    Mark Sent
                  </Button>
                  <Button icon={<Trash2 size={16} />} onClick={() => actions.deleteProposal(proposal.id)} variant="danger">
                    Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </GlassCard>

      <Modal
        description="Build a polished proposal with the right tone and structure."
        onClose={() => setOpen(false)}
        open={open}
        title={editing ? "Edit proposal" : "New proposal"}
      >
        <div className="form-grid">
          <Input label="Title" onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))} value={form.title} />
          <Select
            label="Tone"
            onChange={(event) => setForm((current) => ({ ...current, tone: event.target.value as Proposal["tone"] }))}
            options={toneOptions}
            value={form.tone}
          />
          <Select
            label="Status"
            onChange={(event) => setForm((current) => ({ ...current, status: event.target.value as Proposal["status"] }))}
            options={statusOptions}
            value={form.status}
          />
          <Input
            label="Proposal content"
            onChange={(event) => setForm((current) => ({ ...current, content: event.target.value }))}
            textarea
            value={form.content}
          />
        </div>
        <div className="modal__footer">
          <Button icon={<Wand2 size={16} />} onClick={submit}>
            {editing ? "Save Proposal" : "Create Proposal"}
          </Button>
        </div>
      </Modal>
    </>
  );
}
