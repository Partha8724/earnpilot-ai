"use client";

import { AppShell } from "@/components/AppShell";
import { GlassCard } from "@/components/GlassCard";
import { getBestCategories, getDashboardMetrics } from "@/lib/recommendations";
import { useAppStore } from "@/lib/store";

export default function AnalyticsPage() {
  const { state } = useAppStore();
  const metrics = getDashboardMetrics(state);
  const categories = getBestCategories(state.jobs);
  const sentProposals = state.proposals.filter((proposal) => proposal.status === "Sent" || proposal.status === "Won").length;
  const wonProposals = state.proposals.filter((proposal) => proposal.status === "Won").length;
  const conversion = sentProposals ? Math.round((wonProposals / sentProposals) * 100) : 0;
  const totalRevenue = state.payments.reduce((sum, payment) => sum + payment.paidAmount, 0);

  return (
    <AppShell
      subtitle="View earnings, category strength, proposal performance, and delivery distribution."
      title="Analytics"
    >
      <div className="stack">
        <div className="chart-grid">
          <GlassCard subtitle="Paid revenue captured in the local workspace." title="Earnings summary">
            <div className="analytics-hero">₹{totalRevenue.toLocaleString("en-IN")}</div>
            <p className="muted-copy">Pending revenue remains ₹{metrics.pendingPayments.toLocaleString("en-IN")}.</p>
          </GlassCard>
          <GlassCard subtitle="Sent proposals converted into wins." title="Proposal conversion">
            <div className="analytics-hero">{conversion}%</div>
            <div className="progress">
              <span style={{ width: `${conversion}%` }} />
            </div>
          </GlassCard>
          <GlassCard subtitle="Open vs completed delivery work." title="Project status">
            <div className="analytics-bars">
              {[
                { label: "Backlog", value: state.projects.filter((project) => project.status === "Backlog").length },
                { label: "Active", value: state.projects.filter((project) => project.status === "Active").length },
                { label: "Review", value: state.projects.filter((project) => project.status === "Review").length },
                { label: "Completed", value: state.projects.filter((project) => project.status === "Completed").length },
              ].map((item) => (
                <div className="analytics-bars__row" key={item.label}>
                  <span>{item.label}</span>
                  <div className="progress">
                    <span style={{ width: `${Math.max(item.value * 24, 12)}%` }} />
                  </div>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        <GlassCard subtitle="The categories showing up most often in your current pipeline." title="Best job categories">
          <div className="analytics-category-grid">
            {categories.map((item) => (
              <div className="analytics-category-card" key={item.category}>
                <strong>{item.category}</strong>
                <span>{item.total} opportunities</span>
                <div className="progress">
                  <span style={{ width: `${Math.max(item.total * 18, 14)}%` }} />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </AppShell>
  );
}
