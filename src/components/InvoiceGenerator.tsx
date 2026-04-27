"use client";

import { useState } from "react";

import { Copy, DollarSign, ReceiptText, Trash2 } from "lucide-react";

import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { EmptyState } from "@/components/EmptyState";
import { GlassCard } from "@/components/GlassCard";
import { Input } from "@/components/Input";
import { Modal } from "@/components/Modal";
import { Select } from "@/components/Select";
import { getInvoiceClient, useAppStore } from "@/lib/store";

export function InvoiceGenerator() {
  const { state, actions } = useAppStore();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    clientId: state.clients[0]?.id ?? "",
    projectId: state.projects[0]?.id ?? "",
    paymentId: state.payments[0]?.id ?? "",
    amount: "0",
    status: "Draft",
    content: "",
  });

  async function copyText(text: string) {
    await navigator.clipboard.writeText(text);
    actions.setAlert("success", "Invoice copied to clipboard.");
  }

  function submit() {
    actions.addInvoice({
      clientId: form.clientId,
      projectId: form.projectId || undefined,
      paymentId: form.paymentId || undefined,
      amount: Number(form.amount),
      status: form.status as "Draft" | "Sent" | "Paid",
      content: form.content,
    });
    setOpen(false);
  }

  return (
    <>
      <GlassCard
        actions={<Button onClick={() => setOpen(true)}>New Invoice</Button>}
        subtitle="Generate invoice text, link records, and track payment state."
        title="Invoice generator"
      >
        {state.invoices.length === 0 ? (
          <EmptyState
            description="Create your first invoice and link it to a payment milestone."
            title="No invoices yet"
          />
        ) : (
          <div className="entity-grid">
            {state.invoices.map((invoice) => {
              const client = getInvoiceClient(invoice, state.clients);
              return (
                <div className="entity-card" key={invoice.id}>
                  <div className="entity-card__header">
                    <div>
                      <p className="entity-card__eyebrow">{invoice.invoiceNumber}</p>
                      <h3>{client?.company ?? "Unlinked client"}</h3>
                    </div>
                    <Badge tone={invoice.status === "Paid" ? "success" : invoice.status === "Sent" ? "warning" : "purple"}>
                      {invoice.status}
                    </Badge>
                  </div>
                  <div className="metric-row">
                    <div>
                      <span>Amount</span>
                      <strong>₹{invoice.amount.toLocaleString("en-IN")}</strong>
                    </div>
                    <div>
                      <span>Created</span>
                      <strong>{invoice.createdAt.slice(0, 10)}</strong>
                    </div>
                  </div>
                  <p className="entity-card__body">{invoice.content}</p>
                  <div className="entity-card__actions">
                    <Button icon={<Copy size={16} />} onClick={() => copyText(invoice.content)} variant="secondary">
                      Copy
                    </Button>
                    <Button icon={<DollarSign size={16} />} onClick={() => actions.markInvoicePaid(invoice.id)}>
                      Mark Paid
                    </Button>
                    <Button icon={<Trash2 size={16} />} onClick={() => actions.deleteInvoice(invoice.id)} variant="danger">
                      Delete
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </GlassCard>

      <Modal
        description="Create a linked invoice with ready-to-send text."
        onClose={() => setOpen(false)}
        open={open}
        title="Generate invoice"
      >
        <div className="form-grid">
          <Select
            label="Client"
            onChange={(event) => setForm((current) => ({ ...current, clientId: event.target.value }))}
            options={state.clients.map((client) => ({ label: client.company, value: client.id }))}
            value={form.clientId}
          />
          <Select
            label="Project"
            onChange={(event) => setForm((current) => ({ ...current, projectId: event.target.value }))}
            options={[{ label: "No project", value: "" }, ...state.projects.map((project) => ({ label: project.title, value: project.id }))]}
            value={form.projectId}
          />
          <Select
            label="Payment"
            onChange={(event) => setForm((current) => ({ ...current, paymentId: event.target.value }))}
            options={[{ label: "No payment", value: "" }, ...state.payments.map((payment) => ({ label: payment.title, value: payment.id }))]}
            value={form.paymentId}
          />
          <Input label="Amount" onChange={(event) => setForm((current) => ({ ...current, amount: event.target.value }))} type="number" value={form.amount} />
          <Select
            label="Status"
            onChange={(event) => setForm((current) => ({ ...current, status: event.target.value }))}
            options={[
              { label: "Draft", value: "Draft" },
              { label: "Sent", value: "Sent" },
              { label: "Paid", value: "Paid" },
            ]}
            value={form.status}
          />
          <Input
            label="Invoice text"
            onChange={(event) => setForm((current) => ({ ...current, content: event.target.value }))}
            textarea
            value={form.content}
          />
        </div>
        <div className="modal__footer">
          <Button icon={<ReceiptText size={16} />} onClick={submit}>
            Create Invoice
          </Button>
        </div>
      </Modal>
    </>
  );
}
