import { Clock3, IndianRupee } from "lucide-react";

import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { getPaymentOutstanding } from "@/lib/store";
import type { Client, Payment, Project } from "@/lib/types";

type PaymentCardProps = {
  payment: Payment;
  client?: Client;
  project?: Project;
  onEdit: () => void;
  onDelete: () => void;
  onMarkPaid: () => void;
};

export function PaymentCard({ payment, client, project, onEdit, onDelete, onMarkPaid }: PaymentCardProps) {
  const outstanding = getPaymentOutstanding(payment);

  return (
    <div className="entity-card">
      <div className="entity-card__header">
        <div>
          <p className="entity-card__eyebrow">
            {payment.type} · Due {payment.dueDate}
          </p>
          <h3>{payment.title}</h3>
          <p className="entity-card__muted">{client?.company ?? "Unlinked client"}</p>
        </div>
        <Badge tone={payment.status === "Paid" ? "success" : payment.status === "Overdue" ? "danger" : "warning"}>
          {payment.status}
        </Badge>
      </div>
      <div className="metric-row">
        <div>
          <span>Total</span>
          <strong>₹{payment.amount.toLocaleString("en-IN")}</strong>
        </div>
        <div>
          <span>Outstanding</span>
          <strong>₹{outstanding.toLocaleString("en-IN")}</strong>
        </div>
      </div>
      <div className="stack-list">
        <span>
          <IndianRupee size={14} /> Paid so far: ₹{payment.paidAmount.toLocaleString("en-IN")}
        </span>
        <span>
          <Clock3 size={14} /> {project ? `Linked project: ${project.title}` : "No linked project"}
        </span>
      </div>
      <p className="entity-card__body">{payment.reminderText}</p>
      <div className="entity-card__actions">
        <Button onClick={onMarkPaid}>Mark Paid</Button>
        <Button onClick={onEdit} variant="secondary">
          Edit
        </Button>
        <Button onClick={onDelete} variant="danger">
          Delete
        </Button>
      </div>
    </div>
  );
}
