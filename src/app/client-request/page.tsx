"use client";

import type { ChangeEvent } from "react";
import { useMemo, useState } from "react";

import Link from "next/link";
import { ArrowLeft, FileUp, SendHorizontal, Sparkles, Trash2 } from "lucide-react";

import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { GlassCard } from "@/components/GlassCard";
import { Input } from "@/components/Input";
import { LoadingState } from "@/components/LoadingState";
import { Select } from "@/components/Select";
import { useAppStore } from "@/lib/store";
import type {
  ClientProjectType,
  ClientRequestPriority,
  ContactMethod,
  UploadedFileMeta,
} from "@/lib/types";

const projectTypes: ClientProjectType[] = [
  "Website Development",
  "App Development",
  "Data Entry",
  "AI Automation",
  "Logo / Design",
  "Content Writing",
  "Research",
  "Other",
];

const priorities: ClientRequestPriority[] = ["Low", "Medium", "High", "Urgent"];
const contactMethods: ContactMethod[] = ["Email", "Phone", "WhatsApp"];

export default function ClientRequestPage() {
  const { ready, actions } = useAppStore();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    clientName: "",
    email: "",
    phone: "",
    companyName: "",
    projectType: "Website Development" as ClientProjectType,
    budgetRange: "",
    deadline: "",
    requirementDescription: "",
    referenceLinks: "",
    priority: "Medium" as ClientRequestPriority,
    preferredContactMethod: "Email" as ContactMethod,
  });
  const [files, setFiles] = useState<UploadedFileMeta[]>([]);

  const totalFileSize = useMemo(
    () => files.reduce((sum, file) => sum + file.size, 0),
    [files],
  );

  function onFileChange(event: ChangeEvent<HTMLInputElement>) {
    const selected = Array.from(event.target.files ?? []).map((file) => ({
      id: `${file.name}-${file.lastModified}-${file.size}`,
      name: file.name,
      size: file.size,
      type: file.type,
      lastModified: file.lastModified,
    }));

    setFiles((current) => {
      const existingIds = new Set(current.map((file) => file.id));
      return [...current, ...selected.filter((file) => !existingIds.has(file.id))];
    });

    event.target.value = "";
  }

  function removeFile(id: string) {
    setFiles((current) => current.filter((file) => file.id !== id));
  }

  function submit() {
    actions.addClientRequest({
      ...form,
      files,
    });
    setSubmitted(true);
    setForm({
      clientName: "",
      email: "",
      phone: "",
      companyName: "",
      projectType: "Website Development",
      budgetRange: "",
      deadline: "",
      requirementDescription: "",
      referenceLinks: "",
      priority: "Medium",
      preferredContactMethod: "Email",
    });
    setFiles([]);
  }

  if (!ready) {
    return <LoadingState label="Loading requirement portal..." />;
  }

  return (
    <main className="landing-page">
      <div className="landing-page__backdrop" />
      <nav className="landing-nav">
        <Link className="landing-brand" href="/">
          <span className="landing-brand__mark">
            <Sparkles size={16} />
          </span>
          <span>EARNPILOT AI</span>
        </Link>
        <div className="landing-nav__actions">
          <Link className="button button--secondary" href="/dashboard">
            <ArrowLeft size={16} />
            Dashboard
          </Link>
        </div>
      </nav>

      <section className="hero-landing" style={{ minHeight: "auto", paddingTop: "64px" }}>
        <div className="hero-landing__copy">
          <Badge tone="cyan">Client Requirement Portal</Badge>
          <h1>Submit your project requirement with premium clarity.</h1>
          <p>
            Share your scope, budget, timeline, files, and references. EarnPilot AI will turn your
            request into an internal lead workflow for fast follow-up.
          </p>
        </div>
      </section>

      <section className="landing-grid" style={{ marginBottom: "72px" }}>
        <GlassCard
          className="client-request-form"
          subtitle="All details are stored locally for demo use and immediate admin review."
          title="Project requirement form"
        >
          <div className="form-grid">
            <Input label="Client name" onChange={(event) => setForm((current) => ({ ...current, clientName: event.target.value }))} value={form.clientName} />
            <Input label="Email" onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))} type="email" value={form.email} />
            <Input label="Phone / WhatsApp" onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))} value={form.phone} />
            <Input label="Company name" onChange={(event) => setForm((current) => ({ ...current, companyName: event.target.value }))} value={form.companyName} />
            <Select
              label="Project type"
              onChange={(event) => setForm((current) => ({ ...current, projectType: event.target.value as ClientProjectType }))}
              options={projectTypes.map((item) => ({ label: item, value: item }))}
              value={form.projectType}
            />
            <Input label="Budget range" onChange={(event) => setForm((current) => ({ ...current, budgetRange: event.target.value }))} placeholder="₹60,000 - ₹1,20,000" value={form.budgetRange} />
            <Input label="Deadline" onChange={(event) => setForm((current) => ({ ...current, deadline: event.target.value }))} type="date" value={form.deadline} />
            <Select
              label="Priority level"
              onChange={(event) => setForm((current) => ({ ...current, priority: event.target.value as ClientRequestPriority }))}
              options={priorities.map((item) => ({ label: item, value: item }))}
              value={form.priority}
            />
            <Select
              label="Preferred contact method"
              onChange={(event) => setForm((current) => ({ ...current, preferredContactMethod: event.target.value as ContactMethod }))}
              options={contactMethods.map((item) => ({ label: item, value: item }))}
              value={form.preferredContactMethod}
            />
            <Input label="Reference links" onChange={(event) => setForm((current) => ({ ...current, referenceLinks: event.target.value }))} placeholder="Comma-separated URLs" value={form.referenceLinks} />
            <Input
              label="Requirement description"
              onChange={(event) => setForm((current) => ({ ...current, requirementDescription: event.target.value }))}
              textarea
              value={form.requirementDescription}
            />
          </div>

          <label className="upload-zone">
            <input hidden multiple onChange={onFileChange} type="file" />
            <div className="upload-zone__inner">
              <FileUp size={22} />
              <strong>Upload reference files</strong>
              <p>Select files locally. Metadata is stored in the workspace without backend upload.</p>
              <span className="button button--secondary">Choose Files</span>
            </div>
          </label>

          {files.length > 0 ? (
            <div className="file-list">
              {files.map((file) => (
                <div className="file-item" key={file.id}>
                  <div>
                    <strong>{file.name}</strong>
                    <p>
                      {(file.size / 1024).toFixed(1)} KB
                      {file.type ? ` · ${file.type}` : ""}
                    </p>
                  </div>
                  <button className="icon-button" onClick={() => removeFile(file.id)} type="button">
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
              <p className="muted-copy">Total selected: {(totalFileSize / 1024).toFixed(1)} KB</p>
            </div>
          ) : null}

          <div className="modal__footer" style={{ paddingLeft: 0, paddingRight: 0 }}>
            <Button icon={<SendHorizontal size={16} />} onClick={submit}>
              Submit Requirement
            </Button>
          </div>

          {submitted ? (
            <div className="status-banner status-banner--success">
              <span>Requirement submitted. Our team can now review it from the internal client requests dashboard.</span>
            </div>
          ) : null}
        </GlassCard>

        <GlassCard
          subtitle="What happens after submission"
          title="Premium workflow"
        >
          <div className="recommendation-stack">
            <div className="recommendation-row">
              <div className="recommendation-row__icon">
                <span>1</span>
              </div>
              <div>
                <strong>Your requirement becomes a tracked lead</strong>
                <p>It appears inside the internal dashboard and jobs workflow with a dedicated request status.</p>
              </div>
            </div>
            <div className="recommendation-row">
              <div className="recommendation-row__icon">
                <span>2</span>
              </div>
              <div>
                <strong>AI agent suggests the next action</strong>
                <p>The team can draft a proposal, convert the requirement to a project, or create finance records.</p>
              </div>
            </div>
            <div className="recommendation-row">
              <div className="recommendation-row__icon">
                <span>3</span>
              </div>
              <div>
                <strong>Everything stays in one workspace</strong>
                <p>Client, project, invoice, and payment records can all be created from the same submission path.</p>
              </div>
            </div>
          </div>
        </GlassCard>
      </section>
    </main>
  );
}
