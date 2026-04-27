"use client";

import { useState } from "react";

import { Plus } from "lucide-react";

import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/Button";
import { EmptyState } from "@/components/EmptyState";
import { GlassCard } from "@/components/GlassCard";
import { Input } from "@/components/Input";
import { Modal } from "@/components/Modal";
import { PaymentCard } from "@/components/PaymentCard";
import { Select } from "@/components/Select";
import { useAppStore } from "@/lib/store";
import type { Payment } from "@/lib/types";

export default function PaymentsPage() {
  const { state, actions } = useAppStore();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Payment | null>(null);
  const [form, setForm] = useState({
    clientId: state.clients[0]?.id ?? "",
    projectId: state.projects[0]?.id ?? "",
    title: "",
    type: "Advance" as Payment["type"],
    amount: "0",
    paidAmount: "0",
    dueDate: "",
    status: "Pending" as Payment["status"],
    reminderText: "",
  });

  function openCreate() {
    setEditing(null);
    setForm({
      clientId: state.clients[0]?.id ?? "",
      projectId: state.projects[0]?.id ?? "",
      title: "",
      type: "Advance",
      amount: "0",
      paidAmount: "0",
      dueDate: "",
      status: "Pending",
      reminderText: "",
    });
    setOpen(true);
  }

  function openEdit(payment: Payment) {
    setEditing(payment);
    setForm({
      clientId: payment.clientId,
      projectId: payment.projectId ?? "",
      title: payment.title,
      type: payment.type,
      amount: String(payment.amount),
      paidAmount: String(payment.paidAmount),
      dueDate: payment.dueDate,
      status: payment.status,
      reminderText: payment.reminderText,
    });
    setOpen(true);
  }

  function submit() {
    const payload = {
      clientId: form.clientId,
      projectId: form.projectId || undefined,
      title: form.title,
      type: form.type,
      amount: Number(form.amount),
      paidAmount: Number(form.paidAmount),
      dueDate: form.dueDate,
      status: form.status,
      reminderText: form.reminderText,
    };

    if (editing) {
      actions.editPayment(editing.id, payload);
    } else {
      actions.addPayment(payload);
    }

    setOpen(false);
  }

  return (
    <AppShell
      action={<Button icon={<Plus size={16} />} onClick={openCreate}>Add Payment</Button>}
      subtitle="Track advance and final payments, pending balances, and reminder copy."
      title="Payments"
    >
      <GlassCard subtitle="Every payment can link to a client, project, and invoice." title="Revenue tracking">
        {state.payments.length === 0 ? (
          <EmptyState description="Create your first milestone to start tracking revenue." title="No payments yet" />
        ) : (
          <div className="entity-grid">
            {state.payments.map((payment) => (
              <PaymentCard
                client={state.clients.find((client) => client.id === payment.clientId)}
                key={payment.id}
                onDelete={() => actions.deletePayment(payment.id)}
                onEdit={() => openEdit(payment)}
                onMarkPaid={() => actions.markPaymentPaid(payment.id)}
                payment={payment}
                project={state.projects.find((project) => project.id === payment.projectId)}
              />
            ))}
          </div>
        )}
      </GlassCard>

      <Modal
        description="Create or update a payment milestone."
        onClose={() => setOpen(false)}
        open={open}
        title={editing ? "Edit payment" : "Add payment"}
      >
        <div className="form-grid">
          <Select label="Client" onChange={(event) => setForm((current) => ({ ...current, clientId: event.target.value }))} options={state.clients.map((client) => ({ label: client.company, value: client.id }))} value={form.clientId} />
          <Select label="Project" onChange={(event) => setForm((current) => ({ ...current, projectId: event.target.value }))} options={[{ label: "No project", value: "" }, ...state.projects.map((project) => ({ label: project.title, value: project.id }))]} value={form.projectId} />
          <Input label="Title" onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))} value={form.title} />
          <Select
            label="Type"
            onChange={(event) => setForm((current) => ({ ...current, type: event.target.value as Payment["type"] }))}
            options={[
              { label: "Advance", value: "Advance" },
              { label: "Final", value: "Final" },
            ]}
            value={form.type}
          />
          <Input label="Amount" onChange={(event) => setForm((current) => ({ ...current, amount: event.target.value }))} type="number" value={form.amount} />
          <Input label="Paid amount" onChange={(event) => setForm((current) => ({ ...current, paidAmount: event.target.value }))} type="number" value={form.paidAmount} />
          <Input label="Due date" onChange={(event) => setForm((current) => ({ ...current, dueDate: event.target.value }))} type="date" value={form.dueDate} />
          <Select
            label="Status"
            onChange={(event) => setForm((current) => ({ ...current, status: event.target.value as Payment["status"] }))}
            options={[
              { label: "Pending", value: "Pending" },
              { label: "Partially Paid", value: "Partially Paid" },
              { label: "Paid", value: "Paid" },
              { label: "Overdue", value: "Overdue" },
            ]}
            value={form.status}
          />
          <Input label="Reminder text" onChange={(event) => setForm((current) => ({ ...current, reminderText: event.target.value }))} textarea value={form.reminderText} />
        </div>
        <div className="modal__footer">
          <Button onClick={submit}>{editing ? "Save Payment" : "Create Payment"}</Button>
        </div>
      </Modal>
    </AppShell>
  );
}
