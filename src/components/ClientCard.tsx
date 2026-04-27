import { Mail, Phone, StickyNote } from "lucide-react";

import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import type { Client, Project } from "@/lib/types";

type ClientCardProps = {
  client: Client;
  projects: Project[];
  onEdit: () => void;
  onDelete: () => void;
};

export function ClientCard({ client, projects, onEdit, onDelete }: ClientCardProps) {
  return (
    <div className="entity-card">
      <div className="entity-card__header">
        <div>
          <p className="entity-card__eyebrow">{client.category}</p>
          <h3>{client.name}</h3>
          <p className="entity-card__muted">{client.company}</p>
        </div>
        <Badge tone="cyan">{projects.length} projects</Badge>
      </div>
      <div className="stack-list">
        <span>
          <Mail size={14} /> {client.email}
        </span>
        <span>
          <Phone size={14} /> {client.phone}
        </span>
        <span>
          <StickyNote size={14} /> {client.notes}
        </span>
      </div>
      <div className="tag-list">
        {projects.map((project) => (
          <span className="tag" key={project.id}>
            {project.title}
          </span>
        ))}
      </div>
      <div className="entity-card__actions">
        <Button onClick={onEdit} variant="secondary">
          Edit Client
        </Button>
        <Button onClick={onDelete} variant="danger">
          Delete
        </Button>
      </div>
    </div>
  );
}
