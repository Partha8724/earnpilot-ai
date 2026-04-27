import { FileText, FolderPlus, Pencil, Trash2 } from "lucide-react";

import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import type { Job } from "@/lib/types";

type JobCardProps = {
  job: Job;
  onEdit: () => void;
  onDelete: () => void;
  onGenerateProposal: () => void;
  onConvertToProject: () => void;
};

export function JobCard({
  job,
  onEdit,
  onDelete,
  onGenerateProposal,
  onConvertToProject,
}: JobCardProps) {
  return (
    <div className="entity-card">
      <div className="entity-card__header">
        <div>
          <p className="entity-card__eyebrow">
            {job.platform} · {job.category}
          </p>
          <h3>{job.title}</h3>
          <p className="entity-card__muted">{job.company}</p>
        </div>
        <div className="entity-card__badges">
          <Badge tone="cyan">{job.match.matchPercentage}% match</Badge>
          <Badge tone="purple">{job.status}</Badge>
        </div>
      </div>

      <p className="entity-card__body">{job.description}</p>
      <div className="entity-card__meta">
        <span>Budget: ₹{job.budget.toLocaleString("en-IN")}</span>
        <span>Difficulty: {job.match.difficulty}</span>
      </div>
      <div className="entity-card__reason">
        <strong>Why it matched</strong>
        <p>{job.match.reason}</p>
      </div>
      <div className="tag-list">
        {job.skills.map((skill) => (
          <span className="tag" key={skill}>
            {skill}
          </span>
        ))}
      </div>
      <div className="entity-card__actions">
        <Button icon={<FileText size={16} />} onClick={onGenerateProposal}>
          Generate Proposal
        </Button>
        <Button icon={<FolderPlus size={16} />} onClick={onConvertToProject} variant="secondary">
          Convert to Project
        </Button>
        <Button icon={<Pencil size={16} />} onClick={onEdit} variant="ghost">
          Edit
        </Button>
        <Button icon={<Trash2 size={16} />} onClick={onDelete} variant="danger">
          Delete
        </Button>
      </div>
    </div>
  );
}
