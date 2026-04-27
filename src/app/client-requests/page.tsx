"use client";

import { useMemo, useState } from "react";

import { ArrowRightLeft, FileText, FolderPlus, Plus, Trash2 } from "lucide-react";

import { AppShell } from "@/components/AppShell";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { EmptyState } from "@/components/EmptyState";
import { GlassCard } from "@/components/GlassCard";
import { Modal } from "@/components/Modal";
import { Select } from "@/components/Select";
import { useAppStore } from "@/lib/store";
import type { ClientRequest } from "@/lib/types";

const statuses: ClientRequest["status"][] = [
  "New",
  "Reviewed",
  "Proposal Drafted",
  "Converted to Project",
  "Converted to Finance",
  "Archived",
];

export default function ClientRequestsPage() {
  const { state, actions } = useAppStore();
  const [selected, setSelected] = useState<ClientRequest | null>(null);

  const latestUrgent = useMemo(
    () =>
      state.clientRequests.filter((request) => request.priority === "Urgent" || request.status === "New"),
    [state.clientRequests],
  );

  function convertToFinance(request: ClientRequest) {
    actions.convertClientRequestToFinance(request.id);
  }

  return (
    <AppShell
      action={
        <Button icon={<Plus size={16} />} onClick={() => actions.setAlert("info", "Use the public portal to submit a new requirement.")}>
          New Portal Link
        </Button>
      }
      subtitle="Review inbound client requirements, update their state, and convert them into active work."
      title="Client requests"
    >
      <div className="stack">
        <GlassCard subtitle="Fast visibility into newly submitted or urgent requirements." title="Request overview">
          <div className="stats-grid">
            <div className="stat-card">
              <span className="stat-card__label">Total Requests</span>
              <strong>{state.clientRequests.length}</strong>
              <p>All portal submissions stored locally.</p>
            </div>
            <div className="stat-card">
              <span className="stat-card__label">New Requests</span>
              <strong>{state.clientRequests.filter((request) => request.status === "New").length}</strong>
              <p>Fresh inbound leads awaiting review.</p>
            </div>
            <div className="stat-card">
              <span className="stat-card__label">Urgent Deadlines</span>
              <strong>{latestUrgent.length}</strong>
              <p>Requests marked urgent or still brand new.</p>
            </div>
            <div className="stat-card">
              <span className="stat-card__label">Converted</span>
              <strong>{state.clientRequests.filter((request) => request.status.includes("Converted")).length}</strong>
              <p>Requests already moved into ops or finance.</p>
            </div>
          </div>
        </GlassCard>

        <GlassCard subtitle="View details, edit status, delete entries, or convert to downstream records." title="Admin queue">
          {state.clientRequests.length === 0 ? (
            <EmptyState
              ctaLabel="Open Portal"
              description="No client requests yet. Share the requirement portal with prospects."
              href="/client-request"
              title="No client requests"
            />
          ) : (
            <div className="entity-grid">
              {state.clientRequests.map((request) => (
                <div className="entity-card" key={request.id}>
                  <div className="entity-card__header">
                    <div>
                      <p className="entity-card__eyebrow">{request.projectType}</p>
                      <h3>{request.clientName}</h3>
                      <p className="entity-card__muted">{request.companyName}</p>
                    </div>
                    <div className="entity-card__badges">
                      <Badge tone={request.priority === "Urgent" ? "danger" : request.priority === "High" ? "warning" : "cyan"}>
                        {request.priority}
                      </Badge>
                      <Badge tone="purple">{request.status}</Badge>
                    </div>
                  </div>
                  <p className="entity-card__body">{request.requirementDescription}</p>
                  <div className="metric-row">
                    <div>
                      <span>Budget</span>
                      <strong>{request.budgetRange}</strong>
                    </div>
                    <div>
                      <span>Deadline</span>
                      <strong>{request.deadline || "Flexible"}</strong>
                    </div>
                  </div>
                  <div className="entity-card__actions">
                    <Button onClick={() => setSelected(request)} variant="secondary">
                      View Details
                    </Button>
                    <Button icon={<FolderPlus size={16} />} onClick={() => actions.convertClientRequestToProject(request.id)}>
                      Convert to Project
                    </Button>
                    <Button icon={<FileText size={16} />} onClick={() => convertToFinance(request)} variant="ghost">
                      Convert to Finance
                    </Button>
                    <Button icon={<Trash2 size={16} />} onClick={() => actions.deleteClientRequest(request.id)} variant="danger">
                      Delete
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </GlassCard>
      </div>

      <Modal
        description="Review client details, files, and update the internal processing status."
        onClose={() => setSelected(null)}
        open={Boolean(selected)}
        title={selected ? `${selected.clientName} requirement` : "Requirement details"}
      >
        {selected ? (
          <div className="stack">
            <div className="form-grid">
              <div className="field">
                <span className="field__label">Contact</span>
                <div className="field__control field__control--textarea" style={{ minHeight: "auto" }}>
                  {selected.email}
                  <br />
                  {selected.phone}
                  <br />
                  Preferred: {selected.preferredContactMethod}
                </div>
              </div>
              <div className="field">
                <span className="field__label">Budget / deadline</span>
                <div className="field__control field__control--textarea" style={{ minHeight: "auto" }}>
                  {selected.budgetRange}
                  <br />
                  {selected.deadline || "Flexible deadline"}
                </div>
              </div>
              <div className="field">
                <span className="field__label">Requirement</span>
                <div className="field__control field__control--textarea">
                  {selected.requirementDescription}
                </div>
              </div>
              <div className="field">
                <span className="field__label">Reference links</span>
                <div className="field__control field__control--textarea">
                  {selected.referenceLinks || "No references shared."}
                </div>
              </div>
              <Select
                label="Status"
                onChange={(event) => {
                  actions.updateClientRequestStatus(selected.id, event.target.value as ClientRequest["status"]);
                  setSelected((current) => (current ? { ...current, status: event.target.value as ClientRequest["status"] } : current));
                }}
                options={statuses.map((item) => ({ label: item, value: item }))}
                value={selected.status}
              />
            </div>

            <div className="file-list">
              {selected.files.length > 0 ? (
                selected.files.map((file) => (
                  <div className="file-item" key={file.id}>
                    <div>
                      <strong>{file.name}</strong>
                      <p>{(file.size / 1024).toFixed(1)} KB</p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="muted-copy">No files were attached.</p>
              )}
            </div>

            <div className="entity-card__actions">
              <Button icon={<ArrowRightLeft size={16} />} onClick={() => actions.updateClientRequestStatus(selected.id, "Proposal Drafted")}>
                Mark Proposal Drafted
              </Button>
              <Button icon={<FolderPlus size={16} />} onClick={() => actions.convertClientRequestToProject(selected.id)} variant="secondary">
                Convert to Project
              </Button>
            </div>
          </div>
        ) : null}
      </Modal>
    </AppShell>
  );
}
