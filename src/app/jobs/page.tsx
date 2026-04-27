"use client";

import { useMemo, useState } from "react";

import { Plus } from "lucide-react";

import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/Button";
import { EmptyState } from "@/components/EmptyState";
import { GlassCard } from "@/components/GlassCard";
import { Input } from "@/components/Input";
import { JobCard } from "@/components/JobCard";
import { Modal } from "@/components/Modal";
import { Select } from "@/components/Select";
import { useAppStore } from "@/lib/store";
import type { Job, JobCategory, JobPlatform, JobStatus } from "@/lib/types";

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

const statuses: JobStatus[] = ["New", "Saved", "Proposal Ready", "Applied", "Interview", "Converted"];
const platforms: JobPlatform[] = ["Upwork", "LinkedIn", "Contra", "Fiverr", "RemoteOK", "Direct"];

export default function JobsPage() {
  const { state, actions } = useAppStore();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Job | null>(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  const [platform, setPlatform] = useState("all");
  const [form, setForm] = useState({
    title: "",
    company: "",
    platform: "Upwork" as JobPlatform,
    category: "AI Automation" as JobCategory,
    status: "New" as JobStatus,
    budget: "0",
    description: "",
    keywords: "",
    skills: "",
    experienceLevel: "Intermediate" as Job["experienceLevel"],
  });

  const filtered = useMemo(
    () =>
      state.jobs.filter((job) => {
        const haystack = [job.title, job.company, job.description].join(" ").toLowerCase();
        return (
          haystack.includes(search.toLowerCase()) &&
          (category === "all" || job.category === category) &&
          (status === "all" || job.status === status) &&
          (platform === "all" || job.platform === platform)
        );
      }),
    [category, platform, search, state.jobs, status],
  );

  function resetForm() {
    setForm({
      title: "",
      company: "",
      platform: "Upwork",
      category: "AI Automation",
      status: "New",
      budget: "0",
      description: "",
      keywords: "",
      skills: "",
      experienceLevel: "Intermediate",
    });
  }

  function openCreate() {
    setEditing(null);
    resetForm();
    setOpen(true);
  }

  function openEdit(job: Job) {
    setEditing(job);
    setForm({
      title: job.title,
      company: job.company,
      platform: job.platform,
      category: job.category,
      status: job.status,
      budget: String(job.budget),
      description: job.description,
      keywords: job.keywords.join(", "),
      skills: job.skills.join(", "),
      experienceLevel: job.experienceLevel,
    });
    setOpen(true);
  }

  function submit() {
    const payload = {
      title: form.title,
      company: form.company,
      platform: form.platform,
      category: form.category,
      status: form.status,
      budget: Number(form.budget),
      description: form.description,
      keywords: form.keywords.split(",").map((value) => value.trim()).filter(Boolean),
      skills: form.skills.split(",").map((value) => value.trim()).filter(Boolean),
      experienceLevel: form.experienceLevel,
    };

    if (editing) {
      actions.editJob(editing.id, payload);
    } else {
      actions.addJob(payload);
    }

    setOpen(false);
  }

  return (
    <AppShell
      action={<Button icon={<Plus size={16} />} onClick={openCreate}>Add Job</Button>}
      subtitle="Track opportunities, score fit, generate proposals, and convert wins to delivery."
      title="Jobs pipeline"
    >
      <GlassCard subtitle="Filter by category, status, and platform." title="Live opportunities">
        <div className="toolbar toolbar--filters">
          <input className="search-input" onChange={(event) => setSearch(event.target.value)} placeholder="Search jobs..." value={search} />
          <select className="filter-select" onChange={(event) => setCategory(event.target.value)} value={category}>
            <option value="all">All categories</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <select className="filter-select" onChange={(event) => setStatus(event.target.value)} value={status}>
            <option value="all">All statuses</option>
            {statuses.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <select className="filter-select" onChange={(event) => setPlatform(event.target.value)} value={platform}>
            <option value="all">All platforms</option>
            {platforms.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        {filtered.length === 0 ? (
          <EmptyState description="Try changing the filters or add a new opportunity manually." title="No jobs found" />
        ) : (
          <div className="entity-grid">
            {filtered.map((job) => (
              <JobCard
                job={job}
                key={job.id}
                onConvertToProject={() => actions.convertJobToProject(job.id)}
                onDelete={() => actions.deleteJob(job.id)}
                onEdit={() => openEdit(job)}
                onGenerateProposal={() => actions.generateProposalFromJob(job.id)}
              />
            ))}
          </div>
        )}
      </GlassCard>

      <Modal
        description="Create or edit a tracked opportunity."
        onClose={() => setOpen(false)}
        open={open}
        title={editing ? "Edit job" : "Add job"}
      >
        <div className="form-grid">
          <Input label="Job title" onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))} value={form.title} />
          <Input label="Company" onChange={(event) => setForm((current) => ({ ...current, company: event.target.value }))} value={form.company} />
          <Select label="Platform" onChange={(event) => setForm((current) => ({ ...current, platform: event.target.value as JobPlatform }))} options={platforms.map((item) => ({ label: item, value: item }))} value={form.platform} />
          <Select label="Category" onChange={(event) => setForm((current) => ({ ...current, category: event.target.value as JobCategory }))} options={categories.map((item) => ({ label: item, value: item }))} value={form.category} />
          <Select label="Status" onChange={(event) => setForm((current) => ({ ...current, status: event.target.value as JobStatus }))} options={statuses.map((item) => ({ label: item, value: item }))} value={form.status} />
          <Input label="Budget" onChange={(event) => setForm((current) => ({ ...current, budget: event.target.value }))} type="number" value={form.budget} />
          <Select
            label="Experience level"
            onChange={(event) => setForm((current) => ({ ...current, experienceLevel: event.target.value as Job["experienceLevel"] }))}
            options={[
              { label: "Beginner", value: "Beginner" },
              { label: "Intermediate", value: "Intermediate" },
              { label: "Advanced", value: "Advanced" },
            ]}
            value={form.experienceLevel}
          />
          <Input label="Keywords" onChange={(event) => setForm((current) => ({ ...current, keywords: event.target.value }))} value={form.keywords} />
          <Input label="Skills" onChange={(event) => setForm((current) => ({ ...current, skills: event.target.value }))} value={form.skills} />
          <Input label="Description" onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))} textarea value={form.description} />
        </div>
        <div className="modal__footer">
          <Button onClick={submit}>{editing ? "Save Job" : "Create Job"}</Button>
        </div>
      </Modal>
    </AppShell>
  );
}
